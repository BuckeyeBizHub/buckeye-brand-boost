import type { PriceKey } from "./prices";

export type ProductGroup = "labels" | "signs" | "print" | "apparel" | "vehicles" | "gear" | "more";

export interface Img {
  /** Path under /public, e.g. "/assets/decals-hero.jpg". */
  src: string;
  /** Describe what's in the picture. Never claim it's a past job. */
  alt: string;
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
  image?: Img;
}

/** One product or service page, rendered by ProductPageView at /<slug>. */
export interface ProductPage {
  slug: string;
  group: ProductGroup;
  /** Short name for menus and cards, e.g. "Custom labels". */
  navLabel: string;
  /** One line for cards and menus (under 90 characters). */
  blurb: string;
  /** <title>. 50 to 60 characters, primary keyword first, ends with "Columbus, Ohio" or "Columbus" when it fits. */
  metaTitle: string;
  /** Meta description, 140 to 160 characters, includes a starting price when there is one. */
  metaDescription: string;
  /** Short label used above section headings, e.g. "Labels and decals". */
  eyebrow: string;
  /** The page's H1: primary keyword plus city, e.g. "Custom Labels and Roll Labels in Columbus, Ohio". Shown as the small label above the tagline. */
  h1: string;
  /** The big headline under the H1, e.g. "Custom labels for the stuff you sell." */
  tagline: string;
  /** Two or three short sentences under the H1. */
  lede: string;
  hero: Img;
  /** Starting prices shown on the page, in order. */
  prices?: PriceKey[];
  /** Hub pages only: groups of child page slugs, shown as cards right after the hero. */
  children?: { heading: string; intro?: string; slugs: string[] }[];
  /** Garment pages only: popular styles, shown without prices. */
  styles?: GarmentStyle[];
  /** Optional order-size paths shown as cards after the prices, e.g. small
   *  batch and bulk. Only ranges and facts David has stated. */
  orderSizes?: { heading: string; intro?: string; paths: { range: string; heading: string; body: string }[] };
  /** Optional "what to send for a fast quote" list, 4 to 8 short items, shown
   *  with a quote button. */
  quoteChecklist?: { intro: string; items: string[] };
  /** Optional cross-sell band after the options, pointing at another page. */
  callout?: { eyebrow: string; heading: string; body: string; href: string; label: string; image?: Img };
  /** What we make: 4 to 8 options, each one or two sentences. Photo tiles
   *  replace the text list only when every option has an image. */
  options: { name: string; detail: string; image?: Img }[];
  /** Who buys it / what it's for. 4 to 8 short items. */
  uses: string[];
  /** Two to four longer sections, each an H2 and 1 to 3 short paragraphs (separate paragraphs with a blank line). Real SEO copy. Link another page with [words](/slug). */
  sections: { heading: string; body: string; image?: Img }[];
  /** Optional short true story. Only facts David has stated. */
  story?: { heading: string; body: string };
  faqs: Faq[];
  /** Slugs of related product pages, 3 to 4. */
  related: string[];
  /** Industry slugs this product matters to, optional. */
  industries?: string[];
}

/** One industry page, rendered by IndustryPageView at /<slug>. */
export interface IndustryPage {
  slug: string;
  navLabel: string;
  blurb: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** Keyword H1, same rules as product pages. */
  h1: string;
  /** The big headline under the H1. */
  tagline: string;
  lede: string;
  hero: Img;
  /** The jobs this kind of business needs done, each pointing at product pages. 3 to 6. */
  needs: { heading: string; body: string; products: string[] }[];
  /** Two or three longer sections, same rules as product pages. */
  sections: { heading: string; body: string }[];
  /** Product slugs to feature as cards, 4 to 8. */
  featured: string[];
  /** Starting prices to show, optional. */
  prices?: PriceKey[];
  faqs: Faq[];
}
