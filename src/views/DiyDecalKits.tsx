import Link from "next/link";
import "@/styles/redesign.css";
import { ASK_ME_FIRST, DOOR_LEVELS, GOOD_FOR_A_KIT, KITS, KIT_FAQS, KIT_NEXT, KIT_PRICE_NOTE, STEPS, kitHref } from "@/content/diy-kits";
import { JsonLd, WithLinks } from "@/components/site/ui";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/schema";
import { responsive, SIZES } from "@/lib/responsive-image";
import { GoogleRating } from "@/components/site/GoogleRating";
import BoxPicker from "@/components/diy/BoxPicker";
import TruckSlider from "@/components/diy/TruckSlider";
import KitPicker from "@/components/diy/KitPicker";
import TryName from "@/components/diy/TryName";

/** /diy-decal-kits: decals you put on yourself, or have installed around Columbus. */
export default function DiyDecalKits() {
  return (
    <div className="x">
      <JsonLd
        data={[
          serviceLd({
            name: "Truck and shop door decal kits",
            description: "Truck and shop door decals for your business, with the tools and a card for every step. Put them on yourself, or have them installed around Columbus.",
            path: "/diy-decal-kits",
            serviceType: "Vinyl decals and lettering",
            image: "/photos/diy/t1.jpg",
            prices: ["door-basic", "kit-truck-doors", "kit-truck-doors-large", "kit-usdot", "kit-shop-door", "kit-shop-door-color", "kit-new-hours", "kit-fleet-5"],
          }),
          faqLd(KIT_FAQS),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Truck and door decal kits", path: "/diy-decal-kits" },
          ]),
        ]}
      />
      <section className="hd">
        <div className="w">
          <h1>Truck and shop door decals for your business, ready to put on yourself</h1>
          <div>
            <p className="l">
              Mess one up putting it on? We cut that one decal again free, once per kit. Send a photo of the door, and we&apos;ll
              lay your name out on it first.
            </p>
            <div className="bs">
              <Link className="bt" href={kitHref("photo", "kits")}>
                Send a photo
              </Link>
              <a className="bt o" href="#pick">
                Kit or installed?
              </a>
            </div>
          </div>
        </div>
      </section>

      <TruckSlider />

      <section className="sec" id="doors">
        <div className="w">
          <h2 className="pk2">Truck doors: Basic or Deluxe?</h2>
          <div className="kt k2">
            {DOOR_LEVELS.map((d) => (
              <div key={d.name}>
                <img src={d.img} {...responsive(d.img, SIZES.hero)} alt={d.alt} loading="lazy" decoding="async" />
                <h3>{d.name}</h3>
                <p>{d.blurb}</p>
                <dl>
                  {d.rows.map(([dt, dd]) => (
                    <div key={dt}>
                      <dt>{dt}</dt>
                      <dd>{dd}</dd>
                    </div>
                  ))}
                </dl>
                <ul>
                  {d.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link className="bt" href={kitHref(d.pick, "kits")}>
                  {d.button}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <h2 className="pk2">Every kit and price</h2>
          <div className="kt">
            {KITS.map((k) => (
              <div key={k.name}>
                <img src={k.img} {...responsive(k.img, SIZES.card)} alt={k.alt} loading="lazy" decoding="async" />
                <h3>{k.name}</h3>
                <p>{k.blurb}</p>
                {k.basic && (
                  <>
                    <h4>Basic, no tools</h4>
                    <dl>
                      {k.basic.map(([dt, dd]) => (
                        <div key={dt}>
                          <dt>{dt}</dt>
                          <dd>{dd}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
                <h4>{k.basic ? "Deluxe kit, one color, tools in the box" : "Kit, you put it on"}</h4>
                <dl>
                  {k.kit.map(([dt, dd]) => (
                    <div key={dt}>
                      <dt>{dt}</dt>
                      <dd>{dd}</dd>
                    </div>
                  ))}
                </dl>
                <h4>Installed, Columbus area only</h4>
                <dl>
                  {k.installed.map(([dt, dd]) => (
                    <div key={dt}>
                      <dt>{dt}</dt>
                      <dd>{dd}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="nt">{KIT_PRICE_NOTE}</p>
        </div>
      </section>

      <section className="sec cmp">
        <div className="w dr">
          <TryName art="door" input={false} />
          <div>
            <h2>Doors and windows are easier than trucks</h2>
            <p className="l">
              Glass is flat and it holds still. Scrape off the old letters, tape up the new sheet and press it flat. The
              scraper is in the box.
            </p>
            <p className="l">
              We can put your name, phone, hours and a QR code on the glass. If only the hours changed, order just the
              hours.
            </p>
            <div className="bs">
              <Link className="bt" href={kitHref("shop-door", "kits")}>
                Get a price
              </Link>
              <Link className="bt o" href="/window-graphics">
                More for doors and windows
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BoxPicker />

      <section className="sec cmp" id="pick">
        <div className="w">
          <h2>Kit or installed?</h2>
          <KitPicker />
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <div className="hl">
            <h2>How to put on a vinyl decal</h2>
            <p className="l">These steps come on cards in the box. Do the practice decal first.</p>
          </div>
          <ol className="st">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <img src={s.img} {...responsive(s.img, SIZES.card)} alt={s.alt} loading="lazy" decoding="async" />
                <h3>
                  <span>{i + 1}</span>
                  {s.title}
                </h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec mat">
        <div className="w two">
          <div>
            <h2>Good for a kit</h2>
            <ul>
              {GOOD_FOR_A_KIT.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Ask us first</h2>
            <ul>
              {ASK_ME_FIRST.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w kq">
          <div>
            <h2>Before you order</h2>
            <div className="gr"><GoogleRating /></div>
          </div>
          <div className="fq">
            {KIT_FAQS.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p><WithLinks text={f.a} /></p>
              </div>
            ))}
            <p>
              <Link href="/faq">More questions and answers</Link>
            </p>
          </div>
        </div>
        <div className="w kn">
          <h2>Not quite what you need?</h2>
          <ul className="al">
            {KIT_NEXT.map((o) => (
              <li key={o.href}>
                <Link href={o.href}>
                  <b>{o.name}</b>
                  <span>{o.text}</span>
                  <em>{o.price}</em>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
