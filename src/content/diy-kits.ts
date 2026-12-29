// DIY decal kits, installs and the short wraps page: the words, pictures and
// rules shared by the home page, /diy-decal-kits, /fleet-decals and /vehicle-wraps. Edit the words
// here. Prices are not typed here: they come from prices.ts (the one approved
// price list), so a change there updates every page and /pricing.
//
// The photos are staged examples made for the site. North Fork Plumbing and
// East Main Bakery are made up. Never describe them as customers or real jobs.

import { PRICES, type PriceKey } from "./prices";
import { describePage, VEHICLES, vehicleFrom, quoteHref, type QuoteProduct } from "./quote";

/** "from $99" for a price key. */
export const from = (key: PriceKey) => `from $${PRICES[key].from.toLocaleString("en-US")}`;
const usd = (key: PriceKey) => `$${PRICES[key].from.toLocaleString("en-US")}`;

export const PHOTO = (name: string) => `/photos/diy/${name}.jpg`;

// ---------------------------------------------------------------- quote links

/** Where a button came from. Sent to the quote form so David sees it. */
export type KitPage = "home" | "kits" | "wraps" | "fleet";
export type KitPick = "truck-door" | "door-basic" | "shop-door" | "fleet" | "new-hours" | "install" | "photo" | "door-kit" | "kit";

/**
 * Every kit button goes to /contact with the product picked. The kit and the
 * page ride in "source", for example diy-truck-door-kits. Nothing the visitor
 * typed goes in here.
 */
export const kitHref = (pick: KitPick, page: KitPage, product: QuoteProduct = PICK_PRODUCT[pick]) =>
  quoteHref(product, `diy-${pick}-${page}`);
const PICK_PRODUCT: Record<KitPick, QuoteProduct> = {
  "truck-door": "truck",
  "door-basic": "truck",
  "shop-door": "door",
  "new-hours": "door",
  fleet: "truck",
  install: "truck",
  photo: "truck",
  "door-kit": "truck",
  kit: "truck",
};

// ---------------------------------------------------------------- truck slider (kit page)

export const SLIDER_FRAMES = ["s1", "s2", "s3", "s4", "s5", "s6"].map(PHOTO);
export const SLIDER_START = PHOTO("a1");
export const SLIDER_STEPS = [
  "1. Clean the door",
  "2. Tape it up and measure",
  "3. Hinge it with one strip of tape",
  "4. Peel the paper off the back",
  "5. Squeegee from the center",
  "6. Peel off the transfer tape",
  "Done. That's your name on the truck.",
];

// ---------------------------------------------------------------- what comes in the box (kit page)

export type ToolJob = "truck" | "glass" | "fleet" | "hours";

const T = {
  doorDecals: ["Two door decals", "On transfer tape, already spaced"],
  placement: ["Placement sheet", "Your photo, with measurements"],
  squeegee: ["Felt-edge squeegee", "Presses flat, won't scratch"],
  tape: ["Masking tape", "Holds it while you line it up"],
  wipes: ["Alcohol wipes", "Last clean before it goes on"],
  practice: ["Practice decal", "Try it before the real one"],
  cards: ["Step cards", "Six steps, one picture each"],
  logo: ["Logo decal", "Cut to its shape, no box"],
  hours: ["Hours decal", "One sheet, letters lined up"],
  scraper: ["Plastic scraper", "Takes old letters off glass"],
  bags: ["One bag per truck", "Marked with its unit number"],
  twoSqueegees: ["Two squeegees", "So two people can work"],
} satisfies Record<string, [string, string]>;

export const TOOL_JOBS: { id: ToolJob; label: string; img: string; alt: string; tools: [string, string][]; bring: string }[] = [
  {
    id: "truck",
    label: "Truck doors",
    img: PHOTO("t1"),
    alt: "Everything in a truck door kit laid out on a green cutting mat",
    tools: [T.doorDecals, T.placement, T.squeegee, T.tape, T.wipes, T.practice, T.cards],
    bring: "Soap, water, a clean towel and a tape measure. A second pair of hands helps.",
  },
  {
    id: "glass",
    label: "Shop door",
    img: PHOTO("t2"),
    alt: "Everything in a shop door kit laid out on a green cutting mat",
    tools: [T.logo, T.hours, T.placement, T.scraper, T.squeegee, T.tape, T.wipes, T.practice, T.cards],
    bring: "Soap, water, a clean towel and a tape measure. A step stool for a tall door.",
  },
  {
    id: "fleet",
    label: "Fleet",
    img: PHOTO("t3"),
    alt: "A fleet kit with one numbered bag for each truck",
    tools: [T.bags, T.placement, T.twoSqueegees, T.tape, T.wipes, T.practice, T.cards],
    bring: "Soap, water, towels and a dry place to park. Do one truck first, then the rest.",
  },
  {
    id: "hours",
    label: "New hours only",
    img: PHOTO("t4"),
    alt: "A store hours decal and step cards",
    tools: [T.hours, T.cards],
    bring: "The tools from your first kit. A hair dryer helps the old hours come off.",
  },
];

