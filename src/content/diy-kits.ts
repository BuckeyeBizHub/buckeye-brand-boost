// DIY decal kits, installs and wrap shopping: the words, pictures and rules
// shared by the home page, /diy-decal-kits and /vehicle-wraps. Edit the words
// here. Prices are not typed here: they come from prices.ts (the one approved
// price list), so a change there updates every page and /pricing.
//
// The photos are staged examples made for the site. North Fork Plumbing and
// East Main Bakery are made up. Never describe them as customers or real jobs.

import { PRICES, type PriceKey } from "./prices";

/** "from $99" for a price key. */
export const from = (key: PriceKey) => `from $${PRICES[key].from.toLocaleString("en-US")}`;
const usd = (key: PriceKey) => `$${PRICES[key].from.toLocaleString("en-US")}`;

export const PHOTO = (name: string) => `/photos/diy/${name}.jpg`;

// ---------------------------------------------------------------- quote links

/** Where a button came from. Sent to the quote form so David sees it. */
export type KitPage = "home" | "kits" | "wraps";
export type KitPick = "truck-door" | "shop-door" | "fleet" | "new-hours" | "install" | "photo" | "door-kit" | "kit";

/**
 * Every kit button goes to /contact. The quote form (Fillout) reads one value
 * from the web address, "source", and saves it with the request. The kit and
 * the page ride in that one value, for example diy-truck-door-kits. Nothing the
 * visitor typed goes in here.
 */
export const kitHref = (pick: KitPick, page: KitPage) => `/contact?source=diy-${pick}-${page}`;

// ---------------------------------------------------------------- truck slider (home)

export const SLIDER_FRAMES = ["s1", "s2", "s3", "s4", "s5", "s6"].map(PHOTO);
export const SLIDER_START = PHOTO("a1");
export const SLIDER_STEPS = [
  "1. Clean the door",
  "2. Tape it up and measure",
  "3. Hinge it with one strip of tape",
  "4. Peel the paper off the back",
  "5. Squeegee from the center",
  "6. Pull the clear tape away",
  "Done. That's your name on the truck.",
];
export const SLIDER_PLACEHOLDER = "North Fork Plumbing";

// ---------------------------------------------------------------- three ways (home)

export const THREE_WAYS = [
  {
    href: "/diy-decal-kits",
    img: PHOTO("s6c"),
    alt: "Pulling the clear tape off a truck door decal",
    name: "Do it yourself",
    text: "Flat doors, trailers and shop glass. Everything comes in the box.",
    price: `Kits ${from("kit-truck-doors")}`,
  },
  {
    href: "/diy-decal-kits",
    img: PHOTO("sd"),
    alt: "White store hours going on a bakery door",
    name: "Have it installed",
    text: "One truck or one shop door, around Columbus. I bring the tools.",
    price: `From ${usd("window-lettering")}`,
  },
  {
    href: "/vehicle-wraps",
    img: PHOTO("auc"),
    alt: "Five installers hold up bidding paddles in front of a blank white van",
    name: "Let me shop it",
    text: "Full wraps, partial wraps and fleets. I take your job to at least five installers and negotiate the price.",
    price: "Tell me the job",
  },
];

// ---------------------------------------------------------------- what comes in the box (home)

export type ToolJob = "truck" | "glass" | "fleet" | "hours";

