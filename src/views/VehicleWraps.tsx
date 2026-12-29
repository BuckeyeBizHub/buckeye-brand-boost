import Link from "next/link";
import "@/styles/redesign.css";
import type { ProductPage } from "@/content/types";
import { KIT_DOES_IT, PHOTO, WRAP_ANSWERS, WRAP_MAKES_SENSE, from } from "@/content/diy-kits";
import { quoteHrefFor } from "@/content/quote";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/schema";
import { responsive, SIZES } from "@/lib/responsive-image";
import { JsonLd } from "@/components/site/ui";

/** /vehicle-wraps: price only. A wrap shop does the work, and no wrap price is on the site. */
export default function VehicleWraps({ page }: { page: ProductPage }) {
  const kits = "/diy-decal-kits";
  return (
    <div className="x">
      <JsonLd
        data={[
          serviceLd({
            name: page.navLabel,
            description: page.metaDescription,
            path: `/${page.slug}`,
            serviceType: "Vehicle wrap pricing",
            image: page.hero.src,
            local: true,
          }),
          faqLd(WRAP_ANSWERS),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: page.navLabel, path: `/${page.slug}` },
          ]),
        ]}
      />
      <section className="hd">
        <div className="w">
          <h1>{page.h1}</h1>
          <div>
            <p className="l">{page.lede}</p>
            <div className="bs">
              <Link className="bt" href={quoteHrefFor(page.slug)}>
                Send photos
              </Link>
              <Link className="bt o" href={kits}>
                See truck kits
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="full fl2">
        <img src={PHOTO("fleet")} {...responsive(PHOTO("fleet"), SIZES.full)} alt={page.hero.alt} fetchPriority="high" decoding="async" />
      </div>

      <section className="sec">
        <div className="w two">
          <div>
            <h2>A kit does the job when</h2>
            <ul>
              {KIT_DOES_IT.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="bs">
              <Link className="bt" href={kits}>
                Truck kits {from("kit-truck-doors")}
              </Link>
            </div>
          </div>
          <div>
            <h2>A wrap makes sense when</h2>
            <ul>
              {WRAP_MAKES_SENSE.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec mat">
        <div className="w fq">
          <h2>Straight answers</h2>
          {WRAP_ANSWERS.map((f, i) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>
                {i === WRAP_ANSWERS.length - 1 ? (
                  <>
                    Yes, and most people should. <Link href={kits}>{f.a.split("should. ")[1]}</Link>
                  </>
                ) : (
                  f.a
                )}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
