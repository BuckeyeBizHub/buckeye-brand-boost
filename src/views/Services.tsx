import Link from "next/link";
import { CATALOG, catalogItem } from "@/content/catalog";
import { PRICES, formatPrice } from "@/content/prices";
import { breadcrumbLd } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { CtaBand, Crumbs, HowItWorks } from "@/components/site/blocks";
import { H2, Photo, WRAP } from "@/components/site/product";
import { JsonLd } from "@/components/site/ui";

// The picture for each group. The rest of the group is a plain list, so the
// whole page can be read in one pass.
const PICTURE: Record<string, { src: string; alt: string }> = {
  trucks: { src: "/photos/diy/truck.jpg", alt: "A white work truck with the North Fork Plumbing logo and phone number on the door" },
  doors: { src: "/photos/diy/sd.jpg", alt: "White store hours going on a bakery door by hand" },
  banners: { src: "/assets/tents-table-throws-bar-rails.jpg", alt: "Outdoor event booth with black and red Buckeye Biz Hub tents, a printed table throw and retractable banners" },
  signs: { src: "/assets/industry-realestate.jpg", alt: "Blue Open House sign with a white arrow in front of a house" },
  cards: { src: "/assets/business-cards-letterhead-stack.jpg", alt: "Stacks of white business cards printed with a red Ohio-shaped Buckeye Biz Hub logo" },
  mailers: { src: "/assets/gallery/direct-mail-deli-postcard.jpg", alt: "Row of curbside mailboxes with a postcard sticking out of the open one" },
  shirts: { src: "/assets/apparel-jackets-outerwear.jpg", alt: "Navy and red work jackets on a rack, the front one with an orange stitched chest logo" },
  stickers: { src: "/assets/decal-opt-hardhat.jpg", alt: "White hard hat with a round red logo sticker, next to safety glasses and a tape measure" },
  promo: { src: "/assets/promo-giveaways-pens-keychains.jpg", alt: "Stress balls, pens and keychains printed North Fork Plumbing on a white table" },
};

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Printing", path: "/services" }])} />
      <section className={cn(WRAP, "pb-9 pt-7 md:pb-12 md:pt-10")}>
        <Crumbs items={[{ name: "Home", href: "/" }, { name: "Printing" }]} />
        <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)]">Everything we print</h1>
        <p className="mt-6 max-w-[56ch] text-[1.2rem] leading-relaxed text-body">
          Truck decals to table covers. Pick what you need, or call and describe it. One team from the proof to the delivery.
          We ship anywhere in the US.
        </p>
        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[1.05rem] font-semibold">
          {CATALOG.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
                {g.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className={cn(WRAP, "pb-14 md:pb-20")}>
        {CATALOG.map((g, i) => (
          <section key={g.id} id={g.id} className="grid gap-x-14 gap-y-7 border-t-[3px] border-ink py-9 md:grid-cols-[1fr_1.45fr] md:py-12">
            <div>
              <h2 className={H2}>{g.label}</h2>
              <p className="mt-4 max-w-[38ch] text-[1.08rem] text-body">{g.note}</p>
              <Photo img={PICTURE[g.id]} sizes="(min-width: 768px) 38vw, 100vw" eager={i === 0} className="mt-6 aspect-[3/2]" />
            </div>
            <ul className="border-b border-ink/40 md:self-start">
              {g.slugs.map(catalogItem).map((p) => (
                <li key={p.href} className="border-t border-ink/40 first:border-t-0 md:first:border-t">
                  <Link href={p.href} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-5 py-3.5 no-underline">
                    <span className="font-display text-[1.3rem] leading-tight group-hover:text-brand">{p.name}</span>
                    <span className="whitespace-nowrap text-[1rem] font-bold text-brand">{p.prices?.[0] ? `from ${formatPrice(PRICES[p.prices[0]])}` : "Get a price"}</span>
                    <span className="col-span-2 mt-1 text-[1rem] text-body">{p.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="border-t-[3px] border-ink pt-6 text-body">
          Need a full wrap on a van or a truck?{" "}
          <Link href="/vehicle-wraps" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">
            Send photos and we&apos;ll price it.
          </Link>
        </p>
      </div>
      <HowItWorks />
      <CtaBand />
    </>
  );
}