const T = {
  doorDecals: ["Two door decals", "On clear tape, already spaced"],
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

// ---------------------------------------------------------------- quote comparison (home)

export const QUOTE_COLUMNS = ["Film", "Laminate", "Old graphics off", "Design", "Warranty"];
/** Short labels for phones, same order as QUOTE_COLUMNS. */
export const QUOTE_LABELS = ["Film", "Laminate", "Removal", "Design", "Warranty"];
/** An example only. These are not real quotes. */
export const QUOTES_CALLING_AROUND = [
  ["Cast", "Yes", "Extra", "Included", "Written"],
  ["Not listed", "Not listed", "Not listed", "Extra", "Verbal"],
  ["Calendered", "Yes", "Included", "Included", "Not listed"],
  ["Cast", "No", "Not listed", "Extra", "Written"],
  ["Not listed", "Yes", "Extra", "Included", "Not listed"],
];
export const QUOTE_SAME_SHEET = ["Cast", "Yes", "Included", "Included", "Written"];
export const QUOTE_BAD = /Not listed|Extra|Verbal|Calendered|^No$/;
export const QUOTE_VERDICT = {
  you: "The lowest price here might be missing half the work. You won't know until it's on your truck.",
  me: "Now all five are pricing the same job. You can compare the price, and I can negotiate it.",
};

// ---------------------------------------------------------------- printing list (home)

export const PRINT_LIST: { href: string; name: string; note: string }[] = [
  { href: "/custom-labels", name: "Custom labels", note: `1,000 ${from("roll-labels")}` },
  { href: "/decals-and-stickers", name: "Decals and stickers", note: `100 ${from("vinyl-decals")}` },
  { href: "/car-magnets", name: "Car magnets", note: `pair ${from("car-magnets")}` },
  { href: "/yard-signs-and-signage", name: "Yard signs", note: `10 ${from("yard-signs")}` },
  { href: "/business-cards-printing", name: "Business cards", note: `500 ${from("business-cards")}` },
  { href: "/services", name: "Everything else", note: "see the list" },
];

// ---------------------------------------------------------------- the three kits (kit page)

export interface KitCard {
  pick: KitPick;
  name: string;
  img: string;
  alt: string;
  blurb: string;
  kit: [string, string][];
  /** Installed rows. A third item makes the value a link. */
  installed: [string, string, string?][];
}

export const KITS: KitCard[] = [
  {
    pick: "truck-door",
    name: "Truck doors",
    img: PHOTO("truck"),
    alt: "A white truck with red lettering on the door",
    blurb: "Name, phone and logo in one color, both doors.",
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
    alt: "Five matching white vans numbered 07 to 11",
    blurb: "Both doors, USDOT and unit numbers, one color.",
    kit: [
      ["5 trucks", from("kit-fleet-5")],
      ["More trucks", "Ask me"],
    ],
    installed: [["Any size fleet", "I shop it for you", "/vehicle-wraps"]],
  },
];

export const KIT_PRICE_NOTE = "Starting prices. Design, setup and a proof are included. Shipping and sales tax are extra.";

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
  href: string;
  outline?: boolean;
}

export interface PickAnswer {
  title: string;
  text: string;
  buttons: PickButton[];
}

const contact = (pick: KitPick) => kitHref(pick, "kits");

