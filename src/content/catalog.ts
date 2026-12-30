// Single index of every product and industry page. The [slug] route, the
// menus, the sitemap and the pricing page all read from here.
import type { IndustryPage, ProductGroup, ProductPage } from "./types";
import { LABEL_PAGES } from "./products/labels";
import { SIGN_PAGES } from "./products/signs";
import { PRINT_PAGES } from "./products/print";
import { VEHICLE_PAGES } from "./products/vehicles";
import { RIDE_PAGES } from "./products/rides";
import { WINDOW_PAGES } from "./products/windows";
import { APPAREL_PAGES } from "./products/apparel";
import { GEAR_PAGES } from "./products/gear";
import { MORE_PAGES } from "./products/more";
import { INDUSTRY_PAGES } from "./industries";

export const PRODUCTS: ProductPage[] = [
  ...LABEL_PAGES,
  ...RIDE_PAGES,
  ...WINDOW_PAGES,
  ...SIGN_PAGES,
  ...PRINT_PAGES,
  ...VEHICLE_PAGES,
  ...APPAREL_PAGES,
  ...GEAR_PAGES,
  ...MORE_PAGES,
];

export const INDUSTRIES: IndustryPage[] = INDUSTRY_PAGES;

const productMap = new Map(PRODUCTS.map((p) => [p.slug, p]));
const industryMap = new Map(INDUSTRIES.map((p) => [p.slug, p]));

export function getProduct(slug: string): ProductPage | undefined {
  return productMap.get(slug);
}

export function getIndustry(slug: string): IndustryPage | undefined {
  return industryMap.get(slug);
}

// ---------------------------------------------------------------- the full list, in order

export interface CatalogGroup {
  id: string;
  label: string;
  /** One line under the heading on /services. */
  note: string;
  /** Page slugs, in order. "diy-decal-kits" is its own page, the rest come from PRODUCTS. */
  slugs: string[];
}

/** The order for /services, /pricing and the footer. A test checks that every product page is in here once. */
export const CATALOG: CatalogGroup[] = [
  {
    id: "trucks",
    label: "Vehicle decals",
    note: "Put them on yourself, or have us put them on around Columbus.",
    slugs: ["diy-decal-kits", "vehicle-lettering", "fleet-decals", "trailer-decals", "boat-lettering", "golf-cart-decals", "car-magnets"],
  },
  {
    id: "doors",
    label: "Doors, windows and walls",
    note: "Name, phone and hours on the glass, frosted film, see-through film and sale clings. Then walls and floors.",
    slugs: ["window-graphics", "frosted-window-film", "window-perf", "window-clings", "wall-and-floor-graphics", "custom-wallpaper"],
  },
  {
    id: "banners",
    label: "Banners, tents and displays",
    note: "For a fence, a curb, a field or a booth.",
    slugs: ["banners-and-flags", "event-tents", "custom-table-covers", "trade-show-displays"],
  },
  {
    id: "signs",
    label: "Signs",
    note: "For a yard, a wall, a sidewalk or a parking lot.",
    slugs: ["yard-signs-and-signage", "aluminum-signs", "office-door-signs", "a-frame-signs", "safety-and-parking-signs", "canvas-and-wall-art"],
  },
  {
    id: "cards",
    label: "Cards and forms",
    note: "The paper your business runs on.",
    slugs: [
      "business-printing",
      "business-cards-printing",
      "carbonless-forms",
      "letterhead-and-envelopes",
      "presentation-folders",
      "rack-cards",
      "menus-and-table-tents",
      "catalogs-and-booklets",
      "poster-printing",
      "greeting-cards",
      "plastic-cards",
      "raffle-and-event-tickets",
    ],
  },
  {
    id: "mailers",
    label: "Mailers and handouts",
    note: "For the mailbox, the doorknob and the front counter.",
    slugs: ["eddm-postcards", "postcards", "door-hangers", "flyers-and-brochures"],
  },
  {
    id: "shirts",
    label: "Shirts and hats",
    note: "For the crew, the office and the team.",
    slugs: [
      "custom-apparel",
      "custom-t-shirts",
      "custom-polos",
      "custom-hats",
      "custom-hoodies-and-pullovers",
      "custom-jackets",
      "screen-printing",
      "embroidery",
      "dtf-printing",
      "team-stores",
    ],
  },
  {
    id: "stickers",
    label: "Stickers and labels",
    note: "For equipment, hard hats, boxes and products.",
    slugs: ["decals-and-stickers", "custom-labels", "packaging", "hang-tags"],
  },
  {
    id: "promo",
    label: "Promo",
    note: "Things people keep, and everything at once when the logo changes.",
    slugs: ["promotional-products", "magnets-and-calendars", "custom-coasters", "full-rebrand-kits"],
  },
];

/** Pages kept out of the list above: the one small wrap link, and David's other work. */
export const OUTSIDE_CATALOG = ["vehicle-wraps", "website-design", "local-seo", "business-consulting"];

export const catalogGroupOf = (slug: string) => CATALOG.find((g) => g.slugs.includes(slug));

/** Menu name, link and one line for any slug in CATALOG. */
export function catalogItem(slug: string) {
  if (slug === "diy-decal-kits") {
    return {
      href: "/diy-decal-kits",
      name: "Truck and door decal kits",
      text: "Decals with the tools, a practice piece and a card for every step.",
      img: { src: "/photos/diy/t1.jpg", alt: "A truck door decal kit laid out on a green cutting mat" },
      prices: ["kit-truck-doors"] as ProductPage["prices"],
      art: undefined as ProductPage["art"],
    };
  }
  const p = productMap.get(slug)!;
  return { href: `/${p.slug}`, name: p.navLabel, text: p.blurb, img: p.hero, prices: p.prices, art: p.art };
}

export function productsInGroup(group: ProductGroup): ProductPage[] {
  return PRODUCTS.filter((p) => p.group === group);
}
