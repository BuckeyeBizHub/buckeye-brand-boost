import { parseQuote } from "@/lib/quote-request";

// Takes the quote form and hands it to the address in QUOTE_WEBHOOK_URL, which
// is set in Vercel and never in this repo. It answers "ok" only when that
// address says it got the request, so the visitor never sees a false thank-you.

const CALL = "Call (614) 561-3358 or email david@buckeyebizhub.com and we'll take it from there.";
const MAX_BODY = 20_000;
const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, `That was too long. Nothing was sent. ${CALL}`);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, `That didn't go through. Nothing was sent. ${CALL}`);
  }

  const parsed = parseQuote(body);
  if (parsed.ok === false) return parsed.bot ? reply(200) : reply(400, parsed.error);

  const target = process.env.QUOTE_WEBHOOK_URL;
  if (!target) {
    console.error("Quote form: QUOTE_WEBHOOK_URL is not set. Nothing was sent.");
    return reply(503, `The form isn't hooked up yet. Nothing was sent. ${CALL}`);
  }
  try {
    const res = await fetch(target, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsed.request),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
  } catch (e) {
    // The reason only. Never the customer's details or the address.
    console.error("Quote form: handoff failed,", e instanceof Error ? e.name : "unknown");
    return reply(502, `That didn't go through. Nothing was sent. ${CALL}`);
  }
  return reply(200);
}
