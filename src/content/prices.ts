// Starting prices shown on the site. Approved by David on Oct 8, 2026
// (target 25 to 40% margin, low end of the market). Change a number here and
// every page that shows it updates: product pages, the pricing page and the
// structured data Google reads.
//
// Wraps are price only: people send photos and get a price back. No wrap prices
// on the site. No bids, no negotiating, no arranging installers.
//
// Never put vendor names or costs in this file. It ships to the browser.

export type PriceKey =
  | "business-cards"
  | "postcards"
  | "flyers"
  | "door-hangers"
  | "roll-labels"
  | "vinyl-decals"
  | "car-magnets"
  | "car-magnets-24"
  | "car-magnets-large"
  | "vinyl-banner"
  | "yard-signs"
  | "retractable-banner"
  | "aluminum-sign"
  | "door-lettering"
  | "window-lettering"
  | "embroidered-polos"
  | "screen-printed-tees"
  | "door-basic"
  | "kit-truck-doors"
  | "kit-truck-doors-large"
  | "kit-usdot"
  | "kit-shop-door"
  | "kit-shop-door-color"
  | "kit-new-hours"
  | "kit-fleet-5"
  | "shop-door-color-installed"
  | "trailer-pair"
  | "boat-name"
  | "boat-business"
  | "perf-truck"
  | "perf-van"
  | "perf-storefront"
  | "cling"
  | "cling-5"
  | "table-throw-6"
  | "table-throw-8"
  | "table-stretch-6"
  | "table-stretch-8"
  | "table-fitted-6"
  | "table-fitted-8"
  | "table-runner"
  | "usdot-pair"
  | "usdot-pair-3"
  | "name-plates-4"
  | "acrylic-sign";

export interface StartingPrice {
  /** What you get, with the quantity. Shown as the headline. */
  item: string;
  /** The spec the price is for. */
  spec: string;
  /** Starting price in whole dollars. */
  from: number;
  /** "each" for per-piece prices; omitted for a whole order. */
  per?: "each";
  /** Quantity the price applies to, for structured data. */
  quantity: number;
  /** True when the price includes installation. */
  installed?: boolean;
}

