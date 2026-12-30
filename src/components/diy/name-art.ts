// The typed name, laid out on each picture the way it would really look: color
// blocks, a logo, hours, a service sticker. Ported from David's design file
// (Dec 28, 2026). Numbers are positions on the photo: x, y, width, height.
// Drawing only: nothing typed is saved or sent. The phone number is made up.

import { MARKS, markFor, splitName } from "./trade-marks";

export type ArtId = "truck" | "van" | "trailer" | "cart" | "atv" | "boat" | "door" | "banner" | "tent" | "yard-sign" | "print" | "shirt" | "label" | "cover" | "press" | "yardHand" | "form";

const NS = "http://www.w3.org/2000/svg";
const RED = "#c4122e";
const INK = "#15181b";
const YELLOW = "#ffc42e";
const WHITE = "#fff";
const PHONE = "614-555-0134";
export const PLACEHOLDER_NAME = "North Fork Plumbing";
export const NAME_MAX = 26;
/** Goes under every "Try your business name" box. */
export const SAMPLE_NOTE = "Just a sample look. We'll use your logo.";

type G = SVGElement;
interface TextOpts {
  anchor?: "start" | "middle" | "end";
  weight?: number;
  stretch?: number;
  spacing?: number;
}

function el(g: G, tag: string, attrs: Record<string, string | number>): SVGGraphicsElement {
  const e = document.createElementNS(NS, tag) as SVGGraphicsElement;
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  g.append(e);
  return e;
}
const box = (g: G, x: number, y: number, width: number, height: number, fill: string, rx = 0) => el(g, "rect", { x, y, width, height, fill, rx });

/** Text that shrinks to fit: x, baseline y, widest, biggest size. */
function text(g: G, words: string, x: number, y: number, widest: number, size: number, fill: string, o: TextOpts = {}) {
  const e = el(g, "text", { x, y, fill, "font-size": size, "text-anchor": o.anchor ?? "middle" });
  e.style.fontWeight = String(o.weight ?? 800);
  e.style.fontStretch = `${o.stretch ?? 100}%`;
  e.style.letterSpacing = `${o.spacing ?? 0}em`;
  e.textContent = words;
  const w = e.getBBox().width;
  if (w > widest) e.setAttribute("font-size", String((size * widest) / w));
  return e;
}

/** Long names split into two even lines, except where the spot is one line high. */
function lines(name: string, one?: boolean): string[] {
  const words = name.split(" ");
  if (one || name.length < 10 || words.length < 2) return [name];
  let shortest = Infinity;
  let best = [name];
  for (let i = 1; i < words.length; i++) {
    const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    const longest = Math.max(pair[0].length, pair[1].length);
    if (longest < shortest) {
      shortest = longest;
      best = pair;
    }
  }
  return best;
}

/** "Joe" is J, "Miller Roofing" is MR, "Bob & Sons" is B&S ("BS" on a truck won't do). */
function initials(name: string) {
  const [a = "", b = ""] = name
    .split(" ")
    .map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")[0])
    .filter(Boolean);
  return (/^\S+ (&|\+) /.test(name) ? `${a}&${b}` : a + b).toUpperCase();
}

interface Ink {
  main: string;
  /** What shows through the cut-out parts: the color behind the logo. */
  cut: string;
  /** Accent. Left out, the logo is one color, like a one-color decal. */
  pop?: string;
  bar?: string;
  barText?: string;
}

/** The picture part of the logo, s by s, with its corner at x, y. */
function mark(g: G, name: string, x: number, y: number, s: number, c: Ink) {
  const m = el(g, "g", { transform: `translate(${x} ${y}) scale(${s / 100})`, "data-mark": markFor(name) ?? "initials" });
  const id = markFor(name);
  const color = { main: c.main, cut: c.cut, pop: c.pop ?? c.main };
  if (id) {
    for (const p of MARKS[id] as readonly { d: string; as?: "main" | "cut" | "pop"; line?: number }[]) {
      const f = color[p.as ?? "main"];
      el(m, "path", p.line ? { d: p.d, fill: "none", stroke: f, "stroke-width": p.line, "stroke-linejoin": "round" } : { d: p.d, fill: f });
    }
    return;
  }
  el(m, "path", { d: "M50 1l45 13v36c0 25-18 41-45 49C23 91 5 75 5 50V14z", fill: color.main });
  el(m, "path", { d: "M50 9.500l37 10.700V50c0 20-14 33-37 40.500C27 83 13 70 13 50V20.200z", fill: "none", stroke: color.cut, "stroke-width": 3 });
  text(m, initials(name), 50, 63, 58, 42, color.cut, { weight: 900, stretch: 88 });
}

