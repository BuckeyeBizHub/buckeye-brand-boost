// The quote form: what it can be about, and the links that open it with the
// product already picked. Safe for the browser: no keys, no addresses.

export type QuoteProduct = "truck" | "door" | "banner" | "label" | "yard-sign" | "shirt" | "print" | "wrap" | "other";

export const QUOTE_PRODUCTS: { id: QuoteProduct; label: string; sizeHint: string }[] = [
  { id: "truck", label: "Truck or van decals", sizeHint: "Both doors on an F-150, 2 trucks" },
  { id: "door", label: "Shop door or window decals", sizeHint: "One door, about 20 inches wide" },
  { id: "banner", label: "Banner or flag", sizeHint: "3 x 6 ft, 2 banners" },
  { id: "label", label: "Labels or stickers", sizeHint: "2 x 2 inch, 1,000 labels" },
  { id: "yard-sign", label: "Yard signs", sizeHint: "18 x 24, 25 signs" },
  { id: "shirt", label: "Shirts or hats", sizeHint: "24 tees, mixed sizes" },
  { id: "print", label: "Cards, forms or flyers", sizeHint: "500 work orders, 3-part" },
  { id: "wrap", label: "Full wrap or fleet", sizeHint: "3 cargo vans, full wrap" },
  { id: "other", label: "Something else", sizeHint: "Tell me the size and how many" },
];

export const isQuoteProduct = (v: unknown): v is QuoteProduct => QUOTE_PRODUCTS.some((p) => p.id === v);
export const quoteProduct = (id: QuoteProduct) => QUOTE_PRODUCTS.find((p) => p.id === id)!;

/** Which choice each product page opens the form with. A test checks that every product page is here. */
const SLUGS: Partial<Record<QuoteProduct, string>> = {
  truck: "vehicle-lettering car-magnets",
  door: "window-graphics",
  banner: "banners-and-flags",
  label: "custom-labels decals-and-stickers",
  "yard-sign": "yard-signs-and-signage",
  shirt:
    "custom-apparel screen-printing embroidery dtf-printing custom-t-shirts custom-polos custom-jackets custom-hats custom-hoodies-and-pullovers team-stores",
  print:
    "business-printing business-cards-printing postcards eddm-postcards flyers-and-brochures rack-cards door-hangers letterhead-and-envelopes greeting-cards plastic-cards raffle-and-event-tickets carbonless-forms presentation-folders catalogs-and-booklets menus-and-table-tents poster-printing magnets-and-calendars",
  wrap: "vehicle-wraps fleet-wraps",
  other:
    "wall-and-floor-graphics aluminum-signs a-frame-signs safety-and-parking-signs trade-show-displays canvas-and-wall-art event-tents promotional-products packaging hang-tags full-rebrand-kits custom-coasters website-design local-seo business-consulting",
};
const OF_SLUG = new Map<string, QuoteProduct>(
  Object.entries(SLUGS).flatMap(([id, slugs]) => slugs.split(" ").map((s) => [s, id as QuoteProduct] as [string, QuoteProduct])),
);

/** /contact with the product picked: quoteHref("banner") is /contact?product=banner. */
export const quoteHref = (product: QuoteProduct, source?: string) =>
  `/contact?product=${product}${source ? `&source=${encodeURIComponent(source)}` : ""}`;

export const isProductPage = (slug: string) => OF_SLUG.has(slug);

/** The quote link for a product page. The page rides along in "source", so David sees where it came from. */
export const quoteHrefFor = (slug: string) => quoteHref(OF_SLUG.get(slug) ?? "other", `page-${slug}`);

const INDUSTRY_PAGES = new Set(
  "dental medical-specialty auto-dealers lawn-care-landscaping real-estate construction roofing fleet-and-logistics food-and-beverage".split(" "),
);
/** Industry pages don't pick a product, but David still sees which page it came from. */
export const quoteHrefForIndustry = (slug: string) => `/contact?source=page-${slug}`;

/** "page-greeting-cards" back into "Greeting cards", only for pages listed here. */
export function describePage(source: string): string | null {
  const slug = source.match(/^page-([a-z-]+)$/)?.[1];
  if (!slug || !(OF_SLUG.has(slug) || INDUSTRY_PAGES.has(slug))) return null;
  const words = slug.replace(/-printing$/, "").replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Biggest photo or file the form takes. */
export const MAX_FILE_MB = 25;
export const FILE_ACCEPT = "image/*,.pdf,.ai,.eps,.svg";
