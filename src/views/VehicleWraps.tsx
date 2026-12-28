import { Fragment } from "react";
import Link from "next/link";
import "@/styles/redesign.css";
import type { ProductPage } from "@/content/types";
import { ANSWER_PLACEHOLDER, WRAP_ANSWERS, BID_CHECKS, HOW_I_GET_PAID, NEXT_STEPS, PHOTO, from } from "@/content/diy-kits";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/schema";
import { responsive, SIZES } from "@/lib/responsive-image";
import { JsonLd, Paragraphs } from "@/components/site/ui";
import QuoteCompare from "@/components/diy/QuoteCompare";
import JobSheet from "@/components/diy/JobSheet";

/**
 * /vehicle-wraps: David doesn't quote his own wraps. He writes up the job,
 * takes it to at least five installers and negotiates. The longer text at the
 * bottom (wrap types, cost, life, paint, leases, fleets) comes from
 * src/content/products/vehicles.ts.
 */
export default function VehicleWraps({ page }: { page: ProductPage }) {
  const kitPrice = from("kit-truck-doors").replace("from ", "");
  const lettering = `Yes. For a lot of trucks, a name and number on the doors is all you need. A kit starts at ${kitPrice}.`;
  return (
    <div className="x">
      <JsonLd
        data={[
          serviceLd({
            name: page.navLabel,
            description: page.metaDescription,
            path: `/${page.slug}`,
            serviceType: "Vehicle wrap bidding and project management",
            image: page.hero.src,
          }),
          faqLd([...WRAP_ANSWERS, { q: "Can I just do lettering?", a: lettering }, ...page.faqs]),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: page.navLabel, path: `/${page.slug}` },
          ]),
        ]}
      />

      <section className="hd">
        <div className="w">
          <h1>One wrap job. At least five installers bidding on it.</h1>
          <div>
            <p className="l">
              Full wraps, partial wraps and fleet lettering around Columbus. Tell me the job. I get the quotes, negotiate
              the price and bring you the best of them.
            </p>
            <div className="bs">
              <a className="bt" href="#job">
                Write up my job
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="full">
        <img
          src={PHOTO("auc")}
          {...responsive(PHOTO("auc"), SIZES.full)}
          alt="Five installers hold up numbered bidding paddles in front of a blank white van"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <section className="sec jb" id="job">
        <div className="w">
          <h2>Write up your job</h2>
          <JobSheet />
        </div>
      </section>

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
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <h2>What happens next</h2>
          <ol className="fl">
            {NEXT_STEPS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="full fl2">
        <img
          src={PHOTO("fleet")}
          {...responsive(PHOTO("fleet"), SIZES.full)}
          alt="Five matching white vans numbered 07 to 11 against a red wall"
          loading="lazy"
          decoding="async"
        />
      </div>

      <section className="sec">
        <div className="w two">
          <div>
            <h2>Got a fleet?</h2>
            <p className="l">
              You can split it up. Your crew puts door kits on the flat trucks, and I shop out the wraps. I keep the art on
              file, so truck nine matches truck one.
            </p>
            <p className="l">
              Big fleets are welcome. I work through an extensive network of installers to get you more options and
              better pricing on high-volume jobs.
            </p>
            <div className="bs">
              <Link className="bt k" href="/diy-decal-kits">
                Fleet kits, 5 trucks {from("kit-fleet-5")}
              </Link>
            </div>
          </div>
          <div>
            <h2>What I check in every bid</h2>
            <ul>
              {BID_CHECKS.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w fq">
          <h2>Straight answers</h2>
          <h3>{WRAP_ANSWERS[0].q}</h3>
          <p>{WRAP_ANSWERS[0].a}</p>
          <h3>How do you get paid?</h3>
          <p>{HOW_I_GET_PAID ?? <span className="tb">{ANSWER_PLACEHOLDER}</span>}</p>
          <h3>{WRAP_ANSWERS[WRAP_ANSWERS.length - 1].q}</h3>
          <p>{WRAP_ANSWERS[WRAP_ANSWERS.length - 1].a}</p>
          <h3>Can I just do lettering?</h3>
          <p>
            Yes. For a lot of trucks, a name and number on the doors is all you need.{" "}
            <Link href="/diy-decal-kits">A kit starts at {kitPrice}.</Link>
          </p>
        </div>
      </section>

      <section className="sec cmp" id="about-wraps">
        <div className="w old">
          {page.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              <div className="tx">
                <Paragraphs text={s.body} />
              </div>
            </div>
          ))}
          <div className="fq">
            <h2>Paint, leases and fleets</h2>
            <div className="tx">
              {page.faqs.map((f) => (
                <Fragment key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
