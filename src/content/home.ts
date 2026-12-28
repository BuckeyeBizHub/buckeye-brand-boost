// Home page: the eight things people put their name on. Every word for all
// eight is in the page's HTML; the script only shows one at a time.
//
// The photos are staged. North Fork Plumbing and East Main Bakery are made up.
// Never describe them as customers or real jobs. Prices come from prices.ts.

import { from, PHOTO } from "./diy-kits";
import { PRICES, type PriceKey } from "./prices";
import type { QuoteProduct } from "./quote";

const DIY = (name: string) => `/photos/diy/${name}.webp`;
const each = (key: PriceKey) => `from $${PRICES[key].from} each`;
const pair = (key: PriceKey) => `pair ${from(key)}`;

export const HERO_LINES = ["Your name on it,", "done right or", "I redo it free."];

// ---------------------------------------------------------------- where the typed name goes

/** cx, cy: middle of the blank spot. w: widest it can be. z: biggest letters. r: tilt. */
export interface NameSpot {
  cx: number;
  cy: number;
  w: number;
  z: number;
  one?: boolean;
  color: string;
  subColor?: string;
  /** Ink soaks into the picture (dark letters on a light surface). */
  ink?: boolean;
  sub: string;
  subSize: number;
  bakery?: boolean;
  r?: number;
}

const RED = "#b8102b";
const INK = "#14171a";
const PHONE = "614-555-0134";

export const NAME_SPOTS = {
  truck: { cx: 701, cy: 440, w: 405, z: 52, one: true, color: RED, ink: true, sub: PHONE, subSize: 44 },
  door: { cx: 850, cy: 275, w: 380, z: 66, color: "#fff", sub: "Mon-Fri 8-5", subSize: 38 },
  banner: { cx: 850, cy: 372, w: 800, z: 120, one: true, color: RED, subColor: INK, ink: true, sub: PHONE, subSize: 92 },
  label: { cx: 850, cy: 422, w: 330, z: 62, color: INK, subColor: RED, ink: true, sub: "Medium salsa", subSize: 32, bakery: true },
  "yard-sign": { cx: 850, cy: 312, w: 480, z: 92, color: RED, subColor: INK, ink: true, sub: PHONE, subSize: 56 },
  shirt: { cx: 850, cy: 290, w: 300, z: 58, color: "#f3f1ec", sub: PHONE, subSize: 28 },
  print: { cx: 850, cy: 365, w: 500, z: 72, color: INK, subColor: RED, ink: true, sub: PHONE, subSize: 36 },
  // The close-up pictures in the details.
  jarHand: { cx: 528, cy: 352, w: 205, z: 42, color: INK, subColor: RED, ink: true, sub: "Medium salsa", subSize: 20, bakery: true, r: -13 },
  yardHand: { cx: 603, cy: 212, w: 420, z: 80, color: RED, subColor: INK, ink: true, sub: PHONE, subSize: 48 },
  form: { cx: 512, cy: 246, w: 330, z: 42, one: true, color: RED, subColor: INK, ink: true, sub: PHONE, subSize: 28, r: -11.8 },
} satisfies Record<string, NameSpot>;
export type NameSpotId = keyof typeof NAME_SPOTS;

export const PLACEHOLDER_NAME = "North Fork Plumbing";
export const PLACEHOLDER_BAKERY = "East Main Bakery";
export const NAME_MAX = 26;

// ---------------------------------------------------------------- the eight choices

/** A link that jumps to the quote form on the same page, with this choice picked. */
export const ASK = "#quote";

export interface OtherWay {
  href: string;
  name: string;
  text: string;
  price: string;
}

export interface Choice {
  id: Exclude<QuoteProduct, "other">;
  tile: string;
  img: string;
  /** Width of the picture that shows. The truck is cropped on the right. */
  viewWidth?: number;
  title: string;
  steps: string[];
  note?: string;
  promise: string;
  button?: { label: string; href: string };
  /** The bigger picture in the details: a photo, or one with the typed name on it. */
  photo?: { src: string; alt: string; name?: NameSpotId; viewBox?: string; width?: number; height?: number };
  others: OtherWay[];
}

const RECUT = "Mess one up? I cut you another one free.";
const REDO = "Doesn't match the proof you approved? I redo it free.";
const KITS_PAGE = "/diy-decal-kits";

