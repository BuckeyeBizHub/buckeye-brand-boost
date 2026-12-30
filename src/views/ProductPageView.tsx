import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { catalogGroupOf, catalogItem, getIndustry, getProduct } from "@/content/catalog";
import { ENDINGS } from "@/content/endings";
import { PRICES, formatPrice } from "@/content/prices";
import { quoteHrefFor } from "@/content/quote";
import type { GarmentStyle, Img, ProductLayout, ProductPage } from "@/content/types";
import { INSTALLED_TOO, INSTALLS, NOT_SHIPPED, SHIPS } from "@/content/area";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/schema";
import { cn } from "@/lib/utils";
import TryName from "@/components/diy/TryName";
import { Crumbs } from "@/components/site/blocks";
import { Band, Choose, H2, JobPhotos, OptionGrid, OptionLines, OptionRows, Photo, Questions, Reading, StartPrice, Steps, WRAP } from "@/components/site/product";
import { ButtonLink, JsonLd, PHONE_DISPLAY, PHONE_HREF, WithLinks } from "@/components/site/ui";

type Part = "options" | "jobs" | "how" | "choose" | "children" | "styles" | "send" | "reading" | "uses" | "faqs" | "also";

/** The order of the page, by type. Two types should never read like the same page. */
const ORDER: Record<ProductLayout, Part[]> = {
  decal: ["how", "jobs", "options", "choose", "send", "reading", "faqs", "also"],
  sign: ["options", "choose", "how", "reading", "send", "faqs", "also"],
  event: ["how", "options", "send", "choose", "reading", "faqs", "also"],
  paper: ["options", "how", "send", "choose", "reading", "faqs", "also"],
  mailer: ["how", "choose", "options", "reading", "send", "faqs", "also"],
  wear: ["options", "styles", "choose", "how", "send", "reading", "faqs", "also"],
  label: ["options", "jobs", "how", "choose", "reading", "send", "faqs", "also"],
  hub: ["options", "children", "how", "choose", "send", "reading", "faqs", "also"],
  plain: ["options", "reading", "uses", "faqs"],
};

/** Hubs with only a line or two of their own show the pages first. */
const CHILDREN_FIRST: Part[] = ["children", "options", "how", "choose", "send", "reading", "faqs", "also"];

const HUBS: Record<string, string> = { banners: "banners-and-flags", signs: "banners-and-flags", cards: "business-printing", mailers: "business-printing", shirts: "custom-apparel" };

