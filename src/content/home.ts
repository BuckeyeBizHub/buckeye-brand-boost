// Home page: the eight things people put their name on. Every word for all
// eight is in the page's HTML; the script only shows one at a time.
//
// The photos are staged. North Fork Plumbing and East Main Bakery are made up.
// Never describe them as customers or real jobs. Prices come from prices.ts.

import { from, PHOTO } from "./diy-kits";
import type { ArtId } from "@/components/diy/name-art";
import { PRICES, type PriceKey } from "./prices";
import type { QuoteProduct, Vehicle } from "./quote";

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
  /** What it costs if they put it on, and if we do. Real starting prices, side by side. */
  save?: { you: string; us: string; note: string };
  /** The bigger picture in the details: a photo, or one with the typed name on it. */
  photo?: { src: string; alt: string; art?: ArtId; viewBox?: string; width?: number; height?: number };
  others: OtherWay[];
}

const RECUT = "Mess one up putting it on? We cut that one decal again free, once per kit.";
const REDO = "If it doesn't match the proof you approved, we redo it free.";
const KITS_PAGE = "/diy-decal-kits";
const GET = "get a price";
const CLOSE_UP = { viewBox: "0 0 1200 800", width: 1200, height: 800 };

/** The truck choice covers anything with wheels or a hull. Each has its own photo. */
export interface Ride {
  id: "truck" | "van" | "trailer" | "cart" | "atv" | "boat";
  name: string;
  img: string;
  cy: number;
  /** Moves the photo left on narrow screens, so the lettering stays in view. Share of the photo's width. */
  shift?: number;
  viewWidth?: number;
  title: string;
  text: string;
  button: { label: string; href: string };
}

export const RIDES: Ride[] = [
  {
    id: "truck", name: "Truck", img: DIY("a1"), cy: 425, viewWidth: 1402,
    title: "Save money. You can do this.",
    text: "The tools are in the box, with a card for every step.",
    button: { label: "See truck door kits", href: "/diy-decal-kits" },
  },
  {
    id: "van", name: "Van", img: DIY("van"), cy: 292, shift: -0.09,
    title: "The van's a big blank sign.",
    text: "Van doors use the same kit as a truck. Want the whole side panel? Send a photo and we'll price it.",
    button: { label: "Get a price on a van", href: ASK },
  },
  {
    id: "trailer", name: "Trailer", img: DIY("trailer"), cy: 294, shift: 0.024,
    title: "Trailers have the most room.",
    text: "Your name, number and what you do, big enough to read from the road. Rivets need a closer look, so send a photo of the side.",
    button: { label: "See trailer decals", href: "/trailer-decals" },
  },
  {
    id: "cart", name: "Golf cart", img: DIY("cart"), cy: 345, shift: 0.07,
    title: "Golf carts get looked at all day.",
    text: "For courses, campgrounds, events and crews. Names, cart numbers, sponsors or your logo. Smooth panels work best.",
    button: { label: "See golf cart decals", href: "/golf-cart-decals" },
  },
  {
    id: "atv", name: "ATV", img: DIY("atv"), cy: 350, shift: 0,
    title: "ATVs depend on the plastic.",
    text: "Smooth, glossy plastic holds a decal. Rough plastic often won't. Send a photo and we'll tell you before you spend anything.",
    button: { label: "See golf cart and ATV decals", href: "/golf-cart-decals" },
  },
  {
    id: "boat", name: "Boat", img: DIY("boat"), cy: 430, shift: 0,
    title: "Boat names and numbers.",
    text: "Registration numbers, a name on the back, or your business on the side. Clean, smooth gelcoat takes a decal well.",
    button: { label: "See boat lettering", href: "/boat-lettering" },
  },
];