export const CHOICES: Choice[] = [
  {
    id: "truck",
    tile: "Truck or van",
    img: DIY("a1"),
    viewWidth: 1402,
    title: "Put them on yourself.",
    steps: ["Clean the door and tape the decal up.", "Peel the backing and press it down.", "Pull off the clear tape."],
    note: "The tools are in the box, with a card for all six steps.",
    promise: RECUT,
    button: { label: `Truck door kits ${from("kit-truck-doors")}`, href: KITS_PAGE },
    photo: {
      src: PHOTO("t1"),
      alt: "A truck door kit: two decals, a placement sheet, squeegee, tape, wipes, a practice decal and step cards",
    },
    others: [
      { href: ASK, name: "Have it installed", text: "One truck, around Columbus. I bring the tools.", price: from("door-lettering") },
      { href: "/car-magnets", name: "Leased or personal truck?", text: "Car magnets. Put them on for work, take them off at home.", price: pair("car-magnets") },
      { href: "/vehicle-wraps", name: "Want the whole truck wrapped?", text: "At least five installers bid on it. I negotiate.", price: "tell me the job" },
    ],
  },
  {
    id: "door",
    tile: "Shop door",
    img: DIY("glass"),
    title: "Glass is the easiest place to start.",
    steps: ["Scrape off the old letters.", "Tape up the new ones and press them flat.", "Pull off the clear tape."],
    note: "The scraper and squeegee are in the box.",
    promise: RECUT,
    button: { label: `Shop door kits ${from("kit-shop-door")}`, href: KITS_PAGE },
    photo: { src: PHOTO("sd"), alt: "White store hours going on a bakery door by hand" },
    others: [
      { href: ASK, name: "Have it installed", text: "One shop door, around Columbus. I bring the tools.", price: from("window-lettering") },
      { href: KITS_PAGE, name: "Only the hours changed?", text: "One decal, letters already lined up. Use the tools you have.", price: from("kit-new-hours") },
    ],
  },
  {
    id: "banner",
    tile: "Banner",
    img: DIY("banner"),
    title: "Hang it yourself.",
    steps: ["Unroll it where you want it.", "Zip-tie the corners first, then the middle.", "Pull it tight."],
    note: "It comes hemmed, with grommets.",
    promise: REDO,
    button: { label: `3 x 6 ft banners ${from("vinyl-banner")}`, href: "/banners-and-flags" },
    photo: { src: DIY("banner"), alt: "A vinyl banner zip-tied to a chain-link fence", name: "banner", viewBox: "300 0 1100 730", width: 1700, height: 730 },
    others: [
      { href: "/banners-and-flags", name: "Need a flag or a mesh banner?", text: "Feather flags for the curb, mesh for a windy fence.", price: "get a price" },
      { href: "/trade-show-displays", name: "Going to an event?", text: "Table covers, backdrops and pop-up displays.", price: "get a price" },
    ],
  },
  {
    id: "label",
    tile: "Label",
    img: DIY("jar"),
    title: "Stick them on yourself.",
    steps: ["Peel one off the roll.", "Line it up.", "Smooth it down with your thumb."],
    note: "I set the roll up so they peel easy by hand.",
    promise: REDO,
    button: { label: `1,000 labels ${from("roll-labels")}`, href: "/custom-labels" },
    photo: { src: DIY("jarh"), alt: "Hands smoothing a label onto a jar of salsa beside a roll of labels", name: "jarHand", viewBox: "0 0 1200 800", width: 1200, height: 800 },
    others: [
      { href: ASK, name: "Got a label machine?", text: "Tell me the core size and which way they come off the roll.", price: "get a price" },
      { href: "/decals-and-stickers", name: "Stickers and decals", text: "Cut to shape, in outdoor vinyl.", price: `100 ${from("vinyl-decals")}` },
    ],
  },
  {
    id: "yard-sign",
    tile: "Yard sign",
    img: DIY("yard"),
    title: "Push it in yourself.",
    steps: ["Slide the sign on the stake.", "Push the stake in the lawn.", "Pull it when the job's done."],
    note: "The stakes are included.",
    promise: REDO,
    button: { label: `10 yard signs ${from("yard-signs")}`, href: "/yard-signs-and-signage" },
    photo: { src: DIY("yardh"), alt: "A person in work gloves pushing a yard sign into a lawn", name: "yardHand", viewBox: "0 0 1200 800", width: 1200, height: 800 },
    others: [
      { href: ASK, name: "Hanging it on a fence?", text: "Ask me for grommets when you send the job.", price: "get a price" },
      { href: "/aluminum-signs", name: "Want it to stay up?", text: "A 12 x 18 aluminum sign.", price: from("aluminum-sign") },
    ],
  },
  {
    id: "shirt",
    tile: "Shirt",
    img: DIY("shirt"),
    title: "The only thing you put on is the shirt.",
    steps: [],
    promise: REDO,
    others: [
      { href: "/custom-t-shirts", name: "Printed tees", text: "24 or more.", price: each("screen-printed-tees") },
      { href: "/custom-polos", name: "Stitched polos", text: "12 or more.", price: each("embroidered-polos") },
      { href: ASK, name: "Hoodies and hats", text: "Tell me how many and I'll price them.", price: "get a price" },
    ],
  },
  {
    id: "print",
    tile: "Cards and forms",
    img: DIY("card"),
    title: "Got an old work order? Send me a photo.",
    steps: ["Take a picture of the form you use now.", "I rebuild it with your logo.", "You approve the proof, then I print it."],
    note: "2, 3 or 4 parts. Loose sets, pads or books, numbered if you want.",
    promise: REDO,
    button: { label: "Get a price on forms", href: ASK },
    photo: { src: DIY("form"), alt: "A hand signing a three-part work order pad on a truck tailgate", name: "form", viewBox: "0 0 1200 800", width: 1200, height: 800 },
    others: [
      { href: "/business-cards-printing", name: "Business cards", text: "Your name, number and logo.", price: `500 ${from("business-cards")}` },
      { href: "/business-printing", name: "Flyers, postcards, door hangers", text: "If it goes on paper, I print it.", price: "see the list" },
    ],
  },
  {
    id: "wrap",
    tile: "Wrap or fleet",
    img: DIY("bid"),
    title: "Don't want to do it yourself? I'll shop it.",
    steps: ["You send photos. I write up one job sheet.", "At least five installers bid on it.", "I negotiate. You pick."],
    promise: "The installer you pick puts the warranty in writing.",
    button: { label: "Write up my job", href: "/vehicle-wraps#job" },
    photo: { src: PHOTO("fleet"), alt: "Five matching white vans numbered 07 to 11" },
    others: [
      {
        href: KITS_PAGE,
        name: "Got flat doors? Do those yourself.",
        text: "One numbered bag for each truck. Same layout on all of them.",
        price: `5 trucks ${from("kit-fleet-5")}`,
      },
    ],
  },
];

