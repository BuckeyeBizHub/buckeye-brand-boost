import Link from "next/link";
import type { IndustryFirst, IndustryPage } from "@/content/types";
import { PRICES, formatPrice } from "@/content/prices";
import { quoteHrefForIndustry } from "@/content/quote";
import { INSTALLS, SHIPS } from "@/content/area";
import { breadcrumbLd, faqLd } from "@/lib/schema";
import { cn } from "@/lib/utils";
import TryName from "@/components/diy/TryName";
import { Crumbs } from "@/components/site/blocks";
import { Band, H2, Photo, Questions, Reading, WRAP } from "@/components/site/product";
import { ButtonLink, JsonLd, PHONE_DISPLAY, PHONE_HREF } from "@/components/site/ui";

function Pic({ f, ratio, eager }: { f: IndustryFirst; ratio: string; eager?: boolean }) {
  return f.art ? (
    <TryName art={f.art} sample={f.sample} tag={f.tag} input={false} className={cn("[&_.tn]:h-full [&_svg]:absolute [&_svg]:inset-0", ratio)} />
  ) : (
    <Photo img={f.image!} sizes="(min-width: 768px) 60vw, 100vw" eager={eager} className={ratio} />
  );
}

function Words({ f, big }: { f: IndustryFirst; big?: boolean }) {
  return (
    <div>
      <h2 className={cn(big ? "text-[clamp(1.8rem,3.6vw,2.9rem)]" : "text-[clamp(1.55rem,2.5vw,2.05rem)]", "underline decoration-brand decoration-[3px] underline-offset-[7px] group-hover:text-brand")}>{f.name}</h2>
      <p className="mt-4 max-w-[44ch] text-[1.1rem] text-body">{f.text}</p>
      {f.price && (
        <p className="mt-2 text-[1.1rem] font-bold text-brand">
          {PRICES[f.price].item}, from {formatPrice(PRICES[f.price])}
        </p>
      )}
    </div>
  );
}

/** The first three things this trade orders, laid out four different ways. */
function First({ page }: { page: IndustryPage }) {
  const [a, b, c] = page.first;
  const link = "group block no-underline";
  if (page.look === "trade") {
    return (
      <div className={cn(WRAP, "pb-14 md:pb-20")}>
        {[a, b, c].map((f, i) => (
          <Link key={f.name} href={f.href} className={cn(link, "grid gap-x-12 gap-y-5 border-t-[3px] border-ink py-7 md:items-center", i % 2 ? "md:grid-cols-[1fr_1.5fr]" : "md:grid-cols-[1.5fr_1fr]")}>
            <div className={cn(i % 2 === 1 && "md:order-2")}>
              <Pic f={f} ratio="relative aspect-[16/10]" eager={i === 0} />
            </div>
            <Words f={f} big />
          </Link>
        ))}
      </div>
    );
  }
  if (page.look === "wide") {
    return (
      <div className="pb-14 md:pb-20">
        <Link href={a.href} className={link}>
          <Pic f={a} ratio="relative aspect-[4/3] md:aspect-[21/9]" eager />
          <div className={cn(WRAP, "py-7")}>
            <Words f={a} big />
          </div>
        </Link>
        <div className={cn(WRAP, "grid gap-x-9 gap-y-10 md:grid-cols-2")}>
          {[b, c].map((f) => (
            <Link key={f.name} href={f.href} className={cn(link, "border-t-[3px] border-ink pt-6")}>
              <Pic f={f} ratio="relative mb-5 aspect-[3/2]" />
              <Words f={f} />
            </Link>
          ))}
        </div>
      </div>
    );
  }
  if (page.look === "split") {
    return (
      <div className={cn(WRAP, "grid gap-x-9 gap-y-10 pb-14 md:grid-cols-[1.35fr_1fr] md:pb-20")}>
        <Link href={a.href} className={cn(link, "md:row-span-2")}>
          <Pic f={a} ratio="relative mb-5 aspect-[4/3] md:aspect-[4/5]" eager />
          <Words f={a} big />
        </Link>
        {[b, c].map((f) => (
          <Link key={f.name} href={f.href} className={link}>
            <Pic f={f} ratio="relative mb-5 aspect-[3/2]" />
            <Words f={f} />
          </Link>
        ))}
      </div>
    );
  }
  return (
    <div className={cn(WRAP, "grid gap-x-7 gap-y-10 pb-14 md:grid-cols-3 md:pb-20")}>
      {[a, b, c].map((f, i) => (
        <Link key={f.name} href={f.href} className={link}>
          <Pic f={f} ratio="relative mb-5 aspect-[4/3] md:aspect-[4/5]" eager={i === 0} />
          <Words f={f} />
        </Link>
      ))}
    </div>
  );
}

