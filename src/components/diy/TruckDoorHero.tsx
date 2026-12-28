"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { TRUCK_DOOR_DRAWING } from "@/content/diy-art";

const STEPS: [number, string][] = [
  [0, "Clean the door, then tape it up"],
  [0.17, "Flip it up and peel the paper"],
  [0.47, "Lay it down and squeegee"],
  [0.79, "Pull the clear tape away"],
  [0.995, "Done. That's your name on the door."],
];
const PLACEHOLDER = "North Fork Plumbing";

/**
 * Home page top: the truck door drawing. It plays once, then the visitor can
 * drag the slider (finger, mouse or arrow keys). With reduced motion on it
 * shows the finished door. The name box only changes the drawing: it is not
 * in a form, and nothing typed is saved, sent or put in the web address.
 */
export default function TruckDoorHero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const $ = (id: string) => host.querySelector<SVGElement & HTMLElement>(`#dd-${id}`)!;
    const r = $("rg") as unknown as HTMLInputElement;
    const nm = $("nm") as unknown as HTMLInputElement;
    const sl = $("sl");
    const X = 170, Y = 262, W = 364, H = 178, F = 0.9;
    type Pt = [number, number];
    const sm = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
    const ph = (t: number, a: number, b: number) => sm((t - a) / (b - a));
    const P = (q: Pt[]) => (q.length ? "M" + q.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L") + "Z" : "");
    const cut = (q: Pt[], a: number, b: number, d: number, s: number) => {
      const o: Pt[] = [];
      q.forEach((p, i) => {
        const n = q[(i + 1) % q.length];
        const u = (p[0] * a + p[1] * b - d) * s;
        const v = (n[0] * a + n[1] * b - d) * s;
        if (u >= 0) o.push(p);
        if (u * v < 0) {
          const k = u / (u - v);
          o.push([p[0] + (n[0] - p[0]) * k, p[1] + (n[1] - p[1]) * k]);
        }
      });
      return o;
    };
    const peel = (q: Pt[], deg: number, t: number): [string, string] => {
      const a = Math.cos(deg), b = Math.sin(deg);
      const z = q.map((p) => p[0] * a + p[1] * b);
      const lo = Math.min(...z);
      const d = lo + (Math.max(...z) - lo) * t;
      return [
        P(cut(q, a, b, d, 1)),
        P(
          cut(q, a, b, d, -1).map((p): Pt => {
            const k = 2 * (d - p[0] * a - p[1] * b);
            return [p[0] + k * a, p[1] + k * b];
          }),
        ),
      ];
    };
    const box = (y: number, h: number): Pt[] => [[X, y], [X + W, y], [X + W, y + h], [X, y + h]];
    const on = (e: string, v: boolean, o?: number) => {
      $(e).style.display = v ? "" : "none";
      if (o != null) $(e).setAttribute("opacity", String(o));
    };
    const fit = () => {
      const n = host.querySelector<SVGTextElement>("#dd-art .n")!;
      n.textContent = nm.value.trim() || PLACEHOLDER;
      n.setAttribute("font-size", "56");
      const w = n.getBBox().width;
      n.setAttribute("font-size", String(Math.min(56, (56 * 322) / (w || 1))));
      $("art2").innerHTML = $("art").innerHTML;
    };
    const draw = (t: number) => {
      const up = ph(t, 0.17, 0.27), dn = ph(t, 0.47, 0.56), y = 1 - (1 + F) * (up - dn);
      const pp = ph(t, 0.27, 0.47), sq = t >= 0.56, cl = ph(t, 0.79, 1), paper = t < 0.47;
      on("sh", !sq && t > 0.004, Math.min(1, t / 0.05));
      $("sh").setAttribute("transform", `translate(0 ${Y + (1 - ph(t, 0, 0.12)) * 200}) scale(1 ${Math.abs(y) < 0.02 ? 0.02 : y}) translate(0 ${-Y})`);
      const back = y < 0;
      $("shr").setAttribute("fill", paper && !back ? "#f7efdd" : back && up < 1 ? "#fffdf8" : "#f4ecd9");
      $("shr").setAttribute("fill-opacity", paper && up < 1 ? "1" : ".6");
      $("art2").setAttribute("opacity", back && up < 1 ? "0" : back ? ".55" : ".9");
      const pk = up >= 1 && t < 0.47;
      on("pap", pk);
      on("papf", pk && pp > 0, pp > 0.9 ? (1 - pp) * 10 : 1);
      if (pk) {
        const [a, b] = peel(box(Y - H * F, H * F), 0.5, pp);
        $("pap").setAttribute("d", a);
        $("papf").setAttribute("d", b);
      }
      on("art", sq);
      on("tp0", t > 0.12 && t < 0.17);
      on("tp", t >= 0.17 && t < 0.82);
      const a = ph(t, 0.57, 0.68), b = ph(t, 0.68, 0.79), m = X + W / 2;
      on("h1", sq && t < 0.8);
      on("h2", sq && t < 0.8);
      $("h1").setAttribute("x", String(m + (a * W) / 2));
      $("h1").setAttribute("width", String(Math.max(0, (W / 2) * (1 - a) - 2)));
      $("h2").setAttribute("x", String(X + 2));
      $("h2").setAttribute("width", String(Math.max(0, (W / 2) * (1 - b) - 2)));
      on("sqg", t > 0.555 && t < 0.79);
      const l = t >= 0.68;
      $("sqg").setAttribute("transform", `translate(${l ? m - b * (W / 2 - 24) : m + a * (W / 2 - 24)} 352) scale(${l ? -1 : 1} 1)`);
      on("cl", sq && t < 1);
      on("clf", cl > 0 && t < 1, cl > 0.86 ? (1 - cl) * 7 : 1);
      if (sq) {
        const [p, q] = peel(box(Y, H), 0.42, cl);
        $("cl").setAttribute("d", p);
        $("clf").setAttribute("d", q);
      }
      const s = STEPS.filter((z) => t >= z[0]).pop()![1];
      if (sl.textContent !== s) sl.textContent = s;
      r.setAttribute("aria-valuetext", s);
    };

    let raf = 0;
    let alive = true;
    const stop = () => cancelAnimationFrame(raf);
    const onRange = () => {
      stop();
      draw(Number(r.value) / 1000);
    };
    const onName = () => {
      stop();
      fit();
      r.value = "1000";
      draw(1);
    };
    r.addEventListener("input", onRange);
    r.addEventListener("pointerdown", stop);
    r.addEventListener("keydown", stop);
    nm.addEventListener("input", onName);

    const run = () => {
      if (!alive) return;
      fit();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return draw(1);
      let z: number | undefined;
      const f = (n: number) => {
        z ??= n;
        const t = Math.min(1, (n - z) / 8500);
        r.value = String(t * 1000);
        draw(t);
        if (t < 1) raf = requestAnimationFrame(f);
        else sl.textContent = "Your turn. Drag to put it on.";
      };
      raf = requestAnimationFrame(f);
    };
    // Draw the finished door at once, so it never shows half drawn.
    draw(1);
    document.fonts.ready.then(run);

    return () => {
      alive = false;
      stop();
      r.removeEventListener("input", onRange);
      r.removeEventListener("pointerdown", stop);
      r.removeEventListener("keydown", stop);
      nm.removeEventListener("input", onName);
    };
  }, []);

  return (
    <section className="hh">
      <div className="w">
        <div>
          <h1>Put your own name on the door.</h1>
          <p className="le">
            I make the decal, pack the tools for your job and send the steps. You put it on and skip the install bill.
            Rather not? I install around Columbus.
          </p>
          <div className="bs">
            <Link className="bt r" href="/diy-decal-kits">
              See the kits
            </Link>
            <Link className="bt o" href="/diy-decal-kits#pick">
              Kit or installed?
            </Link>
          </div>
        </div>
        <div ref={root}>
          <svg
            id="sc"
            viewBox="0 0 640 500"
            role="img"
            aria-label="A drawing of a truck door. The decal is taped up, the paper is peeled off, it is squeegeed flat, and the clear tape is pulled away."
            dangerouslySetInnerHTML={{ __html: TRUCK_DOOR_DRAWING }}
          />
          <div className="ct">
            <label>
              Try your business name
              <input type="text" id="dd-nm" maxLength={26} autoComplete="off" placeholder={PLACEHOLDER} />
            </label>
            <label>
              <span id="dd-sl">Drag to put it on</span>
              <input type="range" id="dd-rg" min={0} max={1000} defaultValue={1000} aria-label="Put the decal on, step by step" />
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
