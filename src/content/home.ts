// Home page: the eight things people put their name on. Every word for all
// eight is in the page's HTML; the script only shows one at a time.
//
// The photos are staged. North Fork Plumbing and East Main Bakery are made up.
// Never describe them as customers or real jobs. Prices come from prices.ts.

import { from, PHOTO } from "./diy-kits";
import type { ArtId } from "@/components/diy/name-art";
import { PRICES, type PriceKey } from "./prices";
import type { QuoteProduct } from "./quote";

const DIY = (name: string) => `/photos/diy/${name}.webp`;
const each = (key: PriceKey) => `from $${PRICES[key].from} each`;
const pair = (key: PriceKey) => `pair ${from(key)}`;

export const HERO_LINES = ["Your name on it,", "done right or", "we redo it free."];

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
  id: Exclude<QuoteProduct, "other" | "wrap">;
  tile: string;
  img: string;
  /** Middle of the lettering on the photo, so the closed picture shows it. */
  cy: number;
  /** Width of the picture that shows. The truck is cropped on the right. */
  viewWidth?: number;
  title: string;
  steps: string[];
  note?: string;
  promise: string;
  button?: { label: string; href: string };
  /** The bigger picture in the details: a photo, or one with the typed name on it. */
  photo?: { src: string; alt: string; art?: ArtId; viewBox?: string; width?: number; height?: number };
  others: OtherWay[];
}

const RECUT = "Mess one up putting it on? We cut that one decal again free, once per kit.";
const REDO = "If it doesn't match the proof you approved, we redo it free.";
const KITS_PAGE = "/diy-decal-kits";
const GET = "get a price";
const CLOSE_UP = { viewBox: "0 0 1200 800", width: 1200, height: 800 };

export const CHOICES: Choice[] = [
  {
    id: "truck",
    tile: "Truck or van",
    img: DIY("a1"),
    cy: 452,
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
      { href: "/fleet-wraps", name: "Running a few trucks?", text: "Same layout on every one, with a numbered bag for each truck.", price: `5 trucks ${from("kit-fleet-5")}` },
      { href: ASK, name: "Have it installed", text: "One truck, around Columbus. We bring the tools.", price: from("door-lettering") },
      { href: "/car-magnets", name: "Leased or personal truck?", text: "Car magnets, cut to your logo if you want. Steel doors only, so try a fridge magnet first.", price: pair("car-magnets") },
      { href: "/vehicle-wraps", name: "Want a full wrap?", text: "Send us photos. We'll price it.", price: GET },
    ],
  },
  {
    id: "door",
    tile: "Door or window",
    img: DIY("glass"),
    cy: 270,
    title: "Glass is the easiest place to start.",
    steps: ["Scrape off the old letters.", "Tape up the new ones and press them flat.", "Pull off the clear tape."],
    note: "The scraper and squeegee are in the box.",
    promise: RECUT,
    button: { label: `Shop door kits ${from("kit-shop-door")}`, href: KITS_PAGE },
    photo: { src: PHOTO("sd"), alt: "White store hours going on a bakery door by hand" },
    others: [
      { href: ASK, name: "Have it installed", text: "One shop door, around Columbus. We bring the tools.", price: from("window-lettering") },
      { href: KITS_PAGE, name: "Only the hours changed?", text: "One decal, letters already lined up. Use the tools you have.", price: from("kit-new-hours") },
    ],
  },
  {
    id: "banner",
    tile: "Banner",
    img: DIY("banner"),
    cy: 360,
    title: "Hang it yourself.",
    steps: ["Unroll it where you want it.", "Zip-tie the corners first, then the middle.", "Pull it tight."],
    note: "It comes hemmed, with grommets.",
    promise: REDO,
    button: { label: `3 x 6 ft banners ${from("vinyl-banner")}`, href: "/banners-and-flags" },
    photo: { src: DIY("banner"), alt: "A vinyl banner zip-tied to a chain-link fence", art: "banner", viewBox: "300 0 1100 730", width: 1700, height: 730 },
    others: [
      { href: "/banners-and-flags", name: "Windy fence?", text: "Mesh banners let the wind through.", price: GET },
      { href: "/banners-and-flags", name: "Want to be seen from the road?", text: "Feather flags for the curb.", price: GET },
      { href: "/trade-show-displays", name: "Need it to stand up?", text: "A retractable banner, 33 x 81, with the stand.", price: from("retractable-banner") },
      { href: ASK, name: "Hanging it on a building?", text: "Send us a photo of the wall and the size.", price: GET },
    ],
  },
  {
    id: "tent",
    tile: "Event tent",
    img: DIY("tent"),
    cy: 240,
    title: "One order for the whole booth.",
    steps: ["Pop the frame open.", "Raise the legs.", "Pull the table cover on."],
    note: "Tent, table cover, flags and backdrop, all in your colors.",
    promise: REDO,
    button: { label: "Get a price on a tent", href: ASK },
    photo: { src: DIY("cover"), alt: "Two hands pulling a printed table cover square over a folding table", art: "cover", ...CLOSE_UP },
    others: [
      { href: "/trade-show-displays", name: "Retractable banners", text: "33 x 81, stand and print included.", price: from("retractable-banner") },
      { href: "/event-tents", name: "Tents, backdrops and table covers", text: "For a booth, a school gym or a job fair.", price: GET },
    ],
  },
  {
    id: "yard-sign",
    tile: "Yard sign",
    img: DIY("yard"),
    cy: 315,
    title: "Push it in yourself.",
    steps: ["Slide the sign on the stake.", "Push the stake in the lawn.", "Pull it when the job's done."],
    note: "The stakes are included.",
    promise: REDO,
    button: { label: `10 yard signs ${from("yard-signs")}`, href: "/yard-signs-and-signage" },
    photo: { src: DIY("yardh"), alt: "A person in work gloves pushing a yard sign into a lawn", art: "yardHand", ...CLOSE_UP },
    others: [
      { href: ASK, name: "Hanging it on a fence?", text: "Ask us for grommets when you send the job.", price: GET },
      { href: "/aluminum-signs", name: "Want it to stay up?", text: "A 12 x 18 aluminum sign.", price: from("aluminum-sign") },
    ],
  },
  {
    id: "print",
    tile: "Cards and forms",
    img: DIY("card"),
    cy: 362,
    title: "Got an old work order? Send us a photo.",
    steps: ["Take a picture of the form you use now.", "We rebuild it with your logo.", "You approve the proof, then we print it."],
    note: "2, 3 or 4 parts. Loose sets, pads or books, numbered if you want.",
    promise: REDO,
    button: { label: "Get a price on forms", href: ASK },
    photo: { src: DIY("form"), alt: "A hand signing a three-part work order pad on a truck tailgate", art: "form", ...CLOSE_UP },
    others: [
      { href: "/business-cards-printing", name: "Business cards", text: "Your name, number and logo.", price: `500 ${from("business-cards")}` },
      { href: "/business-printing", name: "Flyers, postcards, door hangers", text: "If it goes on paper, we print it.", price: "see the list" },
    ],
  },
  {
    id: "shirt",
    tile: "Shirt",
    img: DIY("shirt"),
    cy: 290,
    title: "The only thing you put on is the shirt.",
    steps: [],
    promise: REDO,
    others: [
      { href: "/custom-t-shirts", name: "Printed tees", text: "24 or more.", price: each("screen-printed-tees") },
      { href: "/custom-polos", name: "Stitched polos", text: "12 or more.", price: each("embroidered-polos") },
      { href: ASK, name: "Hoodies and hats", text: "Tell us how many and we'll price them.", price: GET },
    ],
  },
  {
    id: "label",
    tile: "Label",
    img: DIY("heater"),
    cy: 300,
    title: "When it breaks, your number's on it.",
    steps: ["Wipe the spot clean.", "Peel one off the roll.", "Press it down."],
    note: "White plastic film with a clear coat, so it can get wet.",
    promise: REDO,
    button: { label: `1,000 labels ${from("roll-labels")}`, href: "/custom-labels" },
    photo: { src: DIY("press"), alt: "A hand pressing a service label onto a water heater, with the roll in the other hand", art: "press", ...CLOSE_UP },
    others: [
      { href: "/decals-and-stickers", name: "Stickers and decals", text: "Cut to shape, in outdoor vinyl.", price: `100 ${from("vinyl-decals")}` },
      { href: "/decals-and-stickers", name: "Hard hats and equipment", text: "Crew names, unit numbers and warnings.", price: GET },
    ],
  },
];

