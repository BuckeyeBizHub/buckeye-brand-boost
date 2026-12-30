"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FILE_ACCEPT, MAX_FILE_MB, QUOTE_PRODUCTS, isQuoteProduct, quoteProduct, VEHICLES, vehicleFrom, vehicleSource, type QuoteProduct, type Vehicle } from "@/content/quote";
import { describeSource, WRAP_REPLY } from "@/content/diy-kits";
import { trackQuoteLead } from "@/lib/tracking";
import { useProductPick } from "./ProductPick";

const CALL = "Call (614) 561-3358 or email david@buckeyebizhub.com and we'll take it from there.";
type State = { kind: "idle" | "busy" | "error" | "sent"; text?: string };

/**
 * The short quote form on the home page and /contact. It only says "I got it"
 * after the server confirms the request was handed over. Anything else says
 * plainly that nothing was sent.
 */
export default function QuoteForm() {
  const home = useProductPick();
  const [own, setOwn] = useState<QuoteProduct | "">("");
  const [picked, setPicked] = useState<string | null>(null);
  const [linked, setLinked] = useState<Vehicle | null>(null);
  const [state, setState] = useState<State>({ kind: "idle" });
  const [hasFile, setHasFile] = useState(false);
  const fileBox = useRef<HTMLInputElement>(null);
  const source = useRef<string | null>(null);
  const status = useRef<HTMLParagraphElement>(null);

  const product = home?.product ?? own;
  const setProduct = home?.setProduct ?? setOwn;
  // The vehicle counts only while the request is about vehicle decals.
  const vehicle = home ? home.vehicle : product === "truck" ? linked : null;
  const note = vehicle ? `${VEHICLES[vehicle].name} decals` : linked ? null : picked;

  // /contact?product=banner&source=... picks the product before they type.
  useEffect(() => {
    if (home) return;
    const q = new URLSearchParams(window.location.search);
    const p = q.get("product");
    if (isQuoteProduct(p)) setOwn(p);
    source.current = q.get("source");
    setPicked(describeSource(source.current));
    setLinked(vehicleFrom(source.current));
  }, [home]);

  const say = setState;

  // The form shrinks to one line once it's sent. Bring that line, or an error,
  // into view after it renders, or it ends up above the top of the screen.
  useEffect(() => {
    if (state.kind !== "error" && state.kind !== "sent") return;
    status.current?.focus({ preventScroll: true });
    status.current?.scrollIntoView({ block: "center" });
  }, [state]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.kind === "busy") return;
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const file = data.get("file");
    let sent: { url: string; filename: string } | undefined;

    say({ kind: "busy", text: "Sending..." });
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        return say({ kind: "error", text: `That file is over ${MAX_FILE_MB} MB. Nothing was sent. Try a smaller one, or email it to david@buckeyebizhub.com.` });
      }
      try {
        say({ kind: "busy", text: "Uploading your file..." });
        const { upload } = await import("@vercel/blob/client");
        const safe = file.name.replace(/[^\w.-]+/g, "-").slice(-80) || "file";
        const blob = await upload(`quotes/${safe}`, file, { access: "public", handleUploadUrl: "/api/quote/upload" });
        sent = { url: blob.url, filename: file.name.slice(0, 120) };
        say({ kind: "busy", text: "Sending..." });
      } catch {
        return say({ kind: "error", text: `Your file didn't upload, so nothing was sent. Take the file off and try again. ${CALL}` });
      }
    }
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          product,
          size: text("size"),
          note: [text("note"), data.get("machine") === "on" ? "Goes on with a label machine." : ""].filter(Boolean).join("\n"),
          name: text("name"),
          reach: text("reach"),
          reorder: data.get("re") === "on",
          company_site: text("company_site"),
          source: vehicle && vehicle !== linked ? vehicleSource(vehicle) : linked && !vehicle ? undefined : (source.current ?? undefined),
          page: window.location.pathname,
          file: sent,
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        return say({ kind: "error", text: body?.error ?? `That didn't go through. Nothing was sent. ${CALL}` });
      }
    } catch {
      return say({ kind: "error", text: `That didn't go through. Nothing was sent. ${CALL}` });
    }
    trackQuoteLead();
    say({
      kind: "sent",
      text:
        product === "wrap"
          ? `Thanks. We got it. ${WRAP_REPLY}`
          : "Thanks. We got it. You'll have a price back within 24 hours. Nothing prints until you approve the proof.",
    });
  };

  if (state.kind === "sent") {
    return (
      <div id="qf">
        <p id="qm" className="done" role="status" tabIndex={-1} ref={status}>
          {state.text}
        </p>
      </div>
    );
  }

  return (
    <form id="qf" onSubmit={submit}>
      {note && (
        <p className="pkd">
          <b>{note}</b>
          <span>This goes with your request.</span>
        </p>
      )}
      <label>
        What do you need?
        <select name="what" required value={product} onChange={(e) => isQuoteProduct(e.target.value) && setProduct(e.target.value)}>
          {!product && (
            <option value="" disabled>
              Pick one
            </option>
          )}
          {QUOTE_PRODUCTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Size and how many
        <input name="size" type="text" maxLength={200} placeholder={vehicle ? VEHICLES[vehicle].sizeHint : quoteProduct(product || "other").sizeHint} />
      </label>
      <label>
        A photo or file <i>if you have one</i>
        <input name="file" type="file" accept={FILE_ACCEPT} ref={fileBox} onChange={(e) => setHasFile(Boolean(e.target.files?.length))} />
      </label>
      {hasFile && (
        <button
          type="button"
          className="off"
          onClick={() => {
            if (fileBox.current) fileBox.current.value = "";
            setHasFile(false);
          }}
        >
          Take the file off
        </button>
      )}
      {product === "label" && (
        <label className="ck1">
          <input type="checkbox" name="machine" /> These go on with a label machine.
        </label>
      )}
      <label>
        What should it say?
        <textarea name="note" rows={3} maxLength={2900} />
      </label>
      <div className="q2">
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          Phone or email
          <input name="reach" type="text" maxLength={160} required />
        </label>
      </div>
      {/* People never see this. Bots fill it in, and the server drops those. */}
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="company_site" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="ck1">
        <input type="checkbox" name="re" /> This is a reorder. Use the file you have.
      </label>
      <button className="bt" type="submit" disabled={state.kind === "busy"}>
        {state.kind === "busy" ? "Sending..." : "Get a price"}
      </button>
      <p id="qm" role="status" tabIndex={-1} ref={status} className={state.kind === "error" ? "bad" : undefined}>
        {state.text ??
          (product === "wrap" ? WRAP_REPLY : "Price back within 24 hours. Nothing prints until you approve the proof.")}
      </p>
    </form>
  );
}
