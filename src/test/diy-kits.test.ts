import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { PRICES } from "@/content/prices";
import { CATALOG, INDUSTRIES, OUTSIDE_CATALOG, PRODUCTS } from "@/content/catalog";
import { ENDINGS } from "@/content/endings";
import { CHOICES, PRINT_LIST, RIDES, SEND_STEPS } from "@/content/home";
import * as diy from "@/content/diy-kits";
import type { PickPlace, PickSurface, PickWhat } from "@/content/diy-kits";

const WHAT: PickWhat[] = ["door", "glass", "fleet"];
const SURF: PickSurface[] = ["flat", "curve"];
const LOC: PickPlace[] = ["cbus", "away"];
const combos = WHAT.flatMap((w) => SURF.flatMap((s) => LOC.map((l) => [w, s, l] as const)));
const file = (src: string) => fs.existsSync(`public${src}`);
/** Every word of page copy the site builds from src/content. */
const COPY = JSON.stringify([PRODUCTS, INDUSTRIES, ENDINGS, CHOICES, RIDES, SEND_STEPS, PRINT_LIST, CATALOG, diy]);

describe("kit picker", () => {
  it("answers all 12 combinations with a button to the quote form", () => {
    expect(combos).toHaveLength(12);
    for (const c of combos) {
      const a = diy.pickAnswer(...c);
      expect(a.title && a.text, c.join("/")).toBeTruthy();
      expect(a.buttons.length, c.join("/")).toBeGreaterThan(0);
      for (const b of a.buttons) expect(b.href).toMatch(/^\/contact\?product=(truck|door)&source=diy-[a-z-]+-kits$/);
    }
  });
  it("sends curves on a fleet, or outside Columbus, to a photo first", () => {
    for (const l of LOC) expect(diy.pickAnswer("fleet", "curve", l).title).toBe("Send us a photo first.");
    expect(diy.pickAnswer("door", "curve", "away").title).toBe("Send us a photo first.");
    expect(diy.pickAnswer("door", "curve", "cbus").title).toBe("Let us install this one.");
  });
});

describe("wraps are price only", () => {
  it("never offers bids, negotiating or installers, and shows no wrap price", () => {
    const banned = /five installers|negotiat|\bbid(s|ding|der|ders)?\b(?! folders)|shop it|job sheet|wrap prices?\b/i;
    const hit = COPY.replace(/proposals and bids|Bid folders|A bid with photos/g, "").match(banned);
    expect(hit?.[0]).toBeUndefined();
    expect(Object.keys(PRICES).filter((k) => k.includes("wrap"))).toEqual([]);
  });
  it("keeps the answers on the wraps page to what David said", () => {
    expect(diy.WRAP_ANSWERS[0].a).toBe("No. A wrap shop does that work, and you set the dates with them. We give you the price.");
  });
});

describe("the note above the quote form", () => {
  it("reads back only what this site makes", () => {
    for (const bad of [null, "", "website", "wrap-job: call 555-1234", "diy-made-up-home", "<b>hi</b>"]) expect(diy.describeSource(bad)).toBeNull();
    expect(diy.describeSource("diy-truck-door-kits")).toBe("Truck door kit");
    expect(diy.describeSource("page-event-tents")).toBe("Event tents");
  });
});