// ---------------------------------------------------------------- the promise

/** David is confirming this wording and its limits. Don't change it without his word. */
export const PROMISES: [string, string][] = [
  ["Anything we make for you:", "If it doesn't match the proof you approved, we redo it free."],
  ["DIY kits:", "Mess one up putting it on? We cut that one decal again free, once per kit."],
  ["Reorders:", "We keep your file, so the next one matches the first one."],
];

// ---------------------------------------------------------------- everything, with prices

export const PRINT_LIST: { href: string; name: string; note: string }[] = [
  { href: KITS_PAGE, name: "Truck and van decals", note: `kits ${from("kit-truck-doors")}` },
  { href: "/fleet-wraps", name: "Fleet decal sets", note: `5 trucks ${from("kit-fleet-5")}` },
  { href: "/event-tents", name: "Tents, flags and backdrops", note: GET },
  { href: "/banners-and-flags", name: "Banners", note: `3 x 6 ft ${from("vinyl-banner")}` },
  { href: "/yard-signs-and-signage", name: "Yard signs", note: `10 ${from("yard-signs")}` },
  { href: "/business-cards-printing", name: "Business cards", note: `500 ${from("business-cards")}` },
  { href: "/carbonless-forms", name: "Work orders and invoices", note: GET },
  { href: "/business-printing", name: "Flyers and mailers", note: GET },
  { href: "/custom-apparel", name: "Shirts and hats", note: `24 tees, ${each("screen-printed-tees")}` },
  { href: "/decals-and-stickers", name: "Decals and stickers", note: `100 ${from("vinyl-decals")}` },
  { href: "/custom-labels", name: "Labels on a roll", note: `1,000 ${from("roll-labels")}` },
  { href: "/car-magnets", name: "Car magnets", note: pair("car-magnets") },
  { href: ASK, name: "Logo design", note: GET },
  { href: "/window-graphics", name: "Window lettering", note: `kits ${from("kit-shop-door")}` },
  { href: "/services", name: "Everything else", note: "see the list" },
];

export const SEND_STEPS: [string, string][] = [
  ["Send it.", "A logo, an old form, a sketch, or a photo of the door."],
  ["Approve the proof.", "We lay it out. You tell us what to fix."],
  ["It ships to you.", "Ready to hang, hand out or put on."],
];
