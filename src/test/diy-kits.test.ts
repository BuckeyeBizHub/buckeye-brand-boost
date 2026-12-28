import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { PRICES } from "@/content/prices";
import { PRODUCTS } from "@/content/catalog";
import { ENDINGS } from "@/content/endings";
import { CHOICES } from "@/content/home";
import * as diy from "@/content/diy-kits";
import type { JobCoverage, JobVehicle, JobWhen, PickPlace, PickSurface, PickWhat } from "@/content/diy-kits";

const WHAT: PickWhat[] = ["door", "glass", "fleet", "wrap"];
const SURF: PickSurface[] = ["flat", "curve"];
const LOC: PickPlace[] = ["cbus", "away"];
const combos = WHAT.flatMap((w) => SURF.flatMap((s) => LOC.map((l) => [w, s, l] as const)));
const file = (src: string) => fs.existsSync(`public${src}`);

describe("kit picker", () => {
  it("answers all 16 combinations with a button to /contact or the wraps page", () => {
    expect(combos).toHaveLength(16);
    for (const c of combos) {
      const a = diy.pickAnswer(...c);
      expect(a.title && a.text, c.join("/")).toBeTruthy();
      expect(a.buttons.length, c.join("/")).toBeGreaterThan(0);
      for (const b of a.buttons) expect(b.href).toMatch(/^(\/contact\?product=(truck|door)&source=diy-[a-z-]+-kits|\/vehicle-wraps(#job)?)$/);
    }
  });

  it("never offers to wrap a vehicle ourselves", () => {
    for (const s of SURF) {
      expect(diy.pickAnswer("wrap", s, "cbus").title).toBe("That's a wrap. Let me shop it.");
      expect(diy.pickAnswer("wrap", s, "away").text).toContain("I shop wraps around Columbus only.");
    }
  });
});

describe("job sheet", () => {
  const V: JobVehicle[] = ["van", "pickup", "box", "trailer"];
  const C: JobCoverage[] = ["full", "partial", "letter", "help"];
  const W: JobWhen[] = ["flex", "month", "date"];
  it("has a picture for every vehicle and coverage, and the quote form note can read every answer back", () => {
    for (const v of V)
      for (const c of C) {
        expect(file(diy.jobPicture({ v, c, n: 1, o: "no", w: "flex" }).src), `${v}-${c}`).toBe(true);
        for (const w of W)
          for (const o of ["no", "yes"] as const)
            for (const n of [1, 2, 99]) {
              const source = new URL(diy.jobHref({ v, c, n, o, w }), "https://x.test").searchParams.get("source");
              expect(diy.describeSource(source), String(source)).toMatch(/^Wrap job: /);
            }
      }
  });
  it("ignores anything else in the web address", () => {
    for (const bad of [null, "", "website", "wrap-job: call 555-1234", "diy-made-up-home", "<b>hi</b>"]) expect(diy.describeSource(bad)).toBeNull();
    expect(diy.describeSource("diy-truck-door-kits")).toBe("Truck door kit");
  });
});

describe("photos, prices and endings", () => {
  it("has every staged photo on disk", () => {
    const all = [
      diy.SLIDER_START,
      ...diy.SLIDER_FRAMES,
      ...CHOICES.flatMap((c) => [c.img, ...(c.photo ? [c.photo.src] : [])]),
      ...diy.TOOL_JOBS.map((x) => x.img),
      ...diy.KITS.map((x) => x.img),
      ...diy.STEPS.map((x) => x.img),
    ];
    expect(all.filter((s) => !file(s))).toEqual([]);
  });
  it("shows the approved prices, and no wrap price", () => {
    expect(diy.KITS.flatMap((k) => k.kit.map((r) => r[1]))).toEqual([
      "from $99", "from $125", "from $27", "from $99", "from $139", "from $55", "from $645", "Ask me",
    ]);
    expect(PRICES["door-lettering"].from).toBe(249);
    expect(PRICES["window-lettering"].from).toBe(149);
    expect(PRICES["shop-door-color-installed"].from).toBe(199);
    expect(Object.keys(PRICES).filter((k) => k.includes("wrap"))).toEqual([]);
  });
  it("gives every product page its own ending", () => {
    const slugs = PRODUCTS.filter((p) => p.slug !== "vehicle-wraps").map((p) => p.slug);
    expect(slugs.filter((s) => !ENDINGS[s])).toEqual([]);
    expect(Object.keys(ENDINGS).filter((s) => !slugs.includes(s))).toEqual([]);
    expect(new Set(Object.values(ENDINGS).map((e) => e.title)).size).toBe(slugs.length);
  });
});
