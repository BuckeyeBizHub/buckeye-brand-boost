import Link from "next/link";
import "@/styles/redesign.css";
import { PRINT_LIST, THREE_WAYS } from "@/content/diy-kits";
import { responsive, SIZES } from "@/lib/responsive-image";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/site/ui";
import TruckSlider from "@/components/diy/TruckSlider";
import BoxPicker from "@/components/diy/BoxPicker";
import QuoteCompare from "@/components/diy/QuoteCompare";

/** Home page. Words, prices and pictures come from src/content/diy-kits.ts. */
export default function Index() {
  return (
    <div className="x">
      <section className="hd">
        <div className="w">
          <h1>Put your own name on the truck.</h1>
          <div>
            <p className="l">Decals cut to size, the tools for your job and a card for every step. You put them on.</p>
            <div className="bs">
              <Link className="bt" href="/diy-decal-kits">
                See kits and prices
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TruckSlider />

      <section className="sec">
        <div className="w">
          <h2>Three ways to get it done</h2>
          <div className="rt">
            {THREE_WAYS.map((x) => (
              <Link key={x.name} href={x.href}>
                <img src={x.img} {...responsive(x.img, "(min-width: 901px) 300px, 100vw")} alt={x.alt} loading="lazy" decoding="async" />
                <b>{x.name}</b>
                <span>{x.text}</span>
                <em>{x.price}</em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BoxPicker />

      <section className="sec cmp">
        <div className="w">
          <div className="hl">
            <h2>Same truck. Five different quotes.</h2>
            <p className="l">
              That&apos;s the trouble with calling around for a wrap. Each shop prices a different job. I write yours up
              once, so they all bid on the same thing.
            </p>
          </div>
          <QuoteCompare />
          <p className="nt">An example to show the difference. These aren&apos;t real quotes.</p>
          <div className="bs">
            <Link className="bt" href="/vehicle-wraps">
              Tell me about your wrap or fleet
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <div className="hl">
            <h2>I still print the rest</h2>
            <p className="l">A Columbus bagel shop started with 500 labels to try them out. The next order was 5,000.</p>
          </div>
          <ul className="pr">
            {PRINT_LIST.map((x) => (
              <li key={x.href}>
                <Link href={x.href}>{x.name}</Link>
                <span>{x.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec me">
        <div className="w">
          <div className="ph">
            <img
              src="/assets/david-stein-portrait.jpg"
              {...responsive("/assets/david-stein-portrait.jpg", SIZES.card)}
              alt="David Stein, who runs Buckeye Biz Hub, in a navy blazer and blue shirt"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <h2>You deal with me</h2>
            <p className="l">
              I&apos;m David Stein. I&apos;ve bought a lot of printing and branding with my own money. I know what it costs
              you when it shows up late or looks cheap.
            </p>
            <div className="bs">
              <a className="bt k" href={PHONE_HREF}>
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