const CAP = 0.69; // height of a capital letter, as a share of the type size

/** Width of a line at size 100. */
function measure(g: G, words: string, o: TextOpts) {
  const e = text(g, words, 0, 0, 1e9, 100, "none", o);
  const w = e.getBBox().width;
  e.remove();
  return w || 1;
}

/**
 * The whole logo in a space of w by h, centered on x, cy: the mark, the name in
 * capitals, the trade in a bar under it. It tries one line and two, mark beside
 * and mark on top, and keeps whichever makes the name biggest.
 */
function logo(g: G, name: string, x: number, cy: number, w: number, h: number, c: Ink, o: { one?: boolean; mark?: boolean; start?: boolean } = {}) {
  const BIG: TextOpts = { weight: 900, stretch: 100, spacing: -0.01 };
  const SMALL: TextOpts = { weight: 800, stretch: 105, spacing: 0.05 };
  const [first, rest] = o.one ? [name, ""] : splitName(name);
  const top = first.toUpperCase();
  const tail = rest.toUpperCase();
  const tailW = tail ? measure(g, tail, SMALL) : 0;
  const layouts = [[top], ...(o.one || !top.includes(" ") ? [] : [lines(top)])].flatMap((rows) => {
    const wide = rows.map((r) => measure(g, r, BIG));
    // The bar's words never get smaller than a third of the name.
    const textW = Math.max(...wide, tail ? tailW * 0.34 + 34 : 0);
    const least = Math.min(...wide.map((v) => textW / v), 1.7);
    const sizes = wide.map((v) => 100 * Math.min(textW / v, least * 1.35));
    const tailSize = tail ? Math.min(44, ((textW - 34) / tailW) * 100) : 0;
    const barH = tail ? tailSize * CAP + 24 : 0;
    const H = sizes.reduce((t, s) => t + s * CAP, 0) + 14 * (rows.length - 1) + (tail ? 14 + barH : 0);
    const sides = o.mark === false ? ["none"] : o.one ? ["left"] : ["left", "top"];
    return sides.map((side) => {
      const M = side === "none" ? 0 : side === "left" ? Math.max(H * 1.08, 96) : Math.min(150, textW * 0.7);
      const gap = side === "none" ? 0 : 20;
      const W = side === "left" ? M + gap + textW : textW;
      const Ht = side === "top" ? M + gap + H : Math.max(M, H);
      const k = Math.min(w / W, h / Ht);
      return { rows, sizes, tailSize, barH, H, side, M, gap, W, Ht, k, textW, score: k * Math.min(...sizes) * (side === "top" ? 0.93 : 1) };
    });
  });
  const L = layouts.reduce((a, b) => (b.score > a.score ? b : a));
  const out = el(g, "g", { transform: `translate(${o.start ? x : x - (L.W * L.k) / 2} ${cy - (L.Ht * L.k) / 2}) scale(${L.k})`, "data-logo": "" });
  if (L.side === "left") mark(out, name, 0, (L.Ht - L.M) / 2, L.M, c);
  if (L.side === "top") mark(out, name, (L.W - L.M) / 2, 0, L.M, c);
  const left = L.side === "left" ? L.M + L.gap : 0;
  const mid = left + L.textW / 2;
  let y = L.side === "top" ? L.M + L.gap : (L.Ht - L.H) / 2;
  L.rows.forEach((r, i) => {
    y += L.sizes[i] * CAP;
    const e = text(out, r, o.start && !tail ? left : mid, y, 1e9, L.sizes[i], c.main, { ...BIG, anchor: o.start && !tail ? "start" : "middle" });
    e.setAttribute("data-name", "");
    y += 14;
  });
  if (tail) {
    el(out, "path", { d: `M${left + 9} ${y}H${left + L.textW}l-9 ${L.barH}H${left}z`, fill: c.bar ?? c.pop ?? c.main });
    text(out, tail, mid, y + L.barH / 2 + (L.tailSize * CAP) / 2, 1e9, L.tailSize, c.barText ?? c.cut, SMALL);
  }
}

