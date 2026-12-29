import { quoteProduct, isQuoteProduct, VEHICLES, vehicleFrom } from "@/content/quote";

/** What David gets for each request. Plain names, so the email reads straight. */
export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  need: string;
  size: string;
  note: string;
  reorder: "Yes" | "No";
  files: { url: string; filename: string }[];
  source: string;
  page: string;
  submittedAt: string;
}

export type Parsed = { ok: true; request: QuoteRequest } | { ok: false; bot?: true; error: string };

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replaceAll(String.fromCharCode(0), "").trim().slice(0, max) : "");
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;

/** Only files that came through our own upload, never a link somebody typed in. */
export function isOurUpload(url: unknown): url is string {
  try {
    const u = new URL(String(url));
    return u.protocol === "https:" && u.hostname.endsWith(".public.blob.vercel-storage.com") && u.pathname.startsWith("/quotes/");
  } catch {
    return false;
  }
}

/** Checks what the browser sent. Nothing here is trusted. */
export function parseQuote(body: unknown, now = new Date()): Parsed {
  if (!body || typeof body !== "object") return { ok: false, error: "Nothing was sent. The form came in empty." };
  const b = body as Record<string, unknown>;
  if (str(b.company_site, 200)) return { ok: false, bot: true, error: "" };

  const name = str(b.name, 120).replace(/[\r\n]+/g, " ");
  const reach = str(b.reach, 160).replace(/[\r\n]+/g, " ");
  if (!name) return { ok: false, error: "Nothing was sent. We need your name." };
  const email = EMAIL.test(reach) ? reach : "";
  const phone = !email && reach.replace(/\D/g, "").length >= 7 ? reach : "";
  if (!email && !phone) {
    return { ok: false, error: "Nothing was sent. Check your phone number or email so we can get back to you." };
  }
  if (!isQuoteProduct(b.product)) return { ok: false, error: "Nothing was sent. Pick what you need from the list." };

  const file = b.file as { url?: unknown; filename?: unknown } | undefined;
  if (file && !isOurUpload(file.url)) return { ok: false, error: "Nothing was sent. The file didn't come through. Try it again." };
  const source = str(b.source, 200);
  const page = str(b.page, 80);
  const vehicle = b.product === "truck" ? vehicleFrom(source) : null;

  return {
    ok: true,
    request: {
      name,
      email,
      phone,
      need: vehicle ? `${VEHICLES[vehicle].name} decals` : quoteProduct(b.product).label,
      size: str(b.size, 200),
      note: str(b.note, 3000),
      reorder: b.reorder === true ? "Yes" : "No",
      files: file ? [{ url: String(file.url), filename: str(file.filename, 120) || "file" }] : [],
      source: /^[\w :,()-]*$/.test(source) ? source : "",
      page: /^\/[\w/-]*$/.test(page) ? page : "",
      submittedAt: now.toISOString(),
    },
  };
}
