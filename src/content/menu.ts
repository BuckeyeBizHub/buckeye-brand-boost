// The main menu. Built on the server from CATALOG, so a new product page shows
// up here by itself and the browser only gets names and links.
import { CATALOG, catalogItem } from "./catalog";
import { PRICES, formatPrice, type PriceKey } from "./prices";

export interface MenuPanel {
  id: string;
  label: string;
  groups: { label: string; items: { href: string; name: string }[] }[];
  /** The one picture in the panel. */
  feature: { href: string; name: string; price: string; img: string; alt: string };
}

const PANELS: { id: string; label: string; groups: string[]; feature: { href: string; name: string; price: PriceKey; img: string; alt: string } }[] = [
  {
    id: "decals", label: "Decals", groups: ["trucks", "doors", "stickers"],
    feature: { href: "/diy-decal-kits", name: "Truck door kits", price: "kit-truck-doors", img: "/photos/diy/menu-decals.jpg", alt: "A truck door decal kit with the tools and step cards" },
  },
  {
    id: "signs", label: "Signs", groups: ["banners", "signs"],
    feature: { href: "/banners-and-flags", name: "Banners, 3 x 6 ft", price: "vinyl-banner", img: "/photos/diy/menu-signs.jpg", alt: "A North Fork Plumbing banner tied to a fence" },
  },
  {
    id: "printing", label: "Printing", groups: ["cards", "mailers"],
    feature: { href: "/business-cards-printing", name: "500 business cards", price: "business-cards", img: "/photos/diy/menu-printing.jpg", alt: "A business card with the North Fork Plumbing logo" },
  },
  {
    id: "shirts", label: "Shirts", groups: ["shirts", "promo"],
    feature: { href: "/custom-t-shirts", name: "Printed tees", price: "screen-printed-tees", img: "/photos/diy/menu-shirts.jpg", alt: "A black work tee with the North Fork Plumbing logo" },
  },
];

export const MENU: MenuPanel[] = PANELS.map((p) => ({
  id: p.id,
  label: p.label,
  groups: p.groups.map((id) => {
    const g = CATALOG.find((x) => x.id === id)!;
    return { label: g.label, items: g.slugs.map((s) => ({ href: catalogItem(s).href, name: catalogItem(s).name })) };
  }),
  feature: { ...p.feature, price: formatPrice(PRICES[p.feature.price]) },
}));

/** On phones these sit under "More". On wide screens Prices and About are in the bar. */
export const MORE = [
  { label: "Prices", href: "/pricing" },
  { label: "By industry", href: "/industries" },
  { label: "Questions", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
