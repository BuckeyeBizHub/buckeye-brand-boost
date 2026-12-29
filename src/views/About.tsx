import Link from "next/link";
import { breadcrumbLd } from "@/lib/schema";
import { responsive, SIZES } from "@/lib/responsive-image";
import { davidPersonSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import { CtaBand, Crumbs } from "@/components/site/blocks";
import { Band, H2, WRAP } from "@/components/site/product";
import { ButtonLink, JsonLd, PHONE_DISPLAY, PHONE_HREF } from "@/components/site/ui";

const stats = [
  { value: "20+", label: "Years running Central Ohio businesses" },
  { value: "3", label: "Companies built or run before this one" },
  { value: "100+", label: "Employees at SBC Hospitality Group" },
];

const timeline = [
  {
    years: "2001 to 2006",
    title: "Clintonville Automotive Repair Service",
    body: "I was service manager at my family's independent repair shop, a third-generation business. That's where I learned the basics: take care of the customer, keep the schedule moving, and run a trades business in Central Ohio.",
  },
  {
    years: "2005 to 2017",
    title: "BeerTubes",
    body: "I was co-founder, president and a named inventor on its patents. I grew the sales. Customers included Anheuser-Busch InBev, MillerCoors, Constellation Brands and more than 100 distributors. I sold the company in 2017.",
  },
  {
    years: "2017 to 2023",
    title: "SBC Hospitality Group",
    body: "I was founder and president. Stein Brewing Co. in Mount Vernon, a Newark brewery and The Joint diner, plus a Dave's Cosmic Subs franchise I co-owned. More than 100 employees.",
  },
  {
    years: "Today",
    title: "Buckeye Biz Hub",
    body: "I'm co-founder, and I run it day to day. We line up your decals, printing, signs and shirts through print partners we trust. One team from the proof to the delivery.",
  },
];

const serviceCards = [
  {
    title: "Printing, signs and shirts",
    body: "Banners, yard signs, tents, cards, work orders, mailers, shirts and labels, handled for you. You send a photo or a logo, approve a proof, and it ships to your door.",
    linkText: "See what we make",
    href: "/services",
  },
  {
    title: "Truck and door decals",
    body: "Kits you put on yourself, starting at $99 for both truck doors, with the tools and a card for every step. If you'd rather not, we install them around Columbus from $249.",
    linkText: "See the kits",
    href: "/diy-decal-kits",
  },
  {
    title: "Marketing and business advisor",
    body: "Advice from someone who built a company and sold it. My advisory work covers Central Ohio businesses in moving, roofing, health and wellness, and legal services. Operator strategy, no agency fluff.",
    linkText: "Learn about consulting",
    href: "/business-consulting",
  },
];

const bestFit = [
  "Owner-operators who spend their own money and make their own calls",
  "Established Central Ohio businesses that have outgrown DIY but don't need a full agency",
  "Service businesses with fleets: roofing, HVAC, plumbing, moving, landscaping. Your name on every truck without blowing the budget.",
  "Owners at a turning point: scaling up, adding a service, getting ready to sell, or figuring out why marketing isn't working",
  "Owners who want straight advice from someone who has built businesses, not theory from someone who has only advised them",
];

export default function About() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];
  return (
    <>
      <JsonLd data={[breadcrumbLd(crumbs), davidPersonSchema()]} />

      <section className={cn(WRAP, "pb-10 pt-7 md:pb-14 md:pt-10")}>
        <Crumbs items={[{ name: "Home", href: "/" }, { name: "About" }]} />
        <h1 className="text-[clamp(2.3rem,5.4vw,4.6rem)]">Branding advice from someone who&apos;s built businesses</h1>
        <div className="mt-9 grid gap-x-16 gap-y-8 md:grid-cols-[1fr_1.15fr]">
          <figure>
            <img
              src="/assets/david-stein-portrait.jpg"
              {...responsive("/assets/david-stein-portrait.jpg", SIZES.hero)}
              alt="David Stein, co-founder of Buckeye Biz Hub in Central Ohio"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full bg-cream object-cover object-top"
            />
            <figcaption className="border-t-[3px] border-ink pt-3">
              <b>David Stein</b>
              <span className="block text-muted-foreground">Co-founder, Buckeye Biz Hub. Columbus, Ohio.</span>
            </figcaption>
          </figure>
          <div>
            <p className="text-[1.25rem] leading-relaxed text-body">
              I&apos;m David Stein. I co-founded Buckeye Biz Hub and run it day to day. I&apos;ve managed a family repair
              shop, co-founded a patented product company and built a hospitality group. I&apos;ve lived the problems
              you&apos;re dealing with, and that&apos;s what I bring to Central Ohio owners.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Get a price</ButtonLink>
              <ButtonLink href={PHONE_HREF} variant="outline">
                {PHONE_DISPLAY}
              </ButtonLink>
            </div>
            <dl className="mt-10 border-b-[3px] border-ink">
              {stats.map((x) => (
                <div key={x.label} className="grid items-baseline gap-x-6 gap-y-1 border-t-[3px] border-ink py-3.5 sm:grid-cols-[14rem_1fr]">
                  <dt className="order-2 text-body">{x.label}</dt>
                  <dd className="order-1 font-display text-[1.9rem] leading-none">{x.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Band tone="ink">
        <h2 className={cn(H2, "max-w-4xl")}>Three companies. Three industries. 20+ years of operating.</h2>
        <p className="mt-5 max-w-[60ch] text-[1.1rem]">
          Most marketing consultants have never run a business. They&apos;ve worked at agencies and taken courses. I&apos;ve
          helped run three.
        </p>
        <ol className="mt-10">
          {timeline.map((t) => (
            <li key={t.title} className="grid gap-x-10 gap-y-2 border-t-[3px] border-white py-6 md:grid-cols-[11rem_1fr_1.5fr]">
              <p className="font-bold">{t.years}</p>
              <h3 className="text-[1.5rem]">{t.title}</h3>
              <p className="text-white/85">{t.body}</p>
            </li>
          ))}
        </ol>
        <p className="border-t-[3px] border-white pt-5 text-white/85">I have a psychology degree from The Ohio State University.</p>
      </Band>

      <Band>
        <figure>
          <blockquote className="max-w-[26ch] font-display text-[clamp(1.7rem,3.9vw,3.1rem)] leading-[1.08] sm:max-w-none">
            &ldquo;I&apos;ve spent over 20 years building businesses in Central Ohio. I&apos;ve failed, succeeded,
            scaled, sold and started again. Most owners don&apos;t need more marketing theory. They need someone
            who&apos;s been where they are and will tell them what works.&rdquo;
          </blockquote>
          <figcaption className="mt-6 font-bold">David Stein, co-founder</figcaption>
        </figure>
      </Band>

      <Band>
        <div className="grid gap-x-16 gap-y-5 border-y-[3px] border-ink py-9 md:grid-cols-[1fr_1.4fr]">
          <h2 className={H2}>Who does the work</h2>
          <p className="text-[1.25rem] leading-relaxed text-body">
            David runs the day to day and checks your proof. He has help on the business side, and we use print partners we
            trust to make the work.
          </p>
        </div>
      </Band>

      <Band tone="grey">
        <div className="grid gap-x-16 gap-y-7 md:grid-cols-[1fr_1.4fr]">
          <h2 className={H2}>Why this matters for your business</h2>
          <div className="space-y-4 text-[1.1rem] leading-relaxed text-body">
            <p>
              Most consultants who tell you to spend on branding have never made Friday payroll with their own money.
              I have. I&apos;ve also been up at 3 AM wondering if next month&apos;s revenue will land.
            </p>
            <p>
              That changes the advice. Sometimes the answer is spend less, on the one thing that moves your business.
              Sometimes the problem is operations, and marketing won&apos;t fix it. Sometimes you don&apos;t need a
              bigger campaign. You need door lettering on every truck you own.
            </p>
          </div>
        </div>
      </Band>

      <Band>
        <h2 className={cn(H2, "mb-9")}>Three ways to work with us</h2>
        <ul>
          {serviceCards.map((c) => (
            <li key={c.title} className="grid gap-x-12 gap-y-2 border-t-[3px] border-ink py-6 md:grid-cols-[1fr_1.5fr_12rem] md:items-baseline">
              <h3 className="text-[1.55rem]">{c.title}</h3>
              <p className="text-body">{c.body}</p>
              <Link href={c.href} className="font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
                {c.linkText}
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <Band rule>
        <div className="grid gap-x-16 gap-y-7 md:grid-cols-[1fr_1.4fr]">
          <h2 className={H2}>Who we work with best</h2>
          <ul className="border-b border-ink/40">
            {bestFit.map((x) => (
              <li key={x} className="border-t border-ink/40 py-4 text-[1.08rem] text-body">
                {x}
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <CtaBand
        title="Ready to work with an operator?"
        body="Decals, printing or strategy, it starts the same way. We talk about what you're trying to do. No pressure, no obligation."
      />
    </>
  );
}
