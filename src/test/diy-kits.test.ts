import { describe, expect, it } from "vitest";
import { PRICES } from "@/content/prices";
import { TOOL_DRAWINGS, STEP_DRAWINGS } from "@/content/diy-art";
import { KITS, KIT_TABLE, STEPS, TOOL_JOBS, kitHref, pickAnswer, type PickPlace, type PickSurface, type PickWhat } from "@/content/diy-kits";

const WHAT: PickWhat[] = ["door", "glass", "fleet", "wrap"];
const SURF: PickSurface[] = ["flat", "curve"];
const LOC: PickPlace[] = ["cbus", "away"];

describe("DIY kit picker", () => {
  const combos = WHAT.flatMap((w) => SURF.flatMap((s) => LOC.map((l) => [w, s, l] as const)));

  it("has 16 combinations, each with an answer and a /contact button", () => {
    expect(combos).toHaveLength(16);
    for (const c of combos) {
      const a = pickAnswer(...c);
      expect(a.title.length, c.join("/")).toBeGreaterThan(5);
      expect(a.text.length, c.join("/")).toBeGreaterThan(20);
      expect(a.buttons.length, c.join("/")).toBeGreaterThan(0);
      for (const b of a.buttons) expect(kitHref(b.pick, "kits")).toMatch(/^\/contact\?source=diy-[a-z-]+-kits$/);
    }
  });

  it("matches the design's answers", () => {
    expect(pickAnswer("door", "flat", "cbus").text).toBe("Put it on yourself from $99, or have me do it from $249.");
    expect(pickAnswer("glass", "flat", "cbus").text).toBe("Put it on yourself from $99, or have me do it from $149.");
    expect(pickAnswer("glass", "flat", "cbus").buttons.map((b) => b.label)).toEqual(["Get a kit price", "Have it installed"]);
    expect(pickAnswer("door", "flat", "away").title).toBe("This is a good one to do yourself.");
    expect(pickAnswer("glass", "curve", "cbus").title).toBe("Let me install this one.");
    expect(pickAnswer("fleet", "curve", "away").title).toBe("Send me a photo first.");
    expect(pickAnswer("fleet", "flat", "cbus").title).toBe("Kits, installed, or some of each.");
    expect(pickAnswer("fleet", "flat", "away").title).toBe("Order the fleet kit.");
    expect(pickAnswer("wrap", "flat", "cbus").buttons[0].label).toBe("Ask who I'd call");
    expect(pickAnswer("wrap", "curve", "away").buttons[0].label).toBe("Ask about a door kit");
  });
});

describe("DIY kit content", () => {
  it("has four tool lists, each with a picture for every tool", () => {
    expect(TOOL_JOBS.map((j) => j.id)).toEqual(["truck", "glass", "fleet", "hours"]);
    for (const j of TOOL_JOBS) for (const t of j.tools) expect(TOOL_DRAWINGS[t.art], t.art).toBeTruthy();
  });

  it("has a drawing for each of the six steps", () => {
    expect(STEPS).toHaveLength(6);
    expect(STEP_DRAWINGS).toHaveLength(6);
  });

  it("shows the approved prices, read from prices.ts", () => {
    expect(KIT_TABLE.map((r) => [r.kit, r.installed])).toEqual([
      ["from $99", "from $249"],
      ["from $99", "from $149"],
      ["from $139", "from $199"],
      ["from $645", "Quoted"],
      ["from $55", "Ask me"],
    ]);
    expect(KITS[0].kit.map((r) => r[1])).toEqual(["from $99", "from $125", "from $27"]);
    expect(PRICES["door-lettering"].from).toBe(249);
    expect(PRICES["window-lettering"].from).toBe(149);
  });

  it("has no em or en dashes in page words", () => {
    const words = JSON.stringify([TOOL_JOBS, KIT_TABLE, KITS, STEPS, WHAT.map((w) => pickAnswer(w, "flat", "cbus"))]);
    expect(words).not.toMatch(/[\u2013\u2014]/);
  });
});