function serviceLabel(g: G, n: string, x: number, y: number, s: number) {
  const c = x + s / 2;
  box(g, x, y, s, s, WHITE, s * 0.035);
  el(g, "path", { d: `M${x} ${y + s * 0.56}V${y + s * 0.035}q0 ${-s * 0.035} ${s * 0.035} ${-s * 0.035}H${x + s * 0.965}q${s * 0.035} 0 ${s * 0.035} ${s * 0.035}V${y + s * 0.56}z`, fill: RED });
  box(g, x, y + s * 0.56, s, s * 0.022, YELLOW);
  text(g, "Serviced by", c, y + s * 0.1, s * 0.8, s * 0.06, YELLOW, { weight: 700 });
  logo(g, n, c, y + s * 0.335, s * 0.88, s * 0.37, { main: WHITE, cut: RED, pop: YELLOW, barText: "#8f0d21" });
  text(g, PHONE, c, y + s * 0.755, s * 0.88, s * 0.16, INK, { weight: 900, stretch: 88 });
  for (const [t, a, b] of [["Date", 0.06, 0.44], ["Tech", 0.54, 0.94]] as const) {
    text(g, t, x + s * a, y + s * 0.905, s * 0.2, s * 0.058, INK, { anchor: "start", weight: 600 });
    box(g, x + s * (a + 0.14), y + s * 0.91, s * (b - a - 0.14), s * 0.006, INK);
  }
}

function yardSign(g: G, n: string, x: number, y: number, w: number, h: number) {
  const c = x + w / 2;
  box(g, x, y, w, h * 0.15, RED);
  text(g, "Another job by", c, y + h * 0.108, w * 0.8, h * 0.09, WHITE, { weight: 700 });
  logo(g, n, c, y + h * 0.435, w * 0.9, h * 0.47, { main: INK, cut: WHITE, pop: RED });
  box(g, x, y + h * 0.72, w, h * 0.28, INK);
  text(g, PHONE, c, y + h * 0.92, w * 0.9, h * 0.2, YELLOW, { weight: 900 });
}

