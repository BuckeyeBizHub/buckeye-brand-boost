// DIY decal kits: the tool lists, the kits and the picker answers, shared by
// the home page and /diy-decal-kits. Edit the words here. Prices are not typed
// here: they come from prices.ts (the one approved price list), so a change
// there updates both pages and /pricing.

import { PRICES, type PriceKey } from "./prices";

/** "from $99" for a price key. */
export const from = (key: PriceKey) => `from $${PRICES[key].from.toLocaleString("en-US")}`;

// ---------------------------------------------------------------- quote links

/** Where a kit button came from. Sent to the quote form so David sees it. */
export type KitPage = "home" | "kits";
export type KitPick = "truck-door" | "shop-door" | "fleet" | "new-hours" | "install" | "photo" | "wrap" | "kit";

/**
 * Every kit button goes to /contact. The quote form (Fillout) reads one value
 * from the web address, "source", and saves it with the request. Both the kit
 * and the page ride in that one value, for example diy-truck-door-home.
 * Nothing the visitor typed goes in here.
 */
export const kitHref = (pick: KitPick, page: KitPage) => `/contact?source=diy-${pick}-${page}`;

// ---------------------------------------------------------------- tools by job

export type ToolJob = "truck" | "glass" | "fleet" | "hours";

export interface Tool {
  /** Picture key in diy-art.ts. */
  art: string;
  name: string;
  note: string;
}

const T = {
  doorDecals: { art: "two-door-decals", name: "Two door decals", note: "On clear tape, spaced and ready" },
  placement: { art: "placement-sheet", name: "Placement sheet", note: "Your photo with the measurements" },
  placementGlass: { art: "placement-sheet-glass", name: "Placement sheet", note: "Your photo with the measurements" },
  squeegee: { art: "felt-edge-squeegee", name: "Felt-edge squeegee", note: "Presses it flat, won't scratch" },
  tape: { art: "masking-tape", name: "Masking tape", note: "Holds it while you line it up" },
  wipes: { art: "alcohol-wipes", name: "Alcohol wipes", note: "Last clean before it goes on" },
  practice: { art: "practice-decal", name: "Practice decal", note: "Try it once before the real one" },
  cards: { art: "step-cards", name: "Step cards", note: "Six steps with a picture for each" },
  logo: { art: "logo-decal", name: "Logo decal", note: "Cut to its own shape, no box" },
  hours: { art: "hours-decal", name: "Hours decal", note: "One sheet, letters already lined up" },
  scraper: { art: "plastic-scraper", name: "Plastic scraper", note: "Takes the old letters off the glass" },
  bags: { art: "one-bag-per-truck", name: "One bag per truck", note: "Marked with its unit number" },
  twoSqueegees: { art: "two-squeegees", name: "Two squeegees", note: "So two people can work" },
} satisfies Record<string, Tool>;

export const TOOL_JOBS: { id: ToolJob; label: string; tools: Tool[]; bring: string }[] = [
  {
    id: "truck",
    label: "Truck doors",
    tools: [T.doorDecals, T.placement, T.squeegee, T.tape, T.wipes, T.practice, T.cards],
    bring: "Soap, water and a clean towel. A tape measure. A second pair of hands if you can get one.",
  },
  {
    id: "glass",
    label: "Shop door",
    tools: [T.logo, T.hours, T.placementGlass, T.scraper, T.squeegee, T.tape, T.wipes, T.practice, T.cards],
    bring: "Soap, water and a clean towel. A tape measure. A step stool for a tall door.",
  },
  {
    id: "fleet",
    label: "Fleet",
    tools: [T.bags, T.placement, T.twoSqueegees, T.tape, T.wipes, T.practice, T.cards],
    bring: "A clean, dry place to park. Soap, water and towels. Do one truck first, then the rest.",
  },
  {
    id: "hours",
    label: "New hours only",
    tools: [T.hours, T.cards],
    bring: "The tools from your first kit. A hair dryer helps the old hours come off.",
  },
];

