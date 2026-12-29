import Link from "next/link";
import "@/styles/redesign.css";
import { HERO_LINES, PRINT_LIST, PROMISES, SEND_STEPS } from "@/content/home";
import { quoteHref } from "@/content/quote";
import { NEW_QUOTE_FORM } from "@/lib/quote-form";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/site/ui";
import { GoogleRating } from "@/components/site/GoogleRating";
import NamePicker from "@/components/diy/NamePicker";
import QuoteForm from "@/components/quote/QuoteForm";
import { ProductPickProvider } from "@/components/quote/ProductPick";
import AskLink from "@/components/quote/AskLink";
import QuoteLink from "@/components/quote/QuoteLink";

/** Home page. Words, prices and pictures come from src/content/home.ts. */
export default function Index() {
  return (
    <div className="x">
      <section className="hh">
        <div className="w">
          <div className="ht">
            <h1>
              {HERO_LINES.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < HERO_LINES.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="l">
              Truck decals, door lettering, banners, tents, signs, cards, shirts and labels for Columbus businesses. You approve a proof before we make
              a thing. Put the decals on yourself and save.
            </p>
          </div>
          <figure className="dv">
            <img src="/photos/david-sticker.webp" width={720} height={860} alt="David Stein of Buckeye Biz Hub" fetchPriority="high" />
            <figcaption>
              <b>David Stein</b>
              <span>Our name&apos;s on it too.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <ProductPickProvider>
        <NamePicker />

        <section className="sec prm">
          <div className="w hl">
            <div>
              <h2>The promise, in plain words</h2>
              <div className="gr"><GoogleRating className="!border-white" /></div>
            </div>
            <ul>
              {PROMISES.map(([what, text]) => (
                <li key={what}>
                  <b>{what}</b> {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec">
          <div className="w">
            <div className="hl">
              <h2>Everything we put names on</h2>
              <p className="l">Start with one truck or one box of cards. Add the rest when it works.</p>
            </div>
            <ul className="pr">
              {PRINT_LIST.map((x) => (
                <li key={x.name}>
                  {x.href.startsWith("#") ? <AskLink href={x.href} ask={x.ask}>{x.name}</AskLink> : <Link href={x.href}>{x.name}</Link>}
                  <span>{x.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec me" id="quote">
          <div className="w one">
            <h2>Send us what you have.</h2>
            <ol className="sp">
              {SEND_STEPS.map((s) => (
                <li key={s.name}>
                  <img src={s.img} alt={s.alt} width={1200} height={675} loading="lazy" decoding="async" />
                  <p>
                    <b>{s.name}</b> {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="w qg">
            <div>
              <p className="dq">
                David Stein checks every proof. He&apos;s run a brewery, a diner and a product company, so he&apos;s paid for
                plenty of signs and shirts himself.
              </p>
              <p className="l">He knows what late or cheap costs you.</p>
              <div className="bs">
                <a className="bt k" href={PHONE_HREF}>
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            {NEW_QUOTE_FORM ? <QuoteForm /> : <QuoteLink fallback={quoteHref("truck")} />}
          </div>
        </section>
      </ProductPickProvider>
    </div>
  );
}