const DECAL = "#b8102b";
const DRAW: Record<ArtId, (g: G, n: string, tag: string) => void> = {
  // One color, because that's the kit price on the page.
  truck(g, n) {
    // Same size and spot as the step photos in the kit page slider.
    logo(g, n, 701, 415, 350, 58, { main: DECAL, cut: WHITE });
    text(g, PHONE, 701, 476, 350, 35, DECAL, { stretch: 112 });
  },
  van(g, n) {
    logo(g, n, 660, 292, 600, 112, { main: DECAL, cut: WHITE });
    text(g, PHONE, 660, 452, 440, 54, DECAL, { stretch: 112 });
  },
  trailer(g, n) {
    logo(g, n, 890, 294, 800, 160, { main: DECAL, cut: WHITE });
    text(g, PHONE, 890, 449, 620, 62, DECAL, { stretch: 112 });
  },
  cart(g, n) {
    logo(g, n, 1270, 333, 222, 96, { main: DECAL, cut: WHITE });
    text(g, PHONE, 1270, 417, 210, 28, DECAL, { stretch: 112 });
  },
  atv(g, n) {
    logo(g, n, 826, 348, 132, 100, { main: DECAL, cut: WHITE });
  },
  boat(g, n) {
    logo(g, n, 1010, 440, 460, 88, { main: DECAL, cut: WHITE });
    text(g, "OH 0134 NF", 575, 412, 200, 36, "#1d2a44", { weight: 800, spacing: 0.02 });
  },
  door(g, n) {
    logo(g, n, 850, 222, 380, 158, { main: WHITE, cut: "#25292a" });
    box(g, 690, 322, 320, 4, WHITE);
    [["Mon-Fri", "8-5"], ["Saturday", "9-1"], ["Sunday", "Closed"]].forEach(([a, b], i) => {
      text(g, a, 690, 364 + i * 41, 200, 32, WHITE, { anchor: "start", weight: 600 });
      text(g, b, 1010, 364 + i * 41, 120, 32, WHITE, { anchor: "end", weight: 600 });
    });
    box(g, 690, 468, 320, 4, WHITE);
    text(g, PHONE, 850, 516, 320, 40, WHITE);
  },
  banner(g, n, tag) {
    const x = 373, y = 127, w = 956, h = 480;
    box(g, x, y, w, h, INK);
    el(g, "path", { d: `M${x + w * 0.74} ${y}h${w * 0.09}l${-h * 0.3} ${h}h${-w * 0.09}z M${x + w * 0.87} ${y}h${w * 0.045}l${-h * 0.3} ${h}h${-w * 0.045}z`, fill: "#2a2f34" });
    logo(g, n, 850, y + h * 0.36, w * 0.88, h * 0.52, { main: WHITE, cut: INK, pop: YELLOW, barText: INK });
    box(g, x, y + h * 0.7, w, h * 0.3, RED);
    text(g, tag, x + w * 0.05, y + h * 0.88, w * 0.32, h * 0.11, YELLOW, { weight: 800, anchor: "start" });
    text(g, PHONE, x + w * 0.95, y + h * 0.9, w * 0.52, h * 0.18, WHITE, { weight: 900, stretch: 104, anchor: "end" });
  },
  tent(g, n, tag) {
    const a = el(g, "g", {});
    const b = el(g, "g", {});
    a.style.mixBlendMode = "multiply";
    el(a, "path", { d: "M515 207Q850 214 1187 204V278Q850 284 515 280z", fill: INK });
    box(a, 515, 268, 672, 11, RED);
    logo(a, n, 850, 240, 620, 44, { main: WHITE, cut: INK, pop: YELLOW }, { one: true });
    el(a, "path", { d: "M614 312H1088V516H614z", fill: RED });
    logo(a, n, 850, 391, 430, 126, { main: WHITE, cut: RED, pop: YELLOW, barText: "#8f0d21" });
    text(a, PHONE, 850, 502, 400, 38, YELLOW, { weight: 900 });
    b.style.opacity = ".9";
    logo(b, n, 850, 584, 300, 66, { main: WHITE, cut: "#1a1c1e", pop: YELLOW, barText: INK });
    text(b, tag, 850, 647, 240, 24, YELLOW, { weight: 700 });
  },
  cover(g, n) {
    logo(g, n, 604, 398, 800, 250, { main: INK, cut: WHITE, pop: RED });
    el(g, "path", { d: "M113 560Q600 572 1100 558L1093 642Q600 658 119 644z", fill: RED });
    text(g, PHONE, 604, 625, 700, 66, WHITE, { weight: 900, stretch: 108 });
  },
  "yard-sign": (g, n) => yardSign(g, n, 577, 110, 547, 413),
  yardHand: (g, n) => yardSign(g, n, 362, 42, 482, 352),
  print(g, n) {
    const x = 534, y = 177, w = 632, h = 370, l = x + w * 0.385;
    box(g, x, y, w * 0.32, h, RED);
    mark(g, n, x + w * 0.05, y + h * 0.5 - w * 0.11, w * 0.22, { main: WHITE, cut: RED, pop: YELLOW });
    box(g, x + w * 0.32, y, w * 0.012, h, YELLOW);
    logo(g, n, l, y + h * 0.36, w * 0.56, h * 0.36, { main: INK, cut: WHITE, bar: RED }, { mark: false, start: true });
    text(g, PHONE, l, y + h * 0.735, w * 0.56, h * 0.12, RED, { anchor: "start" });
    text(g, "Columbus, Ohio", l, y + h * 0.86, w * 0.5, h * 0.075, INK, { anchor: "start", weight: 500 });
  },
  form(g, n) {
    g.setAttribute("transform", "rotate(-11.8 512 243)");
    logo(g, n, 322, 240, 230, 84, { main: RED, cut: WHITE }, { start: true });
    text(g, "Work order", 697, 226, 130, 25, INK, { anchor: "end", weight: 800, stretch: 88 });
    text(g, PHONE, 697, 258, 130, 21, INK, { anchor: "end", weight: 700 });
  },
  shirt(g, n) {
    const W = "#f3f1ec";
    logo(g, n, 850, 262, 270, 176, { main: W, cut: "#1b1c1f" });
    text(g, PHONE, 850, 396, 220, 28, W, { weight: 700 });
  },
  label(g, n) {
    box(g, 697, 183, 310, 310, "rgba(20,24,27,.2)", 11);
    serviceLabel(g, n, 695, 180, 310);
  },
  press(g, n) {
    // The thumb covers a corner of the label.
    const clip = el(g, "clipPath", { id: "thumb" });
    el(clip, "path", { d: "M405 178H795V517L770 498 745 490 722 494 712 510 715 529 733 543 765 558 779 569H405z" });
    serviceLabel(el(g, "g", { "clip-path": "url(#thumb)" }), n, 405, 178, 390);
  },
};

const LIT = new Set<ArtId>(["label", "press", "door", "shirt", "tent", "cover"]);

/** Draws the name on one picture. The <g> has to be visible, or text can't be measured. */
export function drawName(g: SVGGElement, id: ArtId, typed: string, sample = PLACEHOLDER_NAME, tag = "Free estimates") {
  const name = typed.trim().replace(/\s+/g, " ") || sample;
  g.textContent = "";
  DRAW[id](g, name, tag);
  const ink = !LIT.has(id) || id === "press" || id === "cover";
  g.style.mixBlendMode = ink ? "multiply" : "normal";
  g.style.opacity = id === "tent" ? "1" : id === "label" ? ".97" : ink ? ".96" : ".92";
}

/** Archivo has to be loaded first, or the text comes out the wrong size. */
export async function artFontsReady() {
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-archivo").trim() || getComputedStyle(document.body).getPropertyValue("--font-archivo").trim() || "Archivo";
  await Promise.all([document.fonts.load(`900 20px ${family}`), document.fonts.load(`600 20px ${family}`)]).catch(() => {});
  await document.fonts.ready;
}