// ---------------------------------------------------------------- price table (home)

export const KIT_TABLE: { job: string; what: string; kit: string; installed: string }[] = [
  { job: "Truck doors", what: "Both doors, one color", kit: from("kit-truck-doors"), installed: from("door-lettering") },
  { job: "Shop door", what: "Logo, phone and hours, one color", kit: from("kit-shop-door"), installed: from("window-lettering") },
  {
    job: "Shop door, full color",
    what: "Full-color logo, white hours",
    kit: from("kit-shop-door-color"),
    installed: from("shop-door-color-installed"),
  },
  { job: "Fleet of 5", what: "Both doors, USDOT and unit numbers", kit: from("kit-fleet-5"), installed: "Quoted" },
  { job: "New hours only", what: "When your schedule changes, no tools", kit: from("kit-new-hours"), installed: "Ask me" },
];

export const KIT_PRICE_NOTE = "Starting prices. Design, setup and a proof are included. Shipping and sales tax are extra.";

// ---------------------------------------------------------------- the three kits (kit page)

export interface KitCard {
  pick: KitPick;
  name: string;
  blurb: string;
  kit: [string, string][];
  installed: [string, string][];
}

export const KITS: KitCard[] = [
  {
    pick: "truck-door",
    name: "Truck door kit",
    blurb: "Name, phone and logo in one color, for both doors. Add your USDOT number so it all goes on in one afternoon.",
    kit: [
      ["20 x 10 in, each door", from("kit-truck-doors")],
      ["24 x 14 in, each door", from("kit-truck-doors-large")],
      ["Add USDOT, both sides", from("kit-usdot")],
    ],
    installed: [["Both doors", from("door-lettering")]],
  },
  {
    pick: "shop-door",
    name: "Shop door kit",
    blurb: "Logo, phone and hours for one door. When your hours change, you order the hours, not the whole door.",
    kit: [
      ["One color", from("kit-shop-door")],
      ["Full-color logo, white hours", from("kit-shop-door-color")],
      ["New hours only, no tools", from("kit-new-hours")],
    ],
    installed: [
      ["One color", from("window-lettering")],
      ["Full-color logo", from("shop-door-color-installed")],
    ],
  },
  {
    pick: "fleet",
    name: "Fleet kit",
    blurb: "One layout for every truck, with USDOT and its own unit numbers. I keep the file, so truck nine matches truck one.",
    kit: [
      ["5 trucks, one color", from("kit-fleet-5")],
      ["More trucks", "Ask me"],
    ],
    installed: [["Any size fleet", "Quoted per truck"]],
  },
];

// ---------------------------------------------------------------- picker (kit page, #pick)

export type PickWhat = "door" | "glass" | "fleet" | "wrap";
export type PickSurface = "flat" | "curve";
export type PickPlace = "cbus" | "away";

export const PICK_QUESTIONS = {
  what: {
    legend: "What are you putting your name on?",
    options: [
      ["door", "Truck or van doors"],
      ["glass", "Shop door or window"],
      ["fleet", "Several vehicles"],
      ["wrap", "The whole vehicle"],
    ],
  },
  surf: {
    legend: "What's the surface like?",
    options: [
      ["flat", "Flat and smooth"],
      ["curve", "Curves, rivets or ribs"],
    ],
  },
  loc: {
    legend: "Where are you?",
    options: [
      ["cbus", "Columbus area"],
      ["away", "Somewhere else"],
    ],
  },
} as const;

export interface PickButton {
  label: string;
  pick: KitPick;
  outline?: boolean;
}

export interface PickAnswer {
  title: string;
  text: string;
  buttons: PickButton[];
}

