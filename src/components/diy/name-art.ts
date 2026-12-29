// The typed name, laid out on each picture the way it would really look: color
// blocks, initials, hours, a service sticker. Ported from David's design file
// (Dec 28, 2026). Numbers are positions on the photo: x, y, width, height.
// Drawing only: nothing typed is saved or sent. The phone number is made up.

export type ArtId = "truck" | "door" | "banner" | "tent" | "yard-sign" | "print" | "shirt" | "label" | "cover" | "press" | "yardHand" | "form" | "mesh" | "standup" | "standups";

const NS = "http://www.w3.org/2000/svg";
const RED = "#c4122e";
const INK = "#15181b";
const YELLOW = "#ffc42e";
const WHITE = "#fff";
const PHONE = "614-555-0134";
export const PLACEHOLDER_NAME = "North Fork Plumbing";
export const NAME_MAX = 26;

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

/** The name on one or two lines, centered on cy in a space of w by h. */
function nameIn(g: G, name: string, x: number, cy: number, w: number, h: number, fill: string, o: TextOpts & { one?: boolean; max?: number } = {}) {
  const rows = lines(name, o.one).map((t) => text(g, t, x, 0, 1e9, 100, fill, { weight: 900, stretch: o.stretch ?? 100, anchor: o.anchor, spacing: -0.015 }));
  const widest = Math.max(...rows.map((e) => e.getBBox().width)) || 1;
  const size = Math.min(o.max ?? 999, (100 * w) / widest, h / (rows.length * 0.96 - 0.24));
  const lineHeight = size * 0.96;
  let y = cy - (lineHeight * (rows.length - 1)) / 2 + size * 0.35;
  for (const e of rows) {
    e.setAttribute("font-size", String(size));
    e.setAttribute("y", String(y));
    e.setAttribute("data-name", "");
    y += lineHeight;
  }
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

function serviceLabel(g: G, n: string, x: number, y: number, s: number) {
  const c = x + s / 2;
  box(g, x, y, s, s, WHITE, s * 0.035);
  el(g, "path", { d: `M${x} ${y + s * 0.53}V${y + s * 0.035}q0 ${-s * 0.035} ${s * 0.035} ${-s * 0.035}H${x + s * 0.965}q${s * 0.035} 0 ${s * 0.035} ${s * 0.035}V${y + s * 0.53}z`, fill: RED });
  box(g, x, y + s * 0.53, s, s * 0.022, YELLOW);
  text(g, "Serviced by", c, y + s * 0.115, s * 0.8, s * 0.066, YELLOW, { weight: 700 });
  nameIn(g, n, c, y + s * 0.325, s * 0.86, s * 0.33, WHITE, { stretch: 92, max: s * 0.2 });
  text(g, PHONE, c, y + s * 0.735, s * 0.88, s * 0.17, INK, { weight: 900, stretch: 88 });
  for (const [t, a, b] of [["Date", 0.06, 0.44], ["Tech", 0.54, 0.94]] as const) {
    text(g, t, x + s * a, y + s * 0.905, s * 0.2, s * 0.058, INK, { anchor: "start", weight: 600 });
    box(g, x + s * (a + 0.14), y + s * 0.91, s * (b - a - 0.14), s * 0.006, INK);
  }
}

function yardSign(g: G, n: string, x: number, y: number, w: number, h: number) {
  const c = x + w / 2;
  box(g, x, y, w, h * 0.16, RED);
  text(g, "Another job by", c, y + h * 0.115, w * 0.8, h * 0.095, WHITE, { weight: 700 });
  nameIn(g, n, c, y + h * 0.42, w * 0.88, h * 0.4, INK, { stretch: 96, max: h * 0.25 });
  box(g, x, y + h * 0.7, w, h * 0.3, INK);
  text(g, PHONE, c, y + h * 0.905, w * 0.88, h * 0.2, YELLOW, { weight: 900 });
}

type Pt = [number, number];

/**
 * A flat piece of artwork, w by h, laid on a banner seen from the side: give the
 * banner's corners on the photo (top left, top right, bottom right, bottom left).
 * Letters go on one at a time, so they shrink toward the far edge like real ones.
 */
function onto(w: number, h: number, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: [Pt, Pt, Pt, Pt]) {
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const p = (sx * dy2 - dx2 * sy) / det, q = (dx1 * sy - sx * dy1) / det;
  const at = (x: number, y: number): Pt => {
    const u = x / w, v = y / h, d = p * u + q * v + 1;
    return [((x1 - x0 + p * x1) * u + (x3 - x0 + q * x3) * v + x0) / d, ((y1 - y0 + p * y1) * u + (y3 - y0 + q * y3) * v + y0) / d];
  };
  const shape = (g: G, points: Pt[], fill: string) => el(g, "path", { d: `M${points.map(([x, y]) => at(x, y).map((n) => n.toFixed(1)).join(" ")).join("L")}z`, fill });
  /** Moves flat text onto the banner, letter by letter. */
  const lay = (g: G, flat: SVGGraphicsElement) => {
    const t = flat as SVGTextElement;
    const words = t.textContent ?? "";
    const size = Number(t.getAttribute("font-size"));
    const mid = Number(t.getAttribute("y")) - size * 0.35;
    for (let i = 0; i < words.length; i++) {
      if (words[i] === " ") continue;
      const x = (t.getStartPositionOfChar(i).x + t.getEndPositionOfChar(i).x) / 2;
      const [cx, cy] = at(x, mid), [ax, ay] = at(x + 1, mid), [bx, by] = at(x, mid + 1);
      const c = t.cloneNode() as SVGTextElement;
      c.textContent = words[i];
      c.setAttribute("x", "0");
      c.setAttribute("y", String(size * 0.35));
      c.setAttribute("text-anchor", "middle");
      c.style.letterSpacing = "0";
      c.setAttribute("transform", `matrix(${[ax - cx, ay - cy, bx - cx, by - cy, cx, cy].map((n) => n.toFixed(4)).join(" ")})`);
      g.append(c);
    }
    t.remove();
  };
  return {
    rect: (g: G, x: number, y: number, rw: number, rh: number, fill: string) => shape(g, [[x, y], [x + rw, y], [x + rw, y + rh], [x, y + rh]], fill),
    text: (g: G, ...a: [string, number, number, number, number, string, TextOpts?]) => lay(g, text(g, ...a)),
    name: (g: G, ...a: [string, number, number, number, number, string, (TextOpts & { one?: boolean; max?: number })?]) => {
      const before = new Set(g.children);
      nameIn(g, ...a);
      for (const e of [...g.children]) if (!before.has(e)) lay(g, e as SVGGraphicsElement);
    },
  };
}

/** Stand-up banner artwork, 33 x 81. The bottom stays plain: a table usually blocks it. */
function standUp(g: G, n: string, tag: string, corners: [Pt, Pt, Pt, Pt], flip = false) {
  const b = onto(330, 810, corners);
  b.rect(g, 0, 0, 330, 810, flip ? RED : INK);
  b.rect(g, 0, 0, 330, 262, flip ? INK : RED);
  b.rect(g, 0, 262, 330, 9, YELLOW);
  b.text(g, initials(n), 165, 188, 230, 160, WHITE, { weight: 900, stretch: 92 });
  b.name(g, n, 165, 366, 286, 130, WHITE, { stretch: 92, max: 62 });
  b.text(g, PHONE, 165, 500, 286, 46, flip ? WHITE : YELLOW, { weight: 900 });
  b.text(g, tag, 165, 552, 250, 30, WHITE, { weight: 600 });
}

const DRAW: Record<ArtId, (g: G, n: string, tag: string) => void> = {
  truck(g, n) {
    nameIn(g, n, 701, 424, 405, 60, "#b8102b", { one: true, stretch: 112, max: 52 });
    text(g, PHONE, 701, 490, 405, 46, "#b8102b", { stretch: 112 });
  },
  door(g, n) {
    nameIn(g, n, 850, 232, 390, 130, WHITE, { stretch: 96, max: 72 });
    box(g, 690, 314, 320, 4, WHITE);
    [["Mon-Fri", "8-5"], ["Saturday", "9-1"], ["Sunday", "Closed"]].forEach(([a, b], i) => {
      text(g, a, 690, 358 + i * 42, 200, 32, WHITE, { anchor: "start", weight: 600 });
      text(g, b, 1010, 358 + i * 42, 120, 32, WHITE, { anchor: "end", weight: 600 });
    });
    box(g, 690, 466, 320, 4, WHITE);
    text(g, PHONE, 850, 515, 320, 40, WHITE);
  },
  banner(g, n, tag) {
    const x = 373, y = 127, w = 956, h = 480;
    box(g, x, y, w, h, INK);
    el(g, "path", { d: `M${x + w * 0.74} ${y}h${w * 0.09}l${-h * 0.3} ${h}h${-w * 0.09}z M${x + w * 0.87} ${y}h${w * 0.045}l${-h * 0.3} ${h}h${-w * 0.045}z`, fill: "#2a2f34" });
    text(g, tag, 850, y + h * 0.23, w * 0.8, h * 0.115, YELLOW, { weight: 700 });
    nameIn(g, n, 850, y + h * 0.455, w * 0.88, h * 0.33, WHITE, { one: true, max: h * 0.3 });
    box(g, x, y + h * 0.68, w, h * 0.32, RED);
    text(g, PHONE, 850, y + h * 0.9, w * 0.8, h * 0.21, WHITE, { weight: 900, stretch: 108 });
  },
  tent(g, n, tag) {
    const a = el(g, "g", {});
    const b = el(g, "g", {});
    a.style.mixBlendMode = "multiply";
    el(a, "path", { d: "M515 207Q850 214 1187 204V278Q850 284 515 280z", fill: INK });
    box(a, 515, 268, 672, 11, RED);
    nameIn(a, n, 850, 240, 600, 46, WHITE, { one: true, max: 44 });
    el(a, "path", { d: "M614 312H1088V516H614z", fill: RED });
    text(a, initials(n), 850, 452, 200, 120, WHITE, { weight: 900, stretch: 92 });
    text(a, PHONE, 850, 502, 400, 38, YELLOW, { weight: 900 });
    b.style.opacity = ".9";
    nameIn(b, n, 850, 588, 300, 50, WHITE, { one: true, max: 40 });
    text(b, tag, 850, 636, 240, 26, YELLOW, { weight: 700 });
  },
  cover(g, n) {
    nameIn(g, n, 604, 405, 760, 170, INK, { max: 118 });
    el(g, "path", { d: "M113 560Q600 572 1100 558L1093 642Q600 658 119 644z", fill: RED });
    text(g, PHONE, 604, 625, 700, 66, WHITE, { weight: 900, stretch: 108 });
  },
  "yard-sign": (g, n) => yardSign(g, n, 577, 110, 547, 413),
  yardHand: (g, n) => yardSign(g, n, 362, 42, 482, 352),
  mesh(g, n, tag) {
    // The banner sags between its corners, so the color is cut to the real edge.
    const clip = el(g, "clipPath", { id: "mesh-edge" });
    el(clip, "path", { d: "M184 114Q560 232 1004 265L1006 608Q600 732 186 768z" });
    const on = el(g, "g", { "clip-path": "url(#mesh-edge)" });
    const b = onto(1200, 600, [[184, 118], [1004, 268], [1006, 606], [186, 764]]);
    b.rect(on, -20, -60, 1240, 720, INK);
    b.rect(on, -20, 420, 1240, 260, RED);
    b.text(on, tag, 600, 142, 900, 66, YELLOW, { weight: 700 });
    b.name(on, n, 600, 292, 1060, 180, WHITE, { one: true, max: 150 });
    b.text(on, PHONE, 600, 545, 900, 112, WHITE, { weight: 900, stretch: 108 });
  },
  standup(g, n, tag) {
    standUp(g, n, tag, [[607, 249], [782, 168], [786, 834], [594, 816]]);
  },
  standups(g, n, tag) {
    standUp(g, n, tag, [[441, 207], [727, 172], [727, 921], [441, 903]]);
    standUp(g, n, tag, [[841, 181], [1137, 106], [1134, 966], [841, 911]], true);
  },
  print(g, n) {
    const x = 534, y = 177, w = 632, h = 370, l = x + w * 0.385;
    box(g, x, y, w * 0.32, h, RED);
    text(g, initials(n), x + w * 0.16, y + h * 0.585, w * 0.24, h * 0.34, WHITE, { weight: 900, stretch: 92 });
    box(g, x + w * 0.32, y, w * 0.012, h, YELLOW);
    nameIn(g, n, l, y + h * 0.33, w * 0.56, h * 0.34, INK, { anchor: "start", stretch: 96, max: h * 0.19 });
    text(g, PHONE, l, y + h * 0.735, w * 0.56, h * 0.12, RED, { anchor: "start" });
    text(g, "Columbus, Ohio", l, y + h * 0.86, w * 0.5, h * 0.075, INK, { anchor: "start", weight: 500 });
  },
  form(g, n) {
    g.setAttribute("transform", "rotate(-11.8 512 243)");
    box(g, 328, 204, 78, 78, RED, 5);
    text(g, initials(n), 367, 257, 62, 40, WHITE, { weight: 900, stretch: 92 });
    nameIn(g, n, 420, 226, 190, 40, RED, { anchor: "start", one: true, max: 30, stretch: 90 });
    text(g, PHONE, 420, 262, 180, 21, INK, { anchor: "start", weight: 700 });
    text(g, "Work order", 697, 262, 100, 21, INK, { anchor: "end", weight: 700, stretch: 88 });
  },
  shirt(g, n) {
    const W = "#f3f1ec";
    el(g, "rect", { x: 812, y: 172, width: 76, height: 76, rx: 12, fill: "none", stroke: W, "stroke-width": 6 });
    text(g, initials(n), 850, 226, 56, 44, W, { weight: 900, stretch: 92 });
    nameIn(g, n, 850, 306, 290, 84, W, { stretch: 96, max: 52 });
    box(g, 740, 362, 220, 4, W);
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
