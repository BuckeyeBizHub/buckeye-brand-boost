// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { INDUSTRIES, PRODUCTS } from "@/content/catalog";
import { CHOICES, RIDES } from "@/content/home";
import { describePage, isProductPage, isQuoteProduct, quoteHref, quoteHrefFor, VEHICLES, vehicleFrom, vehicleSource, type Vehicle } from "@/content/quote";
import { describeSource } from "@/content/diy-kits";
import { METRO } from "@/lib/schema";
import { isOurUpload, parseQuote } from "@/lib/quote-request";
import { SITE_ROUTES } from "@/lib/site-routes";
import { POST } from "@/app/api/quote/route";

const good = { product: "banner", size: "3 x 6, 2", note: "Grand opening", name: "Test Person", reach: "test@example.com" };
const file = "https://abc.public.blob.vercel-storage.com/quotes/door-x1.jpg";
const post = (body: unknown) => POST(new Request("https://x.test/api/quote", { method: "POST", body: JSON.stringify(body) }));

describe("quote links", () => {
  it("knows every product and industry page, and picks a real product", () => {
    expect(PRODUCTS.filter((p) => !isProductPage(p.slug)).map((p) => p.slug)).toEqual([]);
    for (const p of PRODUCTS) {
      const q = new URL(quoteHrefFor(p.slug), "https://x.test").searchParams;
      expect(isQuoteProduct(q.get("product")), p.slug).toBe(true);
      expect(describeSource(q.get("source")), p.slug).toBeTruthy();
    }
    for (const i of INDUSTRIES) expect(describePage(`page-${i.slug}`), i.slug).toBeTruthy();
    expect(quoteHref("banner")).toBe("/contact?product=banner");
    expect(describePage("page-call-this-number")).toBeNull();
  });
  it("sends every home page link to a real page", () => {
    const hrefs = CHOICES.flatMap((c) => [c.button?.href, ...c.others.map((o) => o.href)]).filter(Boolean) as string[];
    expect(hrefs.filter((h) => h !== "#quote" && !SITE_ROUTES.includes(h.split("#")[0]))).toEqual([]);
  });
});

describe("the vehicle picked on the home page", () => {
  it("goes through the link, the note and the request", () => {
    for (const r of RIDES) expect(VEHICLES[r.id].name).toBe(r.name);
    for (const v of Object.keys(VEHICLES) as Vehicle[]) expect(vehicleFrom(vehicleSource(v))).toBe(v);
    expect(quoteHref("truck", vehicleSource("boat"))).toBe("/contact?product=truck&source=home-boat");
    expect(describeSource("home-boat")).toBe("Boat decals");
    const sent = parseQuote({ ...good, product: "truck", source: "home-boat" });
    expect(sent.ok && sent.request.need).toBe("Boat decals");
  });
  it("counts the trailer, boat and golf cart pages as a pick", () => {
    for (const [slug, need] of [["trailer-decals", "Trailer decals"], ["boat-lettering", "Boat decals"], ["golf-cart-decals", "Golf cart or ATV decals"]]) {
      const source = new URL(quoteHrefFor(slug), "https://x.test").searchParams.get("source")!;
      expect(describeSource(source)).toBe(need);
      const sent = parseQuote({ ...good, product: "truck", source });
      expect(sent.ok && [sent.request.need, sent.request.source]).toEqual([need, `page-${slug}`]);
    }
  });
  it("ignores a made-up vehicle, or one left over from another product", () => {
    for (const bad of ["home-spaceship", "home-constructor", "home-", "boat"]) expect(vehicleFrom(bad)).toBeNull();
    const other = parseQuote({ ...good, source: "home-boat" });
    expect(other.ok && other.request.need).toBe("Banners or flags");
  });
});

it("names only metro Columbus as our install area", () => {
  expect(METRO.filter((t) => ["Delaware", "Newark", "Mount Vernon"].includes(t))).toEqual([]);
});

describe("quote request", () => {
  it("reads an email or a phone number out of one box", () => {
    const a = parseQuote(good);
    expect(a.ok && a.request).toMatchObject({ email: "test@example.com", phone: "", need: "Banners or flags", reorder: "No" });
    const b = parseQuote({ ...good, reach: "(614) 555-0134", reorder: true });
    expect(b.ok && b.request).toMatchObject({ email: "", phone: "(614) 555-0134", reorder: "Yes" });
  });
  it("turns down what it can't use", () => {
    for (const bad of [null, {}, { ...good, name: "" }, { ...good, reach: "hi" }, { ...good, product: "boat" }, { ...good, file: { url: "https://evil.test/quotes/a.jpg" } }])
      expect(parseQuote(bad).ok).toBe(false);
  });
  it("takes only files from our own upload", () => {
    expect(isOurUpload(file)).toBe(true);
    for (const u of ["http://abc.public.blob.vercel-storage.com/quotes/a.jpg", "https://abc.public.blob.vercel-storage.com/x/a.jpg", "https://public.blob.vercel-storage.com.evil.test/quotes/a.jpg", ""]) expect(isOurUpload(u)).toBe(false);
  });
});

describe("the /api/quote route", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  it("says nothing was sent when it isn't hooked up", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("QUOTE_WEBHOOK_URL", "");
    const res = await post(good);
    expect(res.status).toBe(503);
    expect((await res.json()).error).toContain("Nothing was sent");
  });
  it("says ok only after the other end says ok", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("QUOTE_WEBHOOK_URL", "https://hook.test/x");
    const send = vi.fn().mockResolvedValueOnce(new Response("no", { status: 500 })).mockResolvedValueOnce(new Response("{}"));
    vi.stubGlobal("fetch", send);
    expect((await post(good)).status).toBe(502);
    expect((await post({ ...good, file: { url: file, filename: "door.jpg" } })).status).toBe(200);
    expect(JSON.parse(send.mock.calls[1][1].body)).toMatchObject({ need: "Banners or flags", files: [{ url: file, filename: "door.jpg" }] });
  });
  it("drops bots without sending anything", async () => {
    vi.stubEnv("QUOTE_WEBHOOK_URL", "https://hook.test/x");
    const send = vi.fn();
    vi.stubGlobal("fetch", send);
    expect((await post({ ...good, company_site: "spam" })).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });
});
