import Link from "next/link";
import "@/styles/diy-decals.css";
import { KIT_BOX_DRAWING, STEP_DRAWINGS } from "@/content/diy-art";
import { CALL_ME_FIRST, GOOD_FOR_A_KIT, KITS, KIT_PRICE_NOTE, STEPS, kitHref } from "@/content/diy-kits";
import KitPicker from "@/components/diy/KitPicker";

/** /diy-decal-kits: business decals you put on yourself, or have installed in Columbus. */
export default function DiyDecalKits() {
  return (
    <div className="bk">
      <section className="hero">
        <div className="w">
          <div>
            <h1>Business decals you can put on yourself.</h1>
            <p className="le">
              Lettering for truck doors, storefronts and fleets, made to fit and shipped with the tools for your job and
              step cards. If you can put a screen protector on a phone, you can do this.
            </p>
            <div className="bs">
              <Link className="bt r" href={kitHref("kit", "kits")}>
                Get a kit price
              </Link>
              <a className="bt o" href="#pick">
                Kit or installed?
              </a>
            </div>
          </div>
          <svg
            className="box"
            viewBox="0 0 640 520"
            role="img"
            aria-label="What is in the box: letters on transfer tape, a placement sheet, a felt-edge squeegee, tape, a practice decal and step cards"
            dangerouslySetInnerHTML={{ __html: KIT_BOX_DRAWING }}
          />
        </div>
      </section>

      <section className="pk" id="pick">
        <div className="w">
          <h2>Do it yourself, or have me do it?</h2>
          <p className="le">Three taps. You&apos;ll get a straight answer.</p>
          <KitPicker />
        </div>
      </section>

      <section>
        <div className="w">
          <h2>Three kits to start.</h2>
          <p className="le">
            Send a photo of the door or glass. I lay it out on your picture, and you approve it before anything is cut.
          </p>
          <div className="kt">
            {KITS.map((k) => (
              <div key={k.name}>
                <h3>{k.name}</h3>
                <p>{k.blurb}</p>
                <h4>Kit, you put it on</h4>
                <dl>
                  {k.kit.map(([dt, dd]) => (
                    <div key={dt}>
                      <dt>{dt}</dt>
                      <dd>{dd}</dd>
                    </div>
                  ))}
                </dl>
                <h4>Installed, Columbus area</h4>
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
          <p className="fn">{KIT_PRICE_NOTE}</p>
        </div>
      </section>

      <section className="hw">
        <div className="w">
          <h2>How to put on a vinyl decal</h2>
          <p className="le">These steps come on cards in the box. Do the practice decal first.</p>
          <ol>
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <svg
                  viewBox={STEP_DRAWINGS[i].viewBox}
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: STEP_DRAWINGS[i].inner }}
                />
                <h3>
                  <span>{i + 1}</span>
                  {title}
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="w tw">
          <div>
            <h2>Good job for a kit</h2>
            <ul>
              {GOOD_FOR_A_KIT.map((x) => (
                <li key={x} className="x">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Call me first</h2>
            <ul>
              {CALL_ME_FIRST.map((x) => (
                <li key={x} className="x">
                  {x}
                </li>
              ))}
              <li className="x">
                You want the whole vehicle covered.{" "}
                <Link href={kitHref("wrap", "kits")} className="font-semibold text-brand">
                  Ask who I&apos;d call
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="en">
        <div className="w">
          <h2>Send me a photo of the door.</h2>
          <p className="le">You&apos;ll see your name on it before anything is cut.</p>
          <div className="bs">
            <Link className="bt r" href={kitHref("kit", "kits")}>
              Get a kit price
            </Link>
            <a className="bt o" href="tel:+16145613358">
              (614) 561-3358
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
