import Link from "next/link";
import { Check, Phone } from "lucide-react";
import { getProduct, GROUP_LABEL, GROUP_HUB } from "@/content/catalog";
import type { GarmentStyle, ProductPage } from "@/content/types";
import { ENDINGS } from "@/content/endings";
import { quoteHrefFor } from "@/content/quote";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/schema";
import {
  CtaBand,
  Crumbs,
  FaqList,
  LinkCards,
  PriceCards,
  PriceFootnote,
} from "@/components/site/blocks";
import { ButtonLink, Container, Eyebrow, JsonLd, Paragraphs, PHONE_DISPLAY, PHONE_HREF, Section, SectionHead } from "@/components/site/ui";
import { responsive, SIZES } from "@/lib/responsive-image";

function toCard(p: ProductPage) {
  return { href: `/${p.slug}`, title: p.navLabel, blurb: p.blurb, image: p.hero, price: p.prices?.[0] };
}

function StyleGrid({ styles }: { styles: GarmentStyle[] }) {
  return (
    <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
      {styles.map((s) => (
        <li key={`${s.brand}-${s.style}`} className="flex flex-col border-t-[3px] border-ink">
          {s.image && (
            <div className="aspect-square overflow-hidden bg-cream">
              <img src={s.image.src} alt={s.image.alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
            </div>
          )}
          <div className="flex flex-1 flex-col pt-3">
            <p className="text-sm font-semibold text-muted-foreground">
              {s.brand} {s.style}
            </p>
            <h3 className="mt-1 font-display text-[1.25rem] leading-tight text-ink">{s.name}</h3>
            <p className="mt-2 text-sm text-body">{s.colors.join(", ")}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ProductPageView({ page }: { page: ProductPage }) {
  const path = `/${page.slug}`;
  const hub = GROUP_HUB[page.group];
  const crumbs = [
    { name: "Home", path: "/" },
    ...(hub && hub.path !== path ? [{ name: hub.name, path: hub.path }] : []),
    { name: page.navLabel, path },
  ];
  const related = page.related
    .map((s) => getProduct(s))
    .filter((p): p is ProductPage => Boolean(p))
    .map(toCard);
  const children = (page.children ?? []).map((g) => ({
    ...g,
    cards: g.slugs
      .map((s) => getProduct(s))
      .filter((p): p is ProductPage => Boolean(p))
      .map(toCard),
  }));

  return (
    <>
      <JsonLd
        data={[
          serviceLd({
            name: page.navLabel,
            description: page.metaDescription,
            path,
            serviceType: page.navLabel,
            image: page.hero.src,
            prices: page.prices,
          }),
          faqLd(page.faqs),
          breadcrumbLd(crumbs),
        ]}
      />

      {/* Hero */}
      <section className="bg-paper">
        <Container className="grid grid-cols-1 gap-10 pb-14 pt-8 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-14 md:pb-20 md:pt-12">
          <div>
            <Crumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />
            <h1 className="text-[clamp(2.25rem,4.6vw,3.9rem)]">{page.h1}</h1>
            <p className="mt-5 text-[1.45rem] font-bold leading-tight">{page.tagline}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">{page.lede}</p>
            {page.diyKitLine && !page.kitFirst && (
              <p className="mt-4 max-w-xl text-lg">
                <Link
                  href="/diy-decal-kits"
                  className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
                >
                  Want to put it on yourself? See the kits.
                </Link>
              </p>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {page.kitFirst && <ButtonLink href="/diy-decal-kits">See kits and prices</ButtonLink>}
              <ButtonLink href={page.secondButton?.href ?? quoteHrefFor(page.slug)} variant={page.kitFirst ? "outline" : "primary"}>
                {page.secondButton?.label ?? "Get a free quote"}
              </ButtonLink>
              <ButtonLink href={PHONE_HREF} variant="outline">
                <Phone className="h-4 w-4" aria-hidden />
                {PHONE_DISPLAY}
              </ButtonLink>
            </div>
            {page.group !== "more" && (
              <p className="mt-6 text-sm text-muted-foreground">
                {page.group === "vehicles"
                  ? "Kit prices come back within 24 hours. Wrap bids take longer, because I get at least five of them."
                  : "Quote back within 24 hours. Small first orders welcome. First order? Design and setup are free."}
              </p>
            )}
          </div>
          <div className="overflow-hidden bg-cream">
            <img
              src={page.hero.src}
              {...responsive(page.hero.src, SIZES.hero)}
              alt={page.hero.alt}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] h-full w-full object-cover lg:aspect-[5/4]"
            />
          </div>
        </Container>
      </section>

      {/* Starting prices */}
      {page.prices && page.prices.length > 0 && (
        <Section tone="white" bordered>
          <SectionHead
            eyebrow="Starting prices"
            title="What it costs to start"
            intro="Real numbers, so you know where you stand before you call. Your exact price depends on size, quantity and finish."
          />
          <PriceCards keys={page.prices} />
          <PriceFootnote />
        </Section>
      )}

      {/* Hub pages: child pages as cards */}
      {children.map((g, i) => (
        <Section key={g.heading} tone={i % 2 === 0 ? "paper" : "white"} bordered>
          <SectionHead eyebrow={page.eyebrow} title={g.heading} intro={g.intro} />
          <LinkCards items={g.cards} />
        </Section>
      ))}

      {/* Options */}
      <Section bordered>
        <SectionHead eyebrow={page.eyebrow} title={page.optionsTitle ?? "What we make"} />
        {page.options.every((o) => o.image) ? (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.options.map((o) => (
              <li key={o.name} className="border-t-[3px] border-ink">
                <div className="aspect-[4/3] overflow-hidden bg-cream">
                  <img src={o.image!.src} {...responsive(o.image!.src, SIZES.card)} alt={o.image!.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </div>
                <div className="pt-4">
                  <h3 className="font-display text-[1.4rem] leading-tight">{o.name}</h3>
                  <p className="mt-2 text-body">{o.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {page.options.map((o) => (
              <div key={o.name} className="border-t border-border pt-5">
                <h3 className="font-display text-[1.6rem] leading-tight">{o.name}</h3>
                <p className="mt-2 text-body">{o.detail}</p>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Garment pages: popular styles, no prices */}
      {page.styles && page.styles.length > 0 && (
        <Section tone="white" bordered>
          <SectionHead
            eyebrow="Popular styles"
            title="Styles customers pick most"
            intro="A short list to start from. There are hundreds more styles and colors. Tell me what you have in mind and I'll find it."
          />
          <StyleGrid styles={page.styles} />
        </Section>
      )}

      {/* A true story, only where there is one */}
      {page.story && (
        <Section tone="cream">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
            <h2 className="text-[clamp(1.85rem,3.6vw,2.75rem)]">{page.story.heading}</h2>
            <p className="text-lg text-body">{page.story.body}</p>
          </div>
        </Section>
      )}

      {/* Long-form sections */}
      {page.sections.map((s, i) => (
        <Section key={s.heading} tone={i % 2 === 0 ? "paper" : "white"} bordered={i > 0}>
          <div className={s.image ? "grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center md:gap-14" : "max-w-3xl"}>
            <div className={s.image && i % 2 === 1 ? "md:order-2" : undefined}>
              <h2 className="mb-6 text-[clamp(1.85rem,3.6vw,2.75rem)]">{s.heading}</h2>
              <div className="text-[1.0625rem] leading-relaxed text-body">
                <Paragraphs text={s.body} />
              </div>
            </div>
            {s.image && (
              <div className="overflow-hidden bg-cream">
                <img src={s.image.src} {...responsive(s.image.src, SIZES.hero)} alt={s.image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              </div>
            )}
          </div>
        </Section>
      ))}

      {/* Uses */}
      <Section tone="white" bordered>
        <SectionHead eyebrow="Who orders this" title="Good for" />
        <ul className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {page.uses.map((u) => (
            <li key={u} className="flex gap-3 text-body">
              <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
              <span>{u}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="text-[clamp(2rem,4vw,3rem)]">{`${page.navLabel}: common questions`}</h2>
          </div>
          <FaqList faqs={page.faqs} />
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="white" bordered>
          <SectionHead eyebrow={hub ? GROUP_LABEL[page.group] : "Related"} title="People also order" />
          <LinkCards items={related} />
        </Section>
      )}

      {/* Each product closes with its own ask (src/content/endings.ts). */}
      <CtaBand title={ENDINGS[page.slug]?.title} body={ENDINGS[page.slug]?.body} href={quoteHrefFor(page.slug)} />
    </>
  );
}
