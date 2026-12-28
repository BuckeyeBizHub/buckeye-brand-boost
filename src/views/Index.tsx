import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { GROUP_LABEL, INDUSTRIES, MENU_COLUMNS, productsInGroup } from "@/content/catalog";
import type { BlogPostSummary } from "@/lib/blog-utils";
import { CtaBand, HowItWorks } from "@/components/site/blocks";
import { ButtonLink, Eyebrow, PHONE_DISPLAY, PHONE_HREF, Section, SectionHead } from "@/components/site/ui";
import DiyHomeSections from "@/components/diy/DiyHomeSections";
import LatestBlogSection from "@/components/LatestBlogSection";
import { GoogleRating } from "@/components/site/GoogleRating";

export default function Index({ latestPosts = [] }: { latestPosts?: BlogPostSummary[] }) {
  return (
    <>
      {/* New top: DIY decal kits (truck door, tools by job, prices, jobs that aren't a kit, the rest of the printing) */}
      <DiyHomeSections />

      {/* Everything we make */}
      <Section bordered>
        <SectionHead eyebrow="Everything we make" title="One person for all of it." />
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {MENU_COLUMNS.map((col) => (
            <div key={col[0]} className="border-t border-border pt-5">
              {col.map((g, i) => (
                <div key={g} className={i > 0 ? "mt-8" : undefined}>
                  <h3 className="font-display text-[1.6rem] leading-tight">{GROUP_LABEL[g]}</h3>
                  <ul className="mt-4 space-y-2">
                    {productsInGroup(g).map((p) => (
                      <li key={p.slug}>
                        <Link href={`/${p.slug}`} className="group inline-flex items-center gap-1.5 text-body hover:text-brand">
                          {p.navLabel}
                          <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
          <div className="border-t border-border pt-5">
            <h3 className="font-display text-[1.6rem] leading-tight">By industry</h3>
            <ul className="mt-4 space-y-2">
              {INDUSTRIES.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="text-body hover:text-brand">
                    {p.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <HowItWorks title="Tell me the job. I handle the rest." />

      {/* You deal with me */}
      <Section tone="cream">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16">
          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            <img
              src="/assets/david-stein-portrait.jpg"
              alt="David Stein, who runs Buckeye Biz Hub, in a navy blazer and blue shirt"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
          <div>
            <Eyebrow>Who you&apos;re working with</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)]">You deal with me.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
              <p>
                I&apos;m David Stein. I co-founded Buckeye Biz Hub and I run it day to day. Before this I co-founded
                BeerTubes and grew it from $79K in year one to $4.5M before we sold it. Then I built a brewery and
                restaurant group in Mount Vernon and Newark to more than 100 employees.
              </p>
              <p>
                I&apos;ve bought a lot of printing and branding with my own money. I know what it costs you when it shows
                up late or looks cheap. I run every job the way I&apos;d want mine run.
              </p>
            </div>
            <div className="mt-6">
              <GoogleRating />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/about" variant="outline">
                Read my story
              </ButtonLink>
              <ButtonLink href={PHONE_HREF} variant="ink">
                <Phone className="h-4 w-4" aria-hidden />
                {PHONE_DISPLAY}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <LatestBlogSection posts={latestPosts.slice(0, 3)} />

      <CtaBand />
    </>
  );
}
