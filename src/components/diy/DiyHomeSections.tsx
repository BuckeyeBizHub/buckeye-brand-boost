import Link from "next/link";
import "@/styles/diy-decals.css";
import { PRICES, type PriceKey } from "@/content/prices";
import { KIT_PRICE_NOTE, KIT_TABLE, NOT_A_KIT, kitHref } from "@/content/diy-kits";
import TruckDoorHero from "./TruckDoorHero";
import ToolsByJob from "./ToolsByJob";

const REST: { href: string; name: string; key: PriceKey; what: string }[] = [
  { href: "/custom-labels", name: "Custom labels", key: "roll-labels", what: "roll labels" },
  { href: "/decals-and-stickers", name: "Decals and stickers", key: "vinyl-decals", what: "vinyl decals" },
  { href: "/yard-signs-and-signage", name: "Yard signs", key: "yard-signs", what: "signs with stakes" },
  { href: "/business-cards-printing", name: "Business cards", key: "business-cards", what: "cards" },
];

/** The new top of the home page: truck door, tools by job, prices, jobs that aren't a kit, the rest of the printing. */
export default function DiyHomeSections() {
  return (
    <div className="bk">
      <TruckDoorHero />
      <ToolsByJob />

      <section>
        <div className="w">
          <h2>Put it on yourself, or have me do it.</h2>
          <table>
            <thead>
              <tr>
                <th>The job</th>
                <th>Kit</th>
                <th>Installed in Columbus</th>
              </tr>
            </thead>
            <tbody>
              {KIT_TABLE.map((r) => (
                <tr key={r.job}>
                  <td>
                    <b>{r.job}</b>
                    <small>{r.what}</small>
                  </td>
                  <td className="p" data-l="Kit">
                    {r.kit}
                  </td>
                  <td className="p" data-l="Installed">
                    {r.installed}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fn">{KIT_PRICE_NOTE}</p>
          <div className="bs">
            <Link className="bt r" href="/diy-decal-kits">
              See the kits
            </Link>
          </div>
        </div>
      </section>

      <section className="no">
        <div className="w">
          <div>
            <h2>Some jobs aren&apos;t a kit. I&apos;ll tell you.</h2>
            <p className="le">
              Send me a photo before you buy anything. If it&apos;s one of these, I&apos;ll say so and price the install
              instead.
            </p>
            <div className="bs">
              <Link className="bt r" href={kitHref("photo", "home")}>
                Send a photo
              </Link>
            </div>
          </div>
          <ul>
            {NOT_A_KIT.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="w">
          <h2>I still print the rest of it.</h2>
          <p className="le">A Columbus bagel shop started with 500 labels to try them out. The next order was 5,000.</p>
          <div className="pr">
            {REST.map((x) => {
              const p = PRICES[x.key];
              return (
                <Link key={x.href} href={x.href}>
                  <b>{x.name}</b>
                  <span>
                    {p.quantity.toLocaleString("en-US")} {x.what} from ${p.from}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