// ---------------------------------------------------------------- Basic or Deluxe doors (kit page)

export interface DoorLevel {
  pick: KitPick;
  name: string;
  img: string;
  alt: string;
  blurb: string;
  rows: [string, string][];
  points: string[];
  button: string;
}

/** Two ways to do a truck door yourself (David, Dec 29, 2026). */
export const DOOR_LEVELS: DoorLevel[] = [
  {
    pick: "door-basic",
    name: "Basic",
    img: PHOTO("door-basic"),
    alt: "A navy North Fork Plumbing decal with a phone number, printed as one piece, on a white truck door",
    blurb: "Your logo and phone number, printed on one piece of vinyl.",
    rows: [["24 x 12 in, each door", from("door-basic")]],
    points: [
      "Full color, so every color in your logo is fine",
      "One shape with a background color, so nothing to line up",
      "Peel it and press it on. There's no transfer tape",
      "No tools in the box. You'll need a squeegee, tape and rubbing alcohol",
    ],
    button: "Price Basic",
  },
  {
    pick: "truck-door",
    name: "Deluxe",
    img: PHOTO("truck"),
    alt: "Separate red letters reading North Fork Plumbing and a phone number on a white truck door",
    blurb: "Separate cut letters, so the paint shows between them.",
    rows: [
      ["20 x 10 in, each door", from("kit-truck-doors")],
      ["24 x 14 in, each door", from("kit-truck-doors-large")],
    ],
    points: [
      "One color of cut vinyl, logo included",
      "Letters already spaced on transfer tape",
      "Squeegee, tape, wipes, a practice decal and step cards",
      "Your free recut, if you mess one up putting it on",
    ],
    button: "Price Deluxe",
  },
];

// ---------------------------------------------------------------- the three kits (kit page)

export interface KitCard {
  pick: KitPick;
  name: string;
  img: string;
  alt: string;
  blurb: string;
  /** The plain printed version, no tools. */
  basic?: [string, string][];
  kit: [string, string][];
  installed: [string, string][];
}

export const KITS: KitCard[] = [
  {
    pick: "truck-door",
    name: "Truck doors",
    img: PHOTO("truck"),
    alt: "A white truck with the North Fork Plumbing logo on the door",
    blurb: "Name, phone and logo, both doors.",
    basic: [["24 x 12 in, each door", from("door-basic")]],
    kit: [
      ["20 x 10 in, each door", from("kit-truck-doors")],
      ["24 x 14 in, each door", from("kit-truck-doors-large")],
      ["Add USDOT, both sides", from("kit-usdot")],
    ],
    installed: [["Both doors", from("door-lettering")]],
  },
  {
    pick: "shop-door",
    name: "Shop door",
    img: PHOTO("sd"),
    alt: "White store hours going on a bakery door",
    blurb: "Logo, phone and hours for one door.",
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
    name: "Fleet",
    img: PHOTO("fleet"),
    alt: "Five matching white vans numbered 07 to 11, each with the North Fork Plumbing logo",
    blurb: "Both doors, USDOT and a unit number on every truck, one color. That's $129 a truck.",
    kit: [
      ["5 trucks", from("kit-fleet-5")],
      ["More trucks", "Ask us"],
    ],
    installed: [["Any size fleet", "Ask us"]],
  },
];

export const KIT_PRICE_NOTE =
  "Starting prices. Layout, setup and a proof are included. Mess one up putting it on? We cut that one decal again free, once per kit. Basic decals don't come with the recut or the tools. Shipping and sales tax are extra.";

// ---------------------------------------------------------------- picker (kit page, #pick)

export type PickWhat = "door" | "glass" | "fleet";
export type PickSurface = "flat" | "curve";
export type PickPlace = "cbus" | "away";

