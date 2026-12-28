"use client";
import { useEffect, useRef } from "react";
import { NAME_SPOTS, PLACEHOLDER_BAKERY, PLACEHOLDER_NAME, type NameSpot, type NameSpotId } from "@/content/home";

const NS = "http://www.w3.org/2000/svg";

/** Long names split into two even lines, except where the spot is one line high. */
function lines(name: string, one?: boolean): string[] {
  const words = name.split(" ");
  if (one || name.length <= 9 || words.length < 2) return [name];
  let best = [name];
  let shortest = Infinity;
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

/**
 * The typed name on a picture, shrunk until it fits. Lives inside an <svg>.
 * `show` is false while the picture is hidden, because hidden text can't be
 * measured. Drawing only: nothing typed is saved or sent.
 */
export default function NameArt({ spot, name, show = true }: { spot: NameSpotId; name: string; show?: boolean }) {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    let alive = true;
    const p: NameSpot = NAME_SPOTS[spot];
    const draw = () => {
      const g = ref.current;
      if (!alive || !g || !show) return;
      const typed = name.trim().replace(/\s+/g, " ") || (p.bakery ? PLACEHOLDER_BAKERY : PLACEHOLDER_NAME);
      g.textContent = "";
      const text = (t: string, color: string, size: number) => {
        const e = document.createElementNS(NS, "text");
        e.textContent = t;
        e.setAttribute("text-anchor", "middle");
        e.setAttribute("fill", color);
        e.setAttribute("font-size", String(size));
        e.setAttribute("x", String(p.cx));
        g.append(e);
        return e;
      };
      const rows = lines(typed, p.one).map((t) => text(t, p.color, p.z));
      const widest = Math.max(...rows.map((e) => e.getBBox().width));
      const size = Math.min(p.z, (p.z * p.w) / (widest || 1));
      const lineHeight = size * 1.02;
      let y = p.cy - (lineHeight * rows.length + p.subSize * 1.15) / 2 + size * 0.8;
      for (const e of rows) {
        e.setAttribute("font-size", String(size));
        e.setAttribute("y", String(y));
        y += lineHeight;
      }
      text(p.sub, p.subColor ?? p.color, p.subSize).setAttribute("y", String(y - size * 0.8 + p.subSize * 0.98));
    };
    draw();
    document.fonts.ready.then(draw);
    return () => {
      alive = false;
    };
  }, [spot, name, show]);

  const p: NameSpot = NAME_SPOTS[spot];
  return (
    <g
      ref={ref}
      className="nx"
      transform={p.r ? `rotate(${p.r} ${p.cx} ${p.cy})` : undefined}
      style={{ mixBlendMode: p.ink ? "multiply" : "normal", opacity: p.ink ? 0.96 : 0.92 }}
    />
  );
}