export default function IndustryPageView({ page }: { page: IndustryPage }) {
  const path = `/${page.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: page.navLabel, path },
  ];
  const office = page.look === "office";
  return (
    <>
      <JsonLd data={[faqLd(page.faqs), breadcrumbLd(crumbs)]} />
      <section className={cn(WRAP, "pb-9 pt-7 md:pb-12 md:pt-10")}>
        <Crumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />
        <h1 className="max-w-[20ch] text-[clamp(2.3rem,5.2vw,4.4rem)] md:max-w-none">{page.h1}</h1>
        <p className="mt-6 max-w-[54ch] text-[1.2rem] leading-relaxed text-body">{page.lede}</p>
        <p className="mt-4 max-w-[54ch] font-semibold">
          {SHIPS} {INSTALLS}
        </p>
      </section>

      <First page={page} />

      <Band tone={office ? "white" : "grey"} rule={office}>
        <div className="grid gap-x-16 gap-y-8 md:grid-cols-[1fr_1.7fr]">
          <h2 className={H2}>{page.restTitle}</h2>
          <ul className="border-b-[3px] border-ink">
            {page.rest.map(([name, text, href]) => (
              <li key={name} className="grid gap-x-8 gap-y-1 border-t-[3px] border-ink py-4 sm:grid-cols-[1fr_1.3fr] sm:items-baseline">
                <Link href={href} className="font-display text-[1.35rem] leading-tight underline decoration-brand decoration-[3px] underline-offset-[5px] hover:text-brand">
                  {name}
                </Link>
                <span className="text-[1.05rem] text-body">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      {page.sections.length > 0 && (
        <Band>
          <Reading sections={page.sections} />
        </Band>
      )}

      {page.prices && (
        <Band tone="green">
          <h2 className={cn(H2, "mb-8")}>Where the prices start</h2>
          <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {page.prices.map((k) => (
              <div key={k} className="border-t-[3px] border-white pt-4">
                <dt className="font-bold leading-tight">{PRICES[k].item}</dt>
                <dd>
                  <span className="mt-2 block font-display text-[2.3rem] leading-none">{formatPrice(PRICES[k])}</span>
                  <span className="mt-2 block text-[0.95rem] leading-snug">{PRICES[k].spec}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Band>
      )}

      <Band>
        <Questions title={`What ${page.navLabel.toLowerCase()} ask us`} faqs={page.faqs} />
      </Band>

      <section className={office ? "bg-cream" : "bg-ink text-white"}>
        <div className={cn(WRAP, "grid gap-8 py-14 md:grid-cols-[1.5fr_1fr] md:items-end md:py-20")}>
          <div>
            <h2 className="text-[clamp(2.1rem,4.8vw,3.7rem)]">{page.ending.title}</h2>
            <p className="mt-5 max-w-[52ch] text-[1.15rem]">{page.ending.body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <ButtonLink href={quoteHrefForIndustry(page.slug)}>Get a price</ButtonLink>
            <ButtonLink href={PHONE_HREF} variant={office ? "outline" : "ghost-light"}>
              {PHONE_DISPLAY}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