export const PRICES: Record<PriceKey, StartingPrice> = {
  "business-cards": {
    item: "500 business cards",
    spec: "3.5 x 2, 14pt, full color both sides",
    from: 29,
    quantity: 500,
  },
  postcards: {
    item: "500 postcards",
    spec: "4 x 6, 14pt, full color both sides",
    from: 55,
    quantity: 500,
  },
  flyers: {
    item: "500 flyers",
    spec: "8.5 x 11, 100lb gloss, full color both sides",
    from: 119,
    quantity: 500,
  },
  "door-hangers": {
    item: "500 door hangers",
    spec: "4.25 x 11, 14pt, full color both sides, hole and slit",
    from: 179,
    quantity: 500,
  },
  "roll-labels": {
    item: "1,000 roll labels",
    spec: "2 x 2, white BOPP, laminated",
    from: 179,
    quantity: 1000,
  },
  "vinyl-decals": {
    item: "100 vinyl decals",
    spec: "3 x 3, cut to shape, outdoor vinyl",
    from: 85,
    quantity: 100,
  },
  "car-magnets": {
    item: "Car magnets, pair",
    spec: "12 x 18, 30 mil, rounded corners, shipping included",
    from: 49,
    quantity: 2,
  },
  "car-magnets-24": {
    item: "Car magnets, longer pair",
    spec: "12 x 24, 30 mil, rounded corners, shipping included",
    from: 59,
    quantity: 2,
  },
  "car-magnets-large": {
    item: "Car magnets, large pair",
    spec: "18 x 24, 30 mil, rounded corners, shipping included",
    from: 75,
    quantity: 2,
  },
  "vinyl-banner": {
    item: "Vinyl banner",
    spec: "3 x 6 ft, 13oz, hemmed with grommets",
    from: 39,
    quantity: 1,
  },
  "yard-signs": {
    item: "10 yard signs",
    spec: "18 x 24, 4mm coroplast, both sides, with H-stakes",
    from: 95,
    quantity: 10,
  },
  "retractable-banner": {
    item: "Retractable banner",
    spec: "33 x 81, stand and print included",
    from: 129,
    quantity: 1,
  },
  "aluminum-sign": {
    item: "Aluminum sign",
    spec: "12 x 18, 3mm, full color",
    from: 35,
    quantity: 1,
  },
  "door-lettering": {
    item: "Truck or van door lettering",
    spec: "Both doors, name, phone and logo, cut vinyl, installed",
    from: 249,
    quantity: 1,
    installed: true,
  },
  "window-lettering": {
    item: "Storefront hours and logo lettering",
    spec: "One door or window, cut vinyl, installed",
    from: 149,
    quantity: 1,
    installed: true,
  },
  "embroidered-polos": {
    item: "Embroidered polos",
    spec: "Left chest logo, 12 minimum",
    from: 29,
    per: "each",
    quantity: 12,
  },
  "screen-printed-tees": {
    item: "Screen printed T-shirts",
    spec: "1 color front, 24 minimum",
    from: 14,
    per: "each",
    quantity: 24,
  },
  // DIY decal kits: you put them on. Approved by David on Dec 28, 2026.
  "door-basic": {
    item: "Basic door decals, pair",
    spec: "24 x 12 in, each door, printed in full color, one piece, no tools",
    from: 50,
    quantity: 2,
  },
  "kit-truck-doors": {
    item: "Deluxe truck door kit",
    spec: "20 x 10 in, each door, one color, tools and step cards",
    from: 99,
    quantity: 1,
  },
  "kit-truck-doors-large": {
    item: "Deluxe truck door kit, larger",
    spec: "24 x 14 in, each door, one color, tools and step cards",
    from: 125,
    quantity: 1,
  },
  "kit-usdot": {
    item: "USDOT number add-on",
    spec: "Both sides, added to a truck door kit",
    from: 27,
    quantity: 1,
  },
  "kit-shop-door": {
    item: "Shop door decal kit",
    spec: "Logo, phone and hours, one color, tools and step cards",
    from: 99,
    quantity: 1,
  },
  "kit-shop-door-color": {
    item: "Shop door decal kit, full color",
    spec: "Full-color logo, white hours, tools and step cards",
    from: 139,
    quantity: 1,
  },
  "kit-new-hours": {
    item: "New hours decal",
    spec: "Hours only, when your schedule changes, no tools",
    from: 55,
    quantity: 1,
  },
  "kit-fleet-5": {
    item: "Fleet decal kit, 5 trucks",
    spec: "Both doors, USDOT and unit numbers, one color",
    from: 645,
    quantity: 5,
  },
  "shop-door-color-installed": {
    item: "Full-color shop door lettering",
    spec: "Full-color logo, white hours, installed",
    from: 199,
    quantity: 1,
    installed: true,
  },
  // From David's price sheet of Dec 29, 2026. Shipping is extra on all of them.
  "trailer-pair": {
    item: "Trailer decals, pair",
    spec: "48 x 24 in, each side, full color, no tools, for smooth flat sides",
    from: 85,
    quantity: 2,
  },
  "boat-name": {
    item: "Boat name decal",
    spec: "36 x 12 in, full color, one piece, cut around the outside",
    from: 45,
    quantity: 1,
  },
  "boat-business": {
    item: "Business decals for a boat, pair",
    spec: "48 x 18 in, one for each side, full color",
    from: 120,
    quantity: 2,
  },
  "perf-truck": {
    item: "Window perf, pickup back glass",
    spec: "66 x 20 in, full color, clear layer on top",
    from: 90,
    quantity: 1,
  },
  "perf-van": {
    item: "Window perf, van back doors",
    spec: "Two pieces, 24 x 20 in, full color, clear layer on top",
    from: 70,
    quantity: 2,
  },
  "perf-storefront": {
    item: "Window perf, one shop window",
    spec: "36 x 60 in, full color, clear layer on top",
    from: 110,
    quantity: 1,
  },
  cling: {
    item: "Window cling",
    spec: "One, 24 x 18 in, full color",
    from: 40,
    quantity: 1,
  },
  "cling-5": {
    item: "5 window clings",
    spec: "24 x 18 in, full color",
    from: 85,
    quantity: 5,
  },
  // Table covers and USDOT numbers ordered alone. David, Dec 29, 2026. Shipping is extra.
  "table-throw-6": {
    item: "Table throw, 6 ft",
    spec: "Draped, open back, printed with your logo",
    from: 230,
    quantity: 1,
  },
  "table-throw-8": {
    item: "Table throw, 8 ft",
    spec: "Draped, open back, printed with your logo",
    from: 285,
    quantity: 1,
  },
  "table-stretch-6": {
    item: "Stretch table cover, 6 ft",
    spec: "Snug fabric that hooks under the legs, printed with your logo",
    from: 315,
    quantity: 1,
  },
  "table-stretch-8": {
    item: "Stretch table cover, 8 ft",
    spec: "Snug fabric that hooks under the legs, printed with your logo",
    from: 350,
    quantity: 1,
  },
  "table-fitted-6": {
    item: "Fitted table cover, 6 ft",
    spec: "Square corners, all four sides, printed with your logo",
    from: 335,
    quantity: 1,
  },
  "table-fitted-8": {
    item: "Fitted table cover, 8 ft",
    spec: "Square corners, all four sides, printed with your logo",
    from: 370,
    quantity: 1,
  },
  "table-runner": {
    item: "Table runner",
    spec: "24 x 90 in, printed with your logo",
    from: 65,
    quantity: 1,
  },
  "usdot-pair": {
    item: "USDOT numbers, pair",
    spec: "Legal name over the number, 2 in letters, one color, no tools",
    from: 40,
    quantity: 2,
  },
  "usdot-pair-3": {
    item: "USDOT numbers, pair, larger",
    spec: "Legal name over the number, 3 in letters, one color, no tools",
    from: 65,
    quantity: 2,
  },
  "name-plates-4": {
    item: "Office name plates, set of 4",
    spec: "12 x 3 in, glossy acrylic, a name and a title on each",
    from: 45,
    quantity: 4,
  },
  "acrylic-sign": {
    item: "Acrylic sign",
    spec: "14 x 10 in, full color, with four standoffs",
    from: 65,
    quantity: 1,
  },
};

export function formatPrice(p: StartingPrice): string {
  const n = p.from >= 1000 ? p.from.toLocaleString("en-US") : String(p.from);
  return `$${n}${p.per === "each" ? " each" : ""}`;
}