export const CHOICES: Choice[] = [
  {
    id: "truck",
    tile: "Vehicles",
    img: DIY("a1"),
    cy: 425,
    viewWidth: 1402,
    title: "Save money. You can do this.",
    steps: ["Clean the spot and tape the decal up.", "Peel off the backing and press it down.", "If there's transfer tape on top, peel it off last."],
    save: { you: from("kit-truck-doors"), us: from("door-lettering"), note: "One truck, both doors, logo included." },
    promise: RECUT,
    button: { label: `Truck door kits ${from("kit-truck-doors")}`, href: KITS_PAGE },
    photo: {
      src: PHOTO("t1"),
      alt: "A truck door kit: two decals, a placement sheet, squeegee, tape, wipes, a practice decal and step cards",
    },
    others: [
      { href: `${KITS_PAGE}#doors`, name: "Just need a basic door decal?", text: "Your logo and phone, printed in full color on one piece. No tools.", price: `pair ${from("door-basic")}` },
      { href: "/fleet-decals", name: "Running a few trucks?", text: "Same layout on every one, with a numbered bag for each truck.", price: `5 trucks ${from("kit-fleet-5")}` },
      { href: ASK, name: "Have it installed", text: "One truck, around Columbus. We bring the tools.", price: from("door-lettering") },
      { href: "/car-magnets", name: "Leased or personal truck?", text: "Car magnets, cut to your logo if you want. Steel doors only, so try a fridge magnet first. Shipping included.", price: pair("car-magnets") },
      { href: "/vehicle-wraps", name: "Want a full wrap?", text: "Send us photos. We'll price it.", price: GET },
    ],
  },
  {
    id: "door",
    tile: "Door or window",
    img: DIY("glass"),
    cy: 222,
    title: "Glass is the easiest place to start.",
    steps: ["Scrape off the old letters.", "Tape up the new ones and press them flat.", "If there's transfer tape on top, peel it off last."],
    save: { you: from("kit-shop-door"), us: from("window-lettering"), note: "One shop door." },
    note: "The scraper and squeegee are in the box.",
    promise: RECUT,
    button: { label: `Shop door kits ${from("kit-shop-door")}`, href: KITS_PAGE },
    photo: { src: PHOTO("sd"), alt: "White store hours going on a bakery door by hand" },
    others: [
      { href: ASK, name: "Have it installed", text: "One shop door, around Columbus. We bring the tools.", price: from("window-lettering") },
      { href: KITS_PAGE, name: "Only the hours changed?", text: "One decal, letters already lined up. Use the tools you have.", price: from("kit-new-hours") },
      { href: "/window-perf", name: "Cover the whole window?", text: "A full-color picture outside. You still see out. Storefronts and truck back glass.", price: from("perf-truck") },
      { href: "/window-clings", name: "Sale this weekend?", text: "Window clings. No glue, and you can use them again.", price: from("cling") },
    ],
  },
  {
    id: "banner",
    tile: "Banner",
    img: DIY("banner"),
    cy: 300,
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
    cy: 290,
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
    cy: 310,
    title: "Got an old work order? Send us a photo.",
    steps: ["Take a picture of the form you use now.", "We rebuild it with your logo.", "You approve the proof, then we print it."],
    note: "2, 3 or 4 parts. Loose sets, pads or books, numbered if you want.",
    promise: REDO,
    button: { label: "Get a price on forms", href: ASK },
    photo: { src: DIY("form"), alt: "A hand signing a three-part work order pad on a truck tailgate", art: "form", ...CLOSE_UP },
    others: [
      { href: "/business-cards-printing", name: "Business cards", text: "Your name, number and logo.", price: `500 ${from("business-cards")}` },
      { href: "/business-printing", name: "Flyers, postcards, door hangers", text: "If it goes on paper, ask us for a price.", price: "see the list" },
    ],
  },
  {
    id: "shirt",
    tile: "Shirt",
    img: DIY("shirt"),
    cy: 262,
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
    cy: 284,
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
  ["Decal kits:", "Mess one up putting it on? We cut that one decal again free, once per kit."],
  ["Your artwork:", "When we create a file for your order, it's yours. Keep it and use it anywhere you need it."],
  ["Reorders:", "We keep a copy too, so the next one matches the first one."],
];

// ---------------------------------------------------------------- everything, with prices

/** `ask` sets the quote form below the list, so nobody has to say it twice. */
export const PRINT_LIST: { href: string; name: string; note: string; ask?: { product: QuoteProduct; vehicle?: Vehicle } }[] = [
  { href: KITS_PAGE, name: "Truck and van decals", note: `pair ${from("door-basic")}` },
  { href: "/fleet-decals", name: "Fleet decal sets", note: `5 trucks ${from("kit-fleet-5")}` },
  { href: "/trailer-decals", name: "Trailers", note: `pair ${from("trailer-pair")}` },
  { href: "/boat-lettering", name: "Boat names and numbers", note: `names ${from("boat-name")}` },
  { href: "/golf-cart-decals", name: "Golf carts and ATVs", note: GET },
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
  { href: ASK, name: "Logo design", note: GET, ask: { product: "other" } },
  { href: "/window-graphics", name: "Window lettering", note: `kits ${from("kit-shop-door")}` },
  { href: "/window-perf", name: "Window perf", note: from("perf-truck") },
  { href: "/window-clings", name: "Window clings", note: from("cling") },
  { href: "/services", name: "Everything else", note: "see the list" },
];

export const SEND_STEPS: { name: string; text: string; img: string; alt: string }[] = [
  { name: "Send it.", text: "A logo, an old form, a photo of the door. Even a napkin. Logo design is priced separately.", img: DIY("napkin"), alt: "A logo idea and phone number sketched in pen on a paper napkin" },
  { name: "Approve the proof.", text: "We lay it out. You tell us what to fix.", img: DIY("proof"), alt: "A proof sheet showing the North Fork Plumbing logo on a truck door with its size and colors" },
  { name: "It ships to you.", text: "Anywhere in the US, ready to hang, hand out or put on.", img: PHOTO("t1"), alt: "A finished truck door kit: two decals, the tools and the step cards" },
];
