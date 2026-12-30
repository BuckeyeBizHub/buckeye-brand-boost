import Link from "next/link";
import { CATALOG, catalogItem, getProduct } from "@/content/catalog";
import { PRICES, formatPrice, type PriceKey } from "@/content/prices";
import { quoteHref, quoteHrefFor } from "@/content/quote";
import { breadcrumbLd, faqLd } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { CtaBand, Crumbs } from "@/components/site/blocks";
import { Questions, WRAP } from "@/components/site/product";
import { JsonLd } from "@/components/site/ui";

/** Prices by group, in the same order as /services. Anything in the group without one says "Get a price". */
const KEYS: Record<string, [PriceKey, string][]> = {
  trucks: [
    ["door-basic", "/diy-decal-kits"],
    ["kit-truck-doors", "/diy-decal-kits"],
    ["kit-truck-doors-large", "/diy-decal-kits"],
    ["kit-usdot", "/vehicle-lettering"],
    ["usdot-pair", "/vehicle-lettering"],
    ["usdot-pair-3", "/vehicle-lettering"],
    ["kit-fleet-5", "/fleet-decals"],
    ["trailer-pair", "/trailer-decals"],
    ["boat-name", "/boat-lettering"],
    ["boat-business", "/boat-lettering"],
    ["car-magnets", "/car-magnets"],
    ["car-magnets-24", "/car-magnets"],
    ["car-magnets-large", "/car-magnets"],
    ["door-lettering", "/vehicle-lettering"],
  ],
  doors: [
    ["kit-shop-door", "/diy-decal-kits"],
    ["kit-shop-door-color", "/diy-decal-kits"],
    ["kit-new-hours", "/window-graphics"],
    ["window-lettering", "/window-graphics"],
    ["shop-door-color-installed", "/window-graphics"],
    ["perf-truck", "/window-perf"],
    ["perf-van", "/window-perf"],
    ["perf-storefront", "/window-perf"],
    ["cling", "/window-clings"],
    ["cling-5", "/window-clings"],
  ],
  banners: [
    ["vinyl-banner", "/banners-and-flags"],
    ["retractable-banner", "/trade-show-displays"],
    ["table-throw-6", "/custom-table-covers"],
    ["table-throw-8", "/custom-table-covers"],
    ["table-stretch-6", "/custom-table-covers"],
    ["table-stretch-8", "/custom-table-covers"],
    ["table-fitted-6", "/custom-table-covers"],
    ["table-fitted-8", "/custom-table-covers"],
    ["table-runner", "/custom-table-covers"],
  ],
  signs: [
    ["yard-signs", "/yard-signs-and-signage"],
    ["aluminum-sign", "/aluminum-signs"],
    ["acrylic-sign", "/office-door-signs"],
    ["name-plates-4", "/office-door-signs"],
  ],
  cards: [["business-cards", "/business-cards-printing"]],
  mailers: [
    ["postcards", "/postcards"],
    ["flyers", "/flyers-and-brochures"],
    ["door-hangers", "/door-hangers"],
  ],
  shirts: [
    ["screen-printed-tees", "/custom-t-shirts"],
    ["embroidered-polos", "/custom-polos"],
  ],
  stickers: [
    ["vinyl-decals", "/decals-and-stickers"],
    ["roll-labels", "/custom-labels"],
  ],
  promo: [],
};
const HUB_PAGES = new Set(["business-printing", "custom-apparel", "screen-printing", "embroidery"]);

const FAQS = [
  {
    q: "Are these the final prices?",
    a: "They're where each job starts, for the spec listed. Shipping and sales tax are extra, except on car magnets, where shipping is included. Your quote comes back within 24 hours with your exact size, quantity and finish.",
  },
  {
    q: "Why do bigger orders cost less per piece?",
    a: "Setup is the same whether you print 100 or 5,000. Spread over more pieces, each one costs less. Small first orders are welcome, so try a few and reorder bigger when it works.",
  },
  {
    q: "Is design included?",
    a: "Layout and setup are free on your first order. Logo design is priced separately. Send your logo and what you want on it. If you already have a print-ready file, even better.",
  },
  {
    q: "Do prices include installation?",
    a: "Only the ones marked installed, and those are around Columbus. Everything else ships anywhere in the US. Decal kits come with the tools and step cards.",
  },
];

export default function Pricing() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]), faqLd(FAQS)]} />
      <section className={cn(WRAP, "pb-9 pt-7 md:pb-12 md:pt-10")}>
        <Crumbs items={[{ name: "Home", href: "/" }, { name: "Pricing" }]} />
        <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)]">What things cost to start</h1>
        <p className="mt-6 max-w-[58ch] text-[1.2rem] leading-relaxed text-body">
          Real starting numbers, so you know before you call. Your exact price comes back within 24 hours. Layout and
          setup are free on your first order. Logo design is priced separately.
        </p>
      </section>

      <div className={cn(WRAP, "pb-14 md:pb-20")}>
        {CATALOG.map((g) => {
          const rows = KEYS[g.id];
          const priced = new Set(rows.map(([, href]) => href));
          const ask = g.slugs.filter((s) => s !== "diy-decal-kits" && !HUB_PAGES.has(s) && !priced.has(`/${s}`) && getProduct(s));
          return (
            <section key={g.id} id={g.id} className="grid gap-x-14 gap-y-5 border-t-[3px] border-ink py-8 md:grid-cols-[1fr_2.1fr] md:py-10">
              <h2 className="text-[clamp(1.7rem,3vw,2.4rem)]">{g.label}</h2>
              <ul>
                {rows.map(([k, href]) => (
                  <li key={k} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-ink/40 pb-3.5 pt-3.5 first:pt-0">
                    <span>
                      <Link href={href} className="text-[1.2rem] font-bold leading-tight no-underline hover:text-brand">
                        {PRICES[k].item}
                      </Link>
                      <span className="mt-0.5 block text-[0.98rem] text-muted-foreground">{PRICES[k].spec}</span>
                    </span>
                    <span className="whitespace-nowrap font-bold text-brand">
                      from <span className="font-display text-[1.75rem] leading-none">{formatPrice(PRICES[k])}</span>
                    </span>
                  </li>
                ))}
                {ask.map((s) => {
                  const p = catalogItem(s);
                  return (
                    <li key={s} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-ink/40 pb-3.5 pt-3.5 first:pt-0">
                      <Link href={p.href} className="text-[1.2rem] font-bold leading-tight no-underline hover:text-brand">
                        {p.name}
                      </Link>
                      {p.prices?.length ? (
                        <span className="whitespace-nowrap font-bold text-brand">
                          from <span className="font-display text-[1.75rem] leading-none">{formatPrice(PRICES[p.prices[0]])}</span>
                        </span>
                      ) : (
                        <Link href={quoteHrefFor(s)} className="whitespace-nowrap font-bold text-brand underline underline-offset-4">
                          Get a price
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        <p className="border-t-[3px] border-ink pt-6 text-body">
          Full vehicle wraps aren&apos;t on this list.{" "}
          <Link href={quoteHref("wrap", "page-vehicle-wraps")} className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">
            Send photos and we&apos;ll price yours.
          </Link>
        </p>
      </div>

      <section className="bg-cream">
        <div className={cn(WRAP, "py-14 md:py-20")}>
          <Questions title="About these prices" faqs={FAQS} />
        </div>
      </section>

      <CtaBand title="Not on the list?" body="Tell us the size and how many. We'll price it within 24 hours." />
    </>
  );
}