describe("photos, prices and endings", () => {
  it("has every photo on disk", () => {
    const all = [
      diy.SLIDER_START,
      ...diy.SLIDER_FRAMES,
      ...CHOICES.flatMap((c) => [c.img, ...(c.photo ? [c.photo.src] : [])]),
      ...RIDES.map((r) => r.img),
      ...SEND_STEPS.map((s) => s.img),
      ...diy.TOOL_JOBS.map((x) => x.img),
      ...diy.KITS.map((x) => x.img),
      ...diy.DOOR_LEVELS.map((x) => x.img),
      ...diy.STEPS.map((x) => x.img),
      ...PRODUCTS.flatMap((p) => [p.hero.src, ...p.options.flatMap((o) => (o.image ? [o.image.src] : []))]),
      ...INDUSTRIES.flatMap((i) => [i.hero.src, ...i.first.flatMap((f) => (f.image ? [f.image.src] : []))]),
    ];
    expect(all.filter((s) => !file(s))).toEqual([]);
  });
  it("gives every industry photo either a picture or a drawn name", () => {
    for (const i of INDUSTRIES) for (const f of i.first) expect(Boolean(f.image) !== Boolean(f.art), `${i.slug}: ${f.name}`).toBe(true);
  });
  it("shows the approved prices", () => {
    expect(diy.KITS.flatMap((k) => k.kit.map((r) => r[1]))).toEqual([
      "from $99", "from $125", "from $27", "from $99", "from $139", "from $55", "from $645", "Ask us",
    ]);
    expect(diy.DOOR_LEVELS.flatMap((d) => d.rows.map((r) => r[1]))).toEqual(["from $50", "from $99", "from $125"]);
    expect(PRICES["car-magnets"].from).toBe(49);
    expect(PRICES["door-lettering"].from).toBe(249);
    expect(PRICES["window-lettering"].from).toBe(149);
    expect(PRICES["shop-door-color-installed"].from).toBe(199);
  });
  it("never types a price that isn't in prices.ts", () => {
    const approved = new Set(Object.values(PRICES).map((p) => p.from));
    // David's own track record on the consulting page is not a price.
    const copy = JSON.stringify([PRODUCTS.filter((p) => p.slug !== "business-consulting"), INDUSTRIES, ENDINGS]);
    const wrong = [...copy.matchAll(/\$([\d,]+)/g)].map((m) => Number(m[1].replace(/,/g, ""))).filter((n) => !approved.has(n));
    expect(wrong).toEqual([]);
  });
  it("gives every product page its own ending", () => {
    const slugs = PRODUCTS.filter((p) => p.slug !== "vehicle-wraps").map((p) => p.slug);
    expect(slugs.filter((s) => !ENDINGS[s])).toEqual([]);
    expect(Object.keys(ENDINGS).filter((s) => !slugs.includes(s))).toEqual([]);
    expect(new Set(Object.values(ENDINGS).map((e) => e.title)).size).toBe(slugs.length);
  });
});

describe("the full list and the search details", () => {
  it("puts every product page in the catalog once", () => {
    const listed = CATALOG.flatMap((g) => g.slugs).filter((s) => s !== "diy-decal-kits");
    expect(new Set(listed).size).toBe(listed.length);
    expect([...listed, ...OUTSIDE_CATALOG].sort()).toEqual(PRODUCTS.map((p) => p.slug).sort());
  });
  it("keeps titles 50 to 60 characters, descriptions 140 to 160, and none shared", () => {
    const pages = [...PRODUCTS, ...INDUSTRIES];
    const off = pages.filter((p) => p.metaTitle.length < 50 || p.metaTitle.length > 60 || p.metaDescription.length < 140 || p.metaDescription.length > 160);
    expect(off.map((p) => p.slug)).toEqual([]);
    for (const k of ["metaTitle", "metaDescription", "h1"] as const) expect(new Set(pages.map((p) => p[k])).size, k).toBe(pages.length);
  });
  it("writes headlines for buyers in any state", () => {
    // Pages found through Ohio searches today, and local work.
    const local = ["business-cards-printing", "embroidery", "trade-show-displays", "website-design", "local-seo", "business-consulting"];
    const named = [...PRODUCTS, ...INDUSTRIES].filter((p) => /Columbus|Ohio/.test(p.h1)).map((p) => p.slug);
    expect(named.filter((s) => !local.includes(s))).toEqual([]);
  });
  it("asks 3 to 6 questions a page and never the same one twice", () => {
    const pages = [...PRODUCTS, ...INDUSTRIES].filter((p) => p.slug !== "vehicle-wraps");
    expect(pages.filter((p) => p.faqs.length < 3 || p.faqs.length > 6).map((p) => p.slug)).toEqual([]);
    const seen = new Map<string, string>();
    const twice: string[] = [];
    for (const p of pages)
      for (const f of p.faqs) {
        if (seen.has(f.q)) twice.push(`${f.q} (${seen.get(f.q)}, ${p.slug})`);
        seen.set(f.q, p.slug);
      }
    expect(twice).toEqual([]);
  });
});
