import { breadcrumbLd } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { Crumbs, HowItWorks } from "@/components/site/blocks";
import { GoogleRating } from "@/components/site/GoogleRating";
import { WRAP } from "@/components/site/product";
import { EMAIL, JsonLd, PHONE_DISPLAY, PHONE_HREF } from "@/components/site/ui";
import QuoteForm from "@/components/quote/QuoteForm";
import { NEW_QUOTE_FORM } from "@/lib/quote-form";
import "@/styles/redesign.css";
import ContactQuoteForm from "./ContactQuoteForm";

const PHOTOS: [string, string][] = [
  ["Truck or shop door", "Straight on, from a few steps back."],
  ["Old form or card", "Flat on a table. I just need to read it."],
  ["Fence, wall or booth", "The whole spot, with something in it for size."],
];

export default function Contact() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className={cn(WRAP, "grid gap-x-16 gap-y-9 pb-14 pt-7 md:pb-20 md:pt-10 lg:grid-cols-[1fr_1.15fr]")}>
        <div>
          <Crumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
          <h1 className="text-[clamp(2.7rem,6.4vw,5.2rem)]">Get a price.</h1>
          <p className="mt-6 max-w-[40ch] text-[1.2rem] leading-relaxed text-body">
            Tell me what you need. I&apos;ll have a price back to you within 24 hours, every fee up front.
          </p>
          <p className="mt-3 font-semibold">First order? Design and setup are free.</p>

          <div className="mt-8 hidden lg:block">
            <SendAPhoto />
          </div>
        </div>

        <div id="quote-form" className="min-w-0 scroll-mt-28 bg-cream p-5 sm:p-8">
          <h2 className="text-[clamp(1.8rem,3.4vw,2.5rem)]">What are we making?</h2>
          <p className="mb-7 mt-3 text-body">Got a photo? Add it right in the form. It&apos;s the fastest way to an exact price.</p>
          {/* The live site keeps Fillout until David has tested the new form (src/lib/quote-form.ts). */}
          {NEW_QUOTE_FORM ? (
            <div className="x bare">
              <QuoteForm />
            </div>
          ) : (
            <ContactQuoteForm />
          )}
        </div>

        <div className="lg:hidden">
          <SendAPhoto />
        </div>
      </section>

      <section className={cn(WRAP, "pb-14 md:pb-20")}>
        <div className="grid gap-x-16 gap-y-9 border-t-[3px] border-ink pt-9 md:grid-cols-[1fr_1.4fr]">
          <img
            src="/assets/david-stein-hero.jpg"
            srcSet="/assets/david-stein-hero-800w.jpg 800w"
            sizes="(min-width: 768px) 40vw, 100vw"
            alt="David Stein behind the bar at a brewery, with a stack of branded glasses"
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover object-[50%_20%]"
          />
          <div>
            <h2 className="text-[clamp(1.95rem,3.9vw,3.1rem)]">I answer these myself.</h2>
            <dl className="mt-7 border-b-[3px] border-ink text-[1.12rem]">
              <div className="grid grid-cols-[6.5rem_1fr] border-t-[3px] border-ink py-3.5">
                <dt>Call or text</dt>
                <dd>
                  <a href={PHONE_HREF} className="font-display text-[1.6rem] leading-none no-underline hover:text-brand">
                    {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] border-t-[3px] border-ink py-3.5">
                <dt>Email</dt>
                <dd className="min-w-0">
                  <a href={`mailto:${EMAIL}`} className="break-words font-bold no-underline hover:text-brand">
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] border-t-[3px] border-ink py-3.5">
                <dt>Where</dt>
                <dd>
                  Based in Columbus, Ohio. No walk-in shop. We do it by phone and email, and your order ships to your door.
                  Installing decals is available around Columbus, Dublin, Westerville, Gahanna, Hilliard, Grove City,
                  Delaware, Newark and Mount Vernon.
                </dd>
              </div>
            </dl>
            <p className="mt-5">
              <GoogleRating />
            </p>
          </div>
        </div>
      </section>

      <HowItWorks title="What happens after you send it" />
    </>
  );
}

function SendAPhoto() {
  return (
    <>
      <h2 className="text-[1.6rem]">What to take a picture of</h2>
      <dl className="mt-4 border-b-[3px] border-ink">
        {PHOTOS.map(([a, b]) => (
          <div key={a} className="border-t-[3px] border-ink py-3">
            <dt className="font-bold">{a}</dt>
            <dd className="text-body">{b}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