/** The straight answer for each of the 16 combinations. */
export function pickAnswer(what: PickWhat, surf: PickSurface, loc: PickPlace): PickAnswer {
  const here = loc === "cbus";
  const curve = surf === "curve";
  if (what === "wrap") {
    return here
      ? {
          title: "That's a wrap. Let me shop it.",
          text: "I'll take it to at least five installers around Columbus and negotiate the price.",
          buttons: [{ label: "Write up my job", href: "/vehicle-wraps#job" }],
        }
      : {
          title: "That's a wrap.",
          text: "I shop wraps around Columbus only. If your name and number on the doors would do, a kit costs a lot less.",
          buttons: [{ label: "Ask about a door kit", href: contact("door-kit") }],
        };
  }
  if (what === "fleet" && (curve || here)) {
    if (curve && !here) {
      return {
        title: "Send me a photo first.",
        text: "Some curves are fine and some aren't. I'll tell you which you have.",
        buttons: [{ label: "Send a photo", href: contact("photo") }],
      };
    }
    if (curve) {
      return {
        title: "Let me shop it.",
        text: "Vinyl fights you on curves and rivets. I'll get your fleet priced by at least five installers.",
        buttons: [{ label: "Shop my fleet", href: "/vehicle-wraps" }],
      };
    }
    return {
      title: "Kits, or let me shop it.",
      text: "Your crew can do flat doors. If you'd rather keep them working, I'll get at least five installers to bid on it.",
      buttons: [
        { label: "Price a fleet kit", href: contact("fleet") },
        { label: "Shop my fleet", href: "/vehicle-wraps", outline: true },
      ],
    };
  }
  if (curve) {
    return here
      ? {
          title: "Let me install this one.",
          text: "Vinyl fights you on curves and rivets. I'll put it on for you, anywhere in the Columbus area.",
          buttons: [{ label: "Get an install price", href: contact("install") }],
        }
      : {
          title: "Send me a photo first.",
          text: "Some curves are fine and some aren't. I'll tell you which you have, or move the lettering to a flat panel.",
          buttons: [{ label: "Send a photo", href: contact("photo") }],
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
        text: `Put it on yourself from ${usd(glass ? "kit-shop-door" : "kit-truck-doors")}, or have me do it from ${usd(glass ? "window-lettering" : "door-lettering")}.`,
        buttons: [
          { label: "Get a kit price", href: contact(pick) },
          { label: "Have it installed", href: contact("install"), outline: true },
        ],
      }
    : {
        title: "Do this one yourself.",
        text: glass
          ? "Glass is the easiest place to start. Clean it well and take your time."
          : "Flat doors are made for this. Take your time and grab a second pair of hands.",
        buttons: [{ label: "Get a kit price", href: contact(pick) }],
      };
}

// ---------------------------------------------------------------- how-to steps and fit lists (kit page)

export const STEPS: { title: string; text: string; img: string; alt: string }[] = [
  { title: "Clean it", text: "Soap and water, then rubbing alcohol. Let it dry. Wax and road film are the usual reason a decal lifts.", img: PHOTO("s1"), alt: "A hand wiping down a white truck door with a blue cloth" },
  { title: "Tape it up and step back", text: "Hold the whole sheet in place with tape. Measure from the door edge, then look at it from across the lot.", img: PHOTO("s2"), alt: "A decal taped to a truck door with a hand holding a tape measure under it" },
  { title: "Make a hinge", text: "Run one strip of tape across the top. Now the sheet flips up and drops back to the same spot every time.", img: PHOTO("s3"), alt: "One strip of blue tape across the top of the decal, with two hands holding the bottom edge" },
  { title: "Peel the backing", text: "Flip it up and pull the paper off the back. The letters stay on the clear tape. Go slow at the corners.", img: PHOTO("s4"), alt: "The decal flipped up while the paper backing comes off" },
  { title: "Squeegee from the center", text: "Lower it a little at a time. Press from the middle out, with each pass overlapping the last one.", img: PHOTO("s5"), alt: "A red squeegee pressing the decal flat on the door" },
  { title: "Pull the clear tape back", text: "Fold it flat against itself and pull. If a letter lifts, lay it down, squeegee again and keep going.", img: PHOTO("s6"), alt: "A hand pulling the clear tape back off the lettering" },
];

export const GOOD_FOR_A_KIT = ["Flat doors, tailgates, trailer sides and glass", "Factory paint in good shape", "A garage or a mild, dry day"];
export const ASK_ME_FIRST = ["Rivets, ribs or deep curves", "Peeling clear coat, rust or fresh paint", "Anything you can't reach from the ground"];

// ---------------------------------------------------------------- job sheet (wraps page, #job)

export type JobVehicle = "van" | "pickup" | "box" | "trailer";
export type JobCoverage = "full" | "partial" | "letter" | "help";
export type JobWhen = "flex" | "month" | "date";

export const JOB_QUESTIONS = {
  v: {
    legend: "What are we wrapping?",
    options: [
      ["van", "Van"],
      ["pickup", "Pickup"],
      ["box", "Box truck"],
      ["trailer", "Trailer"],
    ],
  },
  c: {
    legend: "How much coverage?",
    options: [
      ["full", "Full wrap"],
      ["partial", "Partial wrap"],
      ["letter", "Lettering only"],
      ["help", "Not sure"],
    ],
  },
  o: {
    legend: "Old graphics to take off?",
    options: [
      ["no", "No"],
      ["yes", "Yes"],
    ],
  },
  w: {
    legend: "When do you need it?",
    options: [
      ["flex", "I'm flexible"],
      ["month", "This month"],
      ["date", "By a set date"],
    ],
  },
} as const;

export interface Job {
  v: JobVehicle;
  n: number;
  c: JobCoverage;
  o: "no" | "yes";
  w: JobWhen;
}

const VEHICLE_WORDS: Record<JobVehicle, [string, string]> = {
  van: ["cargo van", "cargo vans"],
  pickup: ["pickup", "pickups"],
  box: ["box truck", "box trucks"],
  trailer: ["trailer", "trailers"],
};
const COVERAGE_WORDS: Record<JobCoverage, [string, string]> = {
  full: ["full wrap", "full wraps"],
  partial: ["partial wrap", "partial wraps"],
  letter: ["lettering", "lettering"],
  help: ["coverage to be decided", "coverage to be decided"],
};
const WHEN_WORDS: Record<JobWhen, string> = { flex: "Flexible", month: "This month", date: "By a set date" };

export const JOB_MIN = 1;
export const JOB_MAX = 99;

export const jobPicture = (j: Job) => ({
  src: PHOTO(`${j.v}-${j.c}`),
  alt: `${VEHICLE_WORDS[j.v][0]}, ${COVERAGE_WORDS[j.c][0]}`,
});

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The job sheet rows shown to the visitor (and sent with "Shop this job for me"). */
export function jobLines(j: Job): [string, string][] {
  const many = j.n > 1 ? 1 : 0;
  return [
    ["Vehicles", `${j.n} ${VEHICLE_WORDS[j.v][many]}`],
    ["Coverage", j.c === "help" ? "I help you decide" : cap(COVERAGE_WORDS[j.c][many])],
    ["Old graphics", j.o === "yes" ? "Remove first, priced in" : "None"],
    ["Film", j.c === "letter" ? "Cast vinyl, brand and number listed" : "Cast, with laminate, brand and number listed"],
    ["Needed", WHEN_WORDS[j.w]],
    ["Every bidder answers", "Price, days off the road, written warranty"],
  ];
}

/**
 * "Shop this job for me" goes to /contact with the answers in "source", the
 * one value the quote form reads from the web address. Example:
 * wrap-job: 2 pickups, full wraps, old graphics: remove, needed: this month
 */
export function jobHref(j: Job) {
  const veh = jobLines(j)[0][1];
  const cov = COVERAGE_WORDS[j.c][j.n > 1 ? 1 : 0];
  const text = `wrap-job: ${veh}, ${cov}, old graphics: ${j.o === "yes" ? "remove" : "none"}, needed: ${WHEN_WORDS[j.w].toLowerCase()}`;
  return `/contact?source=${encodeURIComponent(text)}`;
}

const KIT_WORDS: Record<KitPick, string> = {
  "truck-door": "Truck door kit",
  "shop-door": "Shop door kit",
  fleet: "Fleet kit",
  "new-hours": "New hours decal",
  install: "Installed decals, Columbus area",
  photo: "Send a photo first",
  "door-kit": "Door kit instead of a wrap",
  kit: "DIY decal kit",
};
const JOB_SOURCE =
  /^wrap-job: (\d{1,2} (?:cargo vans?|pickups?|box trucks?|trailers?), (?:full wraps?|partial wraps?|lettering|coverage to be decided), old graphics: (?:none|remove), needed: (?:flexible|this month|by a set date))$/;

/**
 * Turns "source" back into words for the note above the quote form. Only the
 * values this file makes are shown; anything else in the web address is ignored.
 */
export function describeSource(source: string | null): string | null {
  if (!source) return null;
  const job = source.match(JOB_SOURCE);
  if (job) return `Wrap job: ${job[1]}`;
  const kit = source.match(/^diy-([a-z-]+)-(?:home|kits|wraps)$/);
  return kit && kit[1] in KIT_WORDS ? KIT_WORDS[kit[1] as KitPick] : null;
}

export const NEXT_STEPS: [string, string][] = [
  ["You send photos", "Every side of the vehicle, plus your logo if you have one. I'll ask about paint, leases and how long you plan to keep it."],
  ["I review it and get in touch", "I make sure I fully understand the job first: fleet, full wrap or partial wrap. Then I finish the job sheet, and every installer gets the same one."],
  ["At least five installers bid", "I go to work around metro Columbus. Each installer answers the same questions, in writing."],
  ["I negotiate", "I go back to the best ones on price, dates and warranty."],
  ["You pick", "You see the bids side by side, with my pick and why. If none of them are right, you don't have to use one."],
];

export const BID_CHECKS = [
  'The film by brand and number, not just "vinyl"',
  "Laminate over the print",
  "Who removes the old graphics, and what it costs",
  "Days your truck is off the road",
  "The warranty, in writing",
];

/**
 * Wrap jobs don't get the 24-hour price promise. This is what happens instead
 * (David, Dec 28, 2026). Used on /contact and in the thank-you note.
 */
export const WRAP_REPLY =
  "I'll review your wrap job and get in touch to make sure I fully understand it: fleet, full wrap or partial wrap. Then I go to work finding you the best deal I can around metro Columbus.";

/** True when the note above the quote form is about a wrap job. */
export const isWrapJob = (source: string | null) => describeSource(source)?.startsWith("Wrap job") ?? false;

/**
 * David's answer, picked Dec 28, 2026. If this is ever set back to null, the
 * wraps page shows the placeholder in yellow and scripts/check-site-copy.mjs
 * lists it as waiting on David.
 */
export const HOW_I_GET_PAID: string | null =
  "The installer you pick pays me. You don't get a separate bill from me.";
export const ANSWER_PLACEHOLDER = "[YOUR ANSWER GOES HERE]";