// ---------------------------------------------------------------- the promise

/** David is confirming this wording and its limits. Don't change it without his word. */
export const PROMISES: [string, string][] = [
  ["Anything I make for you:", "if it doesn't match the proof you approved, I redo it free."],
  ["DIY kits:", "mess one up putting it on, and I cut you one replacement free."],
  ["Wraps:", "the installer you pick backs the work with a written warranty. I check it before you sign."],
];

// ---------------------------------------------------------------- everything, with prices

export const PRINT_LIST: { href: string; name: string; note: string }[] = [
  { href: "/custom-labels", name: "Custom labels", note: `1,000 ${from("roll-labels")}` },
  { href: "/decals-and-stickers", name: "Decals and stickers", note: `100 ${from("vinyl-decals")}` },
  { href: "/car-magnets", name: "Car magnets", note: pair("car-magnets") },
  { href: "/yard-signs-and-signage", name: "Yard signs", note: `10 ${from("yard-signs")}` },
  { href: "/banners-and-flags", name: "Banners and flags", note: `3 x 6 ft ${from("vinyl-banner")}` },
  { href: "/trade-show-displays", name: "Trade show displays", note: "get a price" },
  { href: "/business-cards-printing", name: "Business cards", note: `500 ${from("business-cards")}` },
  { href: "/carbonless-forms", name: "Work orders and invoices", note: "get a price" },
  { href: "/business-printing", name: "Flyers and door hangers", note: "get a price" },
  { href: "/custom-apparel", name: "Shirts and hats", note: `24 tees, ${each("screen-printed-tees")}` },
  { href: "/window-graphics", name: "Window lettering", note: "get a price" },
  { href: "/services", name: "Everything else", note: "see the list" },
];

export const SEND_STEPS: [string, string][] = [
  ["Send it.", "A logo, an old form, a sketch, or a photo of the door."],
  ["Approve the proof.", "I lay it out. You tell me what to fix."],
  ["It ships to you.", "Ready to hang, hand out or put on."],
];