function StyleGrid({ styles }: { styles: GarmentStyle[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-4">
      {styles.map((s) => (
        <li key={`${s.brand}-${s.style}`}>
          <img src={s.image.src} alt={s.image.alt} width={500} height={625} loading="lazy" decoding="async" className="h-auto w-full bg-white" />
          <h3 className="mt-3 text-[1.2rem] leading-tight">{s.name}</h3>
          <p className="mt-1 font-semibold text-muted-foreground">
            {s.brand} {s.style}
          </p>
          <p className="mt-1 text-body">{s.colors.join(", ")}</p>
        </li>
      ))}
    </ul>
  );
}

export function QuoteButtons({ slug, label = "Get a price" }: { slug: string; label?: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <ButtonLink href={quoteHrefFor(slug)}>{label}</ButtonLink>
      <ButtonLink href={PHONE_HREF} variant="outline">
        {PHONE_DISPLAY}
      </ButtonLink>
    </div>
  );
}

function Head({ page, layout, crumbs }: { page: ProductPage; layout: ProductLayout; crumbs: ReactNode }) {
  const price = page.prices?.[0];
  const h1 = <h1 className="text-[clamp(2.3rem,5.2vw,4.5rem)] [overflow-wrap:break-word]">{page.h1}</h1>;
  const lede = (
    <>
      {page.tagline && <p className="mb-4 text-[1.4rem] font-bold leading-tight">{page.tagline}</p>}
      <p className="max-w-[46ch] text-[1.18rem] leading-relaxed text-body">{page.lede}</p>
    </>
  );
  const buttons = (
    <>
      <QuoteButtons slug={page.slug} label="Get a price" />
      {!NOT_SHIPPED.includes(page.slug) && (
        <p className="mt-5 max-w-[46ch] font-semibold">
          {SHIPS}
          {INSTALLED_TOO.includes(page.slug) && ` ${INSTALLS}`}
        </p>
      )}
    </>
  );

  // Big picture across the page: the name on it, or a photo.
  if (page.art || page.wide || layout === "wear") {
    return (
      <>
        <section className={cn(WRAP, "pb-9 pt-7 md:pb-12 md:pt-10")}>
          {crumbs}
          {h1}
          <div className="mt-6 grid gap-x-14 gap-y-7 md:grid-cols-[1.5fr_1fr] md:items-end">
            <div>
              {lede}
              <div className="mt-7">{buttons}</div>
            </div>
            {price && <StartPrice k={price} className="border-t-[3px] border-ink pt-4 md:border-l-[3px] md:border-t-0 md:pl-7 md:pt-0" />}
          </div>
        </section>
        {page.art ? (
          <TryName art={page.art} className={cn("[&_.tn_svg]:md:h-[min(46vw,820px)]", page.art === "banner" ? "[&_.tn_svg]:h-[62vw]" : "[&_.tn_svg]:h-[80vw]")} />
        ) : (
          <Photo img={page.hero} sizes="100vw" eager className="aspect-[4/3] md:aspect-[21/9] md:max-h-[620px]" />
        )}
      </>
    );
  }
  // Photo beside the words. Paper pages put it on the left.
  const left = layout === "paper";
  return (
    <section className={cn(layout === "mailer" && "bg-cream")}>
      <div className={cn(WRAP, "grid gap-x-14 gap-y-8 pb-12 pt-7 md:items-center md:pb-16 md:pt-10", left ? "md:grid-cols-[1fr_1.15fr]" : "md:grid-cols-[1.2fr_1fr]")}>
        <div className={cn("md:col-span-2 -mb-4", !crumbs && "hidden")}>{crumbs}</div>
        <div className={cn(left && "md:order-2")}>
          {h1}
          <div className="mt-6">{lede}</div>
          {price && <StartPrice k={price} className="mt-7 border-t-[3px] border-ink pt-4" />}
          <div className="mt-8">{buttons}</div>
        </div>
        <Photo img={page.hero} sizes="(min-width: 768px) 45vw, 100vw" eager className={cn("aspect-[4/3]", layout === "sign" ? "md:aspect-square" : "md:aspect-[5/6] md:max-h-[640px]", left && "md:order-1")} />
      </div>
    </section>
  );
}

function SendList({ page, grey }: { page: ProductPage; grey?: boolean }) {
  const more = (page.prices ?? []).slice(1);
  return (
    <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
      <div>
        <h2 className={H2}>What to send us</h2>
        <ul className="mt-7 space-y-3 text-[1.12rem]">
          {page.send!.map((x) => (
            <li key={x} className="relative pl-7 before:absolute before:left-0 before:top-[0.55em] before:h-[3px] before:w-4 before:bg-brand">
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div className={cn("flex flex-col justify-between gap-7", more.length === 0 && "border-l-0 md:justify-end")}>
        {more.length > 0 && (
          <dl className="border-b-[3px] border-ink">
            {more.map((k) => (
              <div key={k} className="flex items-baseline justify-between gap-6 border-t-[3px] border-ink py-3.5">
                <dt>
                  <b className="block leading-tight">{PRICES[k].item}</b>
                  <span className="text-[0.95rem] text-muted-foreground">{PRICES[k].spec}</span>
                </dt>
                <dd className="whitespace-nowrap font-bold text-brand">from {formatPrice(PRICES[k])}</dd>
              </div>
            ))}
          </dl>
        )}
        <div>
          <p className="mb-5 max-w-[44ch]">
            You get a price back within 24 hours and a proof before we make anything.
            {page.group !== "vehicles" && " Layout and setup are free on your first order. Logo design is priced separately."}
          </p>
          <ButtonLink href={quoteHrefFor(page.slug)} variant={grey ? "ink" : "primary"}>
            Get a price
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

function Children({ page }: { page: ProductPage }) {
  return (
    <>
      {page.children!.map((g) => (
        <Band key={g.heading} rule>
          <h2 className={cn(H2, "mb-9")}>{g.heading}</h2>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {g.slugs.map(catalogItem).map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="group block no-underline">
                  {c.art ? (
                    <TryName art={c.art} input={false} className="relative aspect-[3/2] [&_.tn]:h-full [&_svg]:absolute [&_svg]:inset-0" />
                  ) : (
                    <Photo img={c.img} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="aspect-[3/2]" />
                  )}
                  <h3 className="mt-4 text-[1.5rem] underline decoration-brand decoration-[3px] underline-offset-[6px] group-hover:text-brand">{c.name}</h3>
                  <p className="mt-2.5 text-body">{c.text}</p>
                  {c.prices?.[0] && <p className="mt-1 font-bold text-brand">from {formatPrice(PRICES[c.prices[0]])}</p>}
                </Link>
              </li>
            ))}
          </ul>
        </Band>
      ))}
    </>
  );
}

/** "Roofers", "Contractors" and so on, as one plain sentence of links. */
function MadeFor({ slugs }: { slugs: string[] }) {
  const pages = slugs.map(getIndustry).filter((p) => p !== undefined);
  if (!pages.length) return null;
  return (
    <p className="mt-4 text-[1.05rem]">
      See what we make for{" "}
      {pages.map((p, i) => (
        <Fragment key={p.slug}>
          {i > 0 && (i === pages.length - 1 ? " and " : ", ")}
          <Link href={`/${p.slug}`} className="font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
            {p.navLabel.toLowerCase()}
          </Link>
        </Fragment>
      ))}
      .
    </p>
  );
}

function Ending({ page, layout }: { page: ProductPage; layout: ProductLayout }) {
  const e = ENDINGS[page.slug];
  const tone = { decal: "bg-brand text-white", sign: "bg-ink text-white", event: "bg-brand text-white", paper: "bg-cream text-ink", mailer: "bg-ink text-white", wear: "bg-cream text-ink", label: "bg-brand text-white", hub: "bg-ink text-white", plain: "bg-cream text-ink" }[layout];
  const light = !tone.includes("text-ink");
  return (
    <section className={tone}>
      <div className={cn(WRAP, "grid gap-8 py-14 md:grid-cols-[1.5fr_1fr] md:items-end md:py-20")}>
        <div>
          <h2 className="text-[clamp(2.1rem,4.8vw,3.7rem)]">{e.title}</h2>
          <p className="mt-5 max-w-[52ch] text-[1.15rem]">{e.body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
          <ButtonLink href={quoteHrefFor(page.slug)} variant={light ? "light" : "primary"}>
            Get a price
          </ButtonLink>
          <ButtonLink href={PHONE_HREF} variant={light ? "ghost-light" : "outline"}>
            {PHONE_DISPLAY}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

const HOW_TONE = { decal: "green", sign: "white", event: "ink", paper: "grey", mailer: "white", wear: "green", label: "green", hub: "green", plain: "white" } as const;
const HOW_LOOK = { decal: "big", sign: "side", event: "big", paper: "side", mailer: "line", wear: "line", label: "side", hub: "line", plain: "line" } as const;

export default function ProductPageView({ page }: { page: ProductPage }) {
  const layout = page.layout ?? "plain";
  const path = `/${page.slug}`;
  const group = catalogGroupOf(page.slug);
  const hub = group && HUBS[group.id] ? getProduct(HUBS[group.id]) : undefined;
  const crumbs = [
    { name: "Home", path: "/" },
    ...(hub && hub.slug !== page.slug ? [{ name: hub.navLabel, path: `/${hub.slug}` }] : []),
    { name: page.navLabel, path },
  ];

  const parts: Record<Part, ReactNode> = {
    options: page.options.length > 0 && (
      <Band key="options" rule={layout === "paper" || layout === "sign"}>
        <h2 className={cn(H2, "mb-9 max-w-3xl")}>{page.optionsTitle ?? "What's included"}</h2>
        {layout === "wear" || layout === "mailer" ? (
          <OptionGrid options={page.options} />
        ) : layout === "event" ? (
          <OptionGrid options={page.options} cols={2} />
        ) : layout === "plain" ? (
          <OptionLines options={page.options} />
        ) : (
          <OptionRows options={page.options} flip={layout === "sign" || layout === "label"} />
        )}
      </Band>
    ),
    jobs: page.jobs && page.jobs.length > 0 && (
      <Band key="jobs" tone="grey">
        <h2 className={cn(H2, "mb-9 max-w-3xl")}>Jobs we&apos;ve handled</h2>
        <JobPhotos jobs={page.jobs} />
      </Band>
    ),
    how: page.how && (
      <Band key="how" tone={HOW_TONE[layout]} rule={HOW_TONE[layout] === "white"}>
        <Steps how={page.how} look={HOW_LOOK[layout]} />
      </Band>
    ),
    choose: page.choose && (
      <Band key="choose" tone={layout === "decal" || layout === "sign" || layout === "mailer" || layout === "wear" ? "grey" : "white"} rule={!(layout === "decal" || layout === "sign" || layout === "mailer" || layout === "wear")}>
        <Choose choose={page.choose} look={layout === "sign" || layout === "wear" || layout === "event" ? "stack" : "table"} />
      </Band>
    ),
    children: page.children && <Children key="children" page={page} />,
    styles: page.styles && page.styles.length > 0 && (
      <Band key="styles" rule>
        <h2 className={cn(H2, "max-w-3xl")}>Styles people pick most</h2>
        <p className="mb-9 mt-4 max-w-[60ch] text-body">There are hundreds more. If you have a brand in mind, tell us and we&apos;ll find it.</p>
        <StyleGrid styles={page.styles} />
      </Band>
    ),
    send: page.send && (
      <Band key="send" tone={layout === "paper" || layout === "sign" || layout === "decal" ? "white" : "grey"} rule={layout === "paper" || layout === "sign" || layout === "decal"}>
        <SendList page={page} />
      </Band>
    ),
    reading: page.sections.length > 0 && (
      <Band key="reading">
        <Reading sections={page.sections} />
      </Band>
    ),
    uses: page.uses && (
      <Band key="uses" rule>
        <h2 className={cn(H2, "mb-8")}>Good for</h2>
        <ul className="grid gap-x-10 gap-y-3 text-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
          {page.uses.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </Band>
    ),
    faqs: page.faqs.length > 0 && (
      <Band key="faqs" rule>
        <Questions title={layout === "plain" ? `${page.navLabel}: common questions` : "Questions people ask"} faqs={page.faqs} />
      </Band>
    ),
    also: page.also && (
      <section key="also" className={cn(WRAP, "pb-14 md:pb-20")}>
        <div className="border-t-[3px] border-ink pt-6">
          <p className="max-w-[70ch] text-[1.15rem] leading-relaxed">
            <WithLinks text={page.also} />
          </p>
          <MadeFor slugs={page.industries ?? []} />
        </div>
      </section>
    ),
  };

  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: page.navLabel, description: page.metaDescription, path, serviceType: page.navLabel, image: page.hero.src, prices: page.prices, local: NOT_SHIPPED.includes(page.slug) }),
          faqLd(page.faqs),
          breadcrumbLd(crumbs),
        ]}
      />
      <Head page={page} layout={layout} crumbs={<Crumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />} />
      {(page.children && page.options.length < 3 ? CHILDREN_FIRST : ORDER[layout]).map((p) => parts[p])}
      <Ending page={page} layout={layout} />
    </>
  );
}