export const PICK_QUESTIONS = {
  what: {
    legend: "What are you putting your name on?",
    options: [
      ["door", "Truck or van doors"],
      ["glass", "Shop door or window"],
      ["fleet", "Several vehicles"],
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
  href: string;
  outline?: boolean;
}

export interface PickAnswer {
  title: string;
  text: string;
  buttons: PickButton[];
}

const SEND_PHOTO = "Some curves are fine and some aren't. We'll tell you which you have, or move the lettering to a flat panel.";

/** The straight answer for each of the 12 combinations. */
export function pickAnswer(what: PickWhat, surf: PickSurface, loc: PickPlace): PickAnswer {
  const here = loc === "cbus";
  const contact = (pick: KitPick) => kitHref(pick, "kits", what === "glass" ? "door" : "truck");
  if (surf === "curve" && (what === "fleet" || !here)) {
    return { title: "Send us a photo first.", text: SEND_PHOTO, buttons: [{ label: "Send a photo", href: contact("photo") }] };
  }
  if (surf === "curve") {
    return {
      title: "Let us install this one.",
      text: "Vinyl fights you on curves and rivets. We'll put it on for you, anywhere in the Columbus area.",
      buttons: [{ label: "Get an install price", href: contact("install") }],
    };
  }
  if (what === "fleet") {
    return {
      title: "Order the fleet kit.",
      text: "Every truck gets the same layout and its own unit number. Start with one truck, then do the rest.",
      buttons: [{ label: "Price a fleet kit", href: contact("fleet") }],
    };
  }
  const glass = what === "glass";
  const pick: KitPick = glass ? "shop-door" : "truck-door";
  return here
    ? {
        title: "Either one works.",
        text: glass
          ? `Put it on yourself from ${usd("kit-shop-door")}, or have us do it from ${usd("window-lettering")}.`
          : `Put it on yourself, ${usd("door-basic")} for Basic or ${usd("kit-truck-doors")} for Deluxe, or have us do it from ${usd("door-lettering")}.`,
        buttons: [
          { label: "Get a price", href: contact(pick) },
          { label: "Have it installed", href: contact("install"), outline: true },
        ],
      }
    : {
        title: "Do this one yourself.",
        text: glass
          ? "Glass is the easiest place to start. Clean it well and take your time."
          : "Flat doors are made for this. Take your time and grab a second pair of hands.",
        buttons: [{ label: "Get a price", href: contact(pick) }],
      };
}

// ---------------------------------------------------------------- how-to steps and fit lists (kit page)

export const STEPS: { title: string; text: string; img: string; alt: string }[] = [
  { title: "Clean it", text: "Soap and water, then rubbing alcohol. Let it dry. Wax and road film are the usual reason a decal lifts.", img: PHOTO("s1"), alt: "A hand wiping down a white truck door with a blue cloth" },
  { title: "Tape it up and step back", text: "Hold the whole sheet in place with tape. Measure from the door edge, then look at it from across the lot.", img: PHOTO("s2"), alt: "A decal taped to a truck door with a hand holding a tape measure under it" },
  { title: "Make a hinge", text: "Run one strip of tape across the top. Now the sheet flips up and drops back to the same spot every time.", img: PHOTO("s3"), alt: "One strip of blue tape across the top of the decal, with two hands holding the bottom edge" },
  { title: "Peel the backing", text: "Flip it up and pull the paper off the back. The letters stay on the transfer tape. Go slow at the corners.", img: PHOTO("s4"), alt: "The decal flipped up while the paper backing comes off" },
  { title: "Squeegee from the center", text: "Lower it a little at a time. Press from the middle out, with each pass overlapping the last one.", img: PHOTO("s5"), alt: "A red squeegee pressing the decal flat on the door" },
  { title: "Peel off the transfer tape", text: "Fold it flat against itself and pull. If a letter lifts, lay it down, squeegee again and keep going. Some printed decals don't have it, so you'd stop at step 5.", img: PHOTO("s6"), alt: "A hand pulling the transfer tape back off the lettering" },
];

export const GOOD_FOR_A_KIT = ["Flat doors, tailgates, trailer sides and glass", "Factory paint in good shape", "A garage or a mild, dry day"];
export const ASK_ME_FIRST = ["Rivets, ribs or deep curves", "Peeling clear coat, rust or fresh paint", "Anything you can't reach from the ground"];

// ---------------------------------------------------------------- questions and next pages (kit page)

export const KIT_FAQS: { q: string; a: string }[] = [
  { q: "How long does an order take?", a: "Your price comes back within 24 hours, with a date on it. Got a deadline? Tell us first." },
  { q: "How much is shipping?", a: "We ship anywhere in the US. The cost depends on the size and where it's going, and you see it on your price before you order." },
  { q: "What colors are there?", a: "Tell us the color or send your logo. You'll see it on your own door in the proof before anything is cut." },
  { q: "Who checks the spelling and the numbers?", a: "You do, on the proof. Read the name, phone and USDOT number out loud before you say yes. We cut what you approve." },
  { q: "How long do the decals last?", a: "It depends on the vinyl, the color, the sun and how the truck gets washed. Wash by hand, keep the pressure washer off the edges, and they'll last longer." },
  { q: "Can the decals come off later?", a: "Yes. On factory paint, vinyl usually comes off with heat and a little patience. Repainted panels are less predictable, so ask us first." },
  { q: "Will a kit work on a trailer, a boat or a golf cart?", a: "Usually, if the spot is flat, smooth and clean. We have a page for each one: [trailer decals](/trailer-decals), [boat lettering and numbers](/boat-lettering) and [golf cart decals](/golf-cart-decals). Send a photo and we'll tell you." },
];

export const KIT_NEXT: { href: string; name: string; text: string; price: string }[] = [
  { href: "/vehicle-lettering", name: "Truck and van lettering", text: "USDOT numbers, trailers, back glass, or have it installed.", price: from("door-basic") },
  { href: "/fleet-decals", name: "Fleet decal sets", text: "Same layout on every truck, one numbered bag each.", price: `5 trucks ${from("kit-fleet-5")}` },
  { href: "/car-magnets", name: "Car magnets", text: "For a personal or leased car. Steel doors only.", price: `pair ${from("car-magnets")}` },
  { href: "/window-graphics", name: "Door and window lettering", text: "Name, phone, hours and frosted vinyl.", price: from("kit-shop-door") },
];

// ---------------------------------------------------------------- the note above the quote form

const KIT_WORDS: Record<KitPick, string> = {
  "truck-door": "Truck door kit",
  "door-basic": "Basic door decals",
  "shop-door": "Shop door kit",
  fleet: "Fleet kit",
  "new-hours": "New hours decal",
  install: "Installed decals, Columbus area",
  photo: "Send a photo first",
  "door-kit": "Door kit instead of a wrap",
  kit: "Decal kit",
};

/**
 * Turns "source" back into words for the note above the quote form. Only the
 * values this file makes are shown; anything else in the web address is ignored.
 */
export function describeSource(source: string | null): string | null {
  if (!source) return null;
  const vehicle = vehicleFrom(source);
  if (vehicle) return `${VEHICLES[vehicle].name} decals`;
  const page = describePage(source);
  if (page) return page;
  const kit = source.match(/^diy-([a-z-]+)-(?:home|kits|wraps|fleet)$/);
  return kit && kit[1] in KIT_WORDS ? KIT_WORDS[kit[1] as KitPick] : null;
}

// ---------------------------------------------------------------- wraps: price only

/** Shown under the quote form when "Full wrap, price only" is picked. No 24-hour promise on wraps. */
export const WRAP_REPLY =
  "We'll look at your photos and send back a price. A wrap shop does the work, and you set the dates with them.";

export const KIT_DOES_IT = [
  "You want your name, number and logo on the doors",
  "You have several trucks and want them to match",
  "You can't have a truck off the road",
];
export const WRAP_MAKES_SENSE = [
  "You want color or a picture over the whole vehicle",
  "The paint is sound and you plan to keep it for years",
  "The truck can sit at a wrap shop while they work",
];

/** Straight answers about wraps, shown on /vehicle-wraps. /faq shows the first one. */
export const WRAP_ANSWERS: { q: string; a: string }[] = [
  {
    q: "Do you wrap vehicles yourself?",
    a: "No. A wrap shop does that work, and you set the dates with them. We give you the price.",
  },
  {
    q: "What do you need to price it?",
    a: "Photos of every side, the year and model, and what you want on it. Tell us if there are old graphics to take off.",
  },
  {
    q: "Is it OK to start with the doors?",
    a: `Yes, and most people should. Basic door decals start at ${usd("door-basic")} a pair, and a Deluxe kit with the tools starts at ${usd("kit-truck-doors")}.`,
  },
];