/** The straight answer for each of the 16 combinations. */
export function pickAnswer(what: PickWhat, surf: PickSurface, loc: PickPlace): PickAnswer {
  const here = loc === "cbus";
  if (what === "wrap") {
    return here
      ? {
          title: "That's a wrap. I don't do those.",
          text: "A wrap needs a shop, a printer and a trained installer. I'll point you to local shops that do it every day.",
          buttons: [{ label: "Ask who I'd call", pick: "wrap" }],
        }
      : {
          title: "That's a wrap. I don't do those.",
          text: "A wrap needs a shop and a trained installer near you. If you'd settle for your name and number on the doors, a kit gets you there for a lot less.",
          buttons: [{ label: "Ask about a door kit", pick: "truck-door" }],
        };
  }
  if (surf === "curve") {
    return here
      ? {
          title: "Let me install this one.",
          text: "Vinyl fights you on curves and rivets. I'll put it on for you, anywhere in the Columbus area.",
          buttons: [{ label: "Get an install price", pick: "install" }],
        }
      : {
          title: "Send me a photo first.",
          text: "Some curves are fine and some aren't. I'll tell you which you have, or move the lettering to a flat panel.",
          buttons: [{ label: "Send a photo", pick: "photo" }],
        };
  }
  if (what === "fleet") {
    return {
      title: here ? "Kits, installed, or some of each." : "Order the fleet kit.",
      text: here
        ? "Your crew can do flat doors. If you'd rather keep them working, I'll come to your lot."
        : "Every truck gets the same layout and its own unit number. Start with one truck, then do the rest.",
      buttons: [{ label: "Price my fleet", pick: "fleet" }],
    };
  }
  const glass = what === "glass";
  const pick: KitPick = glass ? "shop-door" : "truck-door";
  const kitFrom = PRICES[glass ? "kit-shop-door" : "kit-truck-doors"].from;
  const installFrom = PRICES[glass ? "window-lettering" : "door-lettering"].from;
  return here
    ? {
        title: "Either one works.",
        text: `Put it on yourself from $${kitFrom}, or have me do it from $${installFrom}.`,
        buttons: [
          { label: "Get a kit price", pick },
          { label: "Have it installed", pick: "install", outline: true },
        ],
      }
    : {
        title: "This is a good one to do yourself.",
        text: glass
          ? "Glass is the easiest place to start. Clean it well and take your time."
          : "Flat doors are made for this. Take your time and grab a second pair of hands.",
        buttons: [{ label: "Get a kit price", pick }],
      };
}

// ---------------------------------------------------------------- how-to steps and fit lists (kit page)

export const STEPS: [string, string][] = [
  ["Clean it", "Soap and water, then rubbing alcohol. Let it dry. Wax and road film are the usual reason a decal lifts."],
  ["Tape it up and step back", "Hold the whole sheet in place with tape. Measure from the door edge, then look at it from across the lot."],
  ["Make a hinge", "Run one strip of tape across the top. Now the sheet flips up and drops back to the same spot every time."],
  ["Peel the backing", "Flip it up and pull the paper off the back. The letters stay on the clear tape. Go slow at the corners."],
  ["Squeegee from the center", "Lower it a little at a time. Press from the middle out, with each pass overlapping the last one."],
  ["Pull the clear tape back", "Fold it flat against itself and pull. If a letter lifts, lay it down, squeegee again and keep going."],
];

export const GOOD_FOR_A_KIT = [
  "Flat doors, tailgates, trailer sides and glass",
  "Factory paint in good shape",
  "A garage or a mild, dry day",
  "Two people for anything wider than your arms",
];

export const CALL_ME_FIRST = [
  "Deep curves, rivets or ribbed panels",
  "Peeling clear coat, rust or a recent repaint",
  "A leased truck, so we can check the terms",
];

/** Home page: jobs that aren't a kit. */
export const NOT_A_KIT = [
  "Rivets, ribs or deep curves",
  "Peeling clear coat, rust or fresh paint",
  "Lettering you can't reach from the ground",
  "The whole vehicle. That's a wrap, and I'll point you to a shop that does them.",
];
