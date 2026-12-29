import Link from "next/link";
import { INDUSTRIES } from "@/content/catalog";
import { breadcrumbLd } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { CtaBand, Crumbs } from "@/components/site/blocks";
import { Photo, WRAP } from "@/components/site/product";
import { JsonLd } from "@/components/site/ui";

export default function Industries() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
      <section className={cn(WRAP, "pb-9 pt-7 md:pb-12 md:pt-10")}>
        <Crumbs items={[{ name: "Home", href: "/" }, { name: "Industries" }]} />
        <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)]">What does your kind of business order first?</h1>
        <p className="mt-6 max-w-[56ch] text-[1.2rem] leading-relaxed text-body">
          A roofer starts with truck doors and yard signs. A dental office starts with the front door and appointment
          cards. Pick yours and see the first three things we&apos;d make.
        </p>
      </section>
      <div className={cn(WRAP, "pb-14 md:pb-20")}>
        <ul className="border-b-[3px] border-ink">
          {INDUSTRIES.map((p) => (
            <li key={p.slug} className="border-t-[3px] border-ink">
              <Link href={`/${p.slug}`} className="group grid grid-cols-[38%_1fr] items-center gap-x-5 py-5 no-underline md:grid-cols-[300px_1fr_1.1fr] md:gap-x-10">
                <Photo img={p.hero} sizes="(min-width: 768px) 300px, 40vw" className="aspect-[3/2]" />
                <h2 className="text-[clamp(1.35rem,3vw,2.3rem)] group-hover:text-brand">{p.navLabel}</h2>
                <p className="col-span-2 mt-3 text-[1.05rem] text-body md:col-span-1 md:mt-0">{p.first.map((f) => f.name).join(". ")}.</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-9 max-w-[64ch] text-[1.1rem]">
          Don&apos;t see yours? The <Link href="/services" className="font-semibold underline decoration-brand decoration-2 underline-offset-4">full list</Link> has
          everything we make, whatever you do for a living.
        </p>
      </div>
      <CtaBand title="Tell us what you do." body="We'll tell you what we'd make first, and what we'd skip." />
    </>
  );
}
