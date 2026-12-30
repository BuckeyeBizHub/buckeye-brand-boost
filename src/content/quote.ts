// The quote form: what it can be about, and the links that open it with the
// product already picked. Safe for the browser: no keys, no addresses.

export type QuoteProduct = "truck" | "door" | "banner" | "tent" | "yard-sign" | "print" | "shirt" | "label" | "wrap" | "other";

export const QUOTE_PRODUCTS: { id: QuoteProduct; label: string; sizeHint: string }[] = [
  { id: "truck", label: "Truck, van, trailer or boat decals", sizeHint: "Both doors on an F-150, 2 trucks" },
  { id: "door", label: "Door or window decals", sizeHint: "One door, about 20 inches wide" },
  { id: "banner", label: "Banners or flags", sizeHint: "3 x 6 ft, 2 banners" },
  { id: "tent", label: "Event tent or display", sizeHint: "10 x 10 tent and one table cover" },
  { id: "yard-sign", label: "Yard signs or other signs", sizeHint: "18 x 24, 25 signs" },
  { id: "print", label: "Cards, forms or mailers", sizeHint: "500 work orders, 3-part" },
  { id: "shirt", label: "Shirts or hats", sizeHint: "24 tees, mixed sizes" },
  { id: "label", label: "Labels or stickers", sizeHint: "2 x 2 inch, 1,000 labels" },
  { id: "wrap", label: "Full wrap, price only", sizeHint: "2024 cargo van, full wrap" },
  { id: "other", label: "Something else", sizeHint: "Tell us the size and how many" },
];

export const isQuoteProduct = (v: unknown): v is QuoteProduct => QUOTE_PRODUCTS.some((p) => p.id === v);
export const quoteProduct = (id: QuoteProduct) => QUOTE_PRODUCTS.find((p) => p.id === id)!;

/** What the decals go on, when somebody picked a vehicle on the home page. */
export const VEHICLES = {
  truck: { name: "Truck", sizeHint: "Both doors on an F-150, 2 trucks" },
  van: { name: "Van", sizeHint: "Both sides of a cargo van" },
  trailer: { name: "Trailer", sizeHint: "Both sides, 16 ft trailer" },
  cart: { name: "Golf cart", sizeHint: "Numbers for 12 carts" },
  atv: { name: "ATV", sizeHint: "Both sides, 2 ATVs" },
  "cart-or-atv": { name: "Golf cart or ATV", sizeHint: "Numbers for 12 carts" },
  boat: { name: "Boat", sizeHint: "Numbers for both sides" },
} as const;
export type Vehicle = keyof typeof VEHICLES;

/** Pages about one kind of vehicle. Their quote links count as picking it. */
const VEHICLE_PAGE: Record<string, Vehicle> = { "page-trailer-decals": "trailer", "page-boat-lettering": "boat", "page-golf-cart-decals": "cart-or-atv" };

/** The vehicle rides along in "source", which both quote forms save with the request. */
export const vehicleSource = (v: Vehicle) => `home-${v}`;
export function vehicleFrom(source: string | null | undefined): Vehicle | null {
  if (source && Object.hasOwn(VEHICLE_PAGE, source)) return VEHICLE_PAGE[source];
  const v = source?.match(/^home-([a-z-]+)$/)?.[1];
  return v && Object.hasOwn(VEHICLES, v) ? (v as Vehicle) : null;
}

/** Which choice each product page opens the form with. A test checks that every product page is here. */
const SLUGS: Partial<Record<QuoteProduct, string>> = {
  truck: "vehicle-lettering car-magnets fleet-decals trailer-decals boat-lettering golf-cart-decals",
  door: "window-graphics frosted-window-film window-perf window-clings",
  tent: "event-tents trade-show-displays custom-table-covers",
  banner: "banners-and-flags",
  label: "custom-labels decals-and-stickers hang-tags",
  "yard-sign": "yard-signs-and-signage aluminum-signs office-door-signs a-frame-signs safety-and-parking-signs",
  shirt:
    "custom-apparel screen-printing embroidery dtf-printing custom-t-shirts custom-polos custom-jackets custom-hats custom-hoodies-and-pullovers team-stores",
  print:
    "business-printing business-cards-printing postcards eddm-postcards flyers-and-brochures rack-cards door-hangers letterhead-and-envelopes greeting-cards plastic-cards raffle-and-event-tickets carbonless-forms presentation-folders catalogs-and-booklets menus-and-table-tents poster-printing magnets-and-calendars",
  wrap: "vehicle-wraps",
  other:
    "wall-and-floor-graphics custom-wallpaper canvas-and-wall-art promotional-products packaging full-rebrand-kits custom-coasters website-design local-seo business-consulting",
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

/** Where "Get a price" goes from any page, with the right product already picked. */
export function priceHref(pathname: string) {
  const slug = pathname.slice(1);
  return pathname === "/" ? "/#quote" : isProductPage(slug) ? quoteHrefFor(slug) : "/contact";
}
