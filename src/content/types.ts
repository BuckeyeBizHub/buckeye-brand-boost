import type { ArtId } from "@/components/diy/name-art";
import type { PriceKey } from "./prices";

export type ProductGroup = "labels" | "signs" | "print" | "apparel" | "vehicles" | "gear" | "more";

export interface Img {
  /** Path under /public, e.g. "/assets/decals-hero.jpg". */
  src: string;
  /** Describe what's in the picture. Never claim it's a past job. */
  alt: string;
  /** Where to keep the picture centered when it's cropped, e.g. "80% 50%". */
  pos?: string;
}

export interface Faq {
  q: string;
  a: string;
}

/** One garment style we can source, from the apparel distributor's catalog. Never a price or a cost. */
export interface GarmentStyle {
  brand: string;
  /** The maker's style number, e.g. "5000". */
  style: string;
  name: string;
  /** A few popular color names. */
  colors: string[];
  image: Img;
}

/** How the page is put together. Pages of different types must not look like each other. */
export type ProductLayout = "decal" | "sign" | "event" | "paper" | "mailer" | "wear" | "label" | "hub" | "plain";

export interface ProductOption {
  name: string;
  /** What it is and what it's good for. One or two short sentences. */
  detail: string;
  image?: Img;
  /** A product picture with the typed name on it, instead of a photo. */
  art?: ArtId;
  /** Another page about this option. */
  href?: string;
}

/** One product or service page, rendered by ProductPageView at /<slug>. */
export interface ProductPage {
  slug: string;
  group: ProductGroup;
  /** Short name for menus and lists, e.g. "Yard signs". */
  navLabel: string;
  /** One line for lists and menus (under 90 characters). */
  blurb: string;
  /** <title>. 50 to 60 characters, what it is first. Columbus only where people search for it (CLAUDE.md). */
  metaTitle: string;
  /** Meta description, 140 to 160 characters, with a starting price when there is one. */
  metaDescription: string;
  /** What a person would say, with the product in it. */
  h1: string;
  /** One or two short lines under the H1. */
  lede: string;
  /** "plain" pages only: a bold line under the H1. */
  tagline?: string;
  layout?: ProductLayout;
  /** Shows the "Try your business name" picture instead of the photo. */
  art?: ArtId;
  hero: Img;
  /** The photo runs the full width of the page. */
  wide?: boolean;
  /** Starting prices, from prices.ts. The first one sits beside the H1. */
  prices?: PriceKey[];
  /** Hub pages only: groups of page slugs, shown as photo rows. */
  children?: { heading: string; slugs: string[] }[];
  optionsTitle?: string;
  options: ProductOption[];
  /** Garment pages only: popular styles, shown without prices. */
  styles?: GarmentStyle[];
  /** Real jobs David handled. Never a staged or generated picture. The customer has to be OK with it. */
  jobs?: { image: Img; caption: string }[];
  /** Three real steps, and where it works. `six` shows the six photo steps from the kits page. */
  how?: { title: string; steps?: [string, string][]; six?: boolean; where?: string; note?: string };
  /** The material, size or fold question people get wrong: [when, pick this]. */
  choose?: { title: string; body?: string; rows: [string, string][] };
  /** Longer sections. Separate paragraphs with a blank line. Link another page with [words](/slug). */
  sections: { heading: string; body: string; image?: Img }[];
  /** What to send David to get a price. */
  send?: string[];
  /** "plain" pages only: who it's for. */
  uses?: string[];
  faqs: Faq[];
  /** A sentence or two that links to pages people also need. */
  also?: string;
  /** Slugs of related product pages. */
  related: string[];
  /** Industry slugs this product matters to, optional. */
  industries?: string[];
}

/** One of the three big photos an industry page opens with. */
export interface IndustryFirst {
  name: string;
  text: string;
  href: string;
  image?: Img;
  /** The product picture with a made-up name on it, instead of a photo. */
  art?: ArtId;
  /** The words on it until someone types a name, and the small line on banners. */
  sample?: string;
  tag?: string;
  price?: PriceKey;
}

/** One industry page, rendered by IndustryPageView at /<slug>. */
export interface IndustryPage {
  slug: string;
  navLabel: string;
  blurb: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  /** How the first three photos are laid out. */
  look: "trade" | "office" | "wide" | "split";
  /** Used on /industries and for link previews. */
  hero: Img;
  /** The first three things this trade orders. */
  first: [IndustryFirst, IndustryFirst, IndustryFirst];
  restTitle: string;
  /** Everything else: [name, one line, link]. */
  rest: [string, string, string][];
  sections: { heading: string; body: string }[];
  prices?: PriceKey[];
  faqs: Faq[];
  ending: { title: string; body: string };
}
