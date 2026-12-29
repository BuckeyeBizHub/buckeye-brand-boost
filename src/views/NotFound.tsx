import Link from "next/link";
import { cn } from "@/lib/utils";
import { WRAP } from "@/components/site/product";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/components/site/ui";
import NotFoundTracker from "./NotFoundTracker";

const PAGES: [string, string, string][] = [
  ["Truck and door kits", "/diy-decal-kits", "Decals you put on yourself, with the tools."],
  ["Banners and signs", "/banners-and-flags", "Fences, curbs, booths and yards."],
  ["Business cards", "/business-cards-printing", "500 from $29."],
  ["Get a price", "/contact", "Send a photo and we'll price it within 24 hours."],
  ["Everything we print", "/services", "The full list, with starting prices."],
];

export default function NotFound() {
  return (
    <>
      <NotFoundTracker />
      <section className={cn(WRAP, "grid gap-x-16 gap-y-10 pb-16 pt-12 md:grid-cols-[1fr_1.3fr] md:pb-24 md:pt-20")}>
        <div>
          <h1 className="text-[clamp(2.7rem,6.4vw,5.2rem)]">That page isn&apos;t here.</h1>
          <p className="mt-6 max-w-[38ch] text-[1.15rem] text-body">
            It may have moved. Try one of these, call{" "}
            <a href={PHONE_HREF} className="whitespace-nowrap font-bold text-ink">
              {PHONE_DISPLAY}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${EMAIL}`} className="break-words font-bold text-ink">
              {EMAIL}
            </a>
            .
          </p>
        </div>
        <ul className="border-b-[3px] border-ink">
          {PAGES.map(([name, href, text]) => (
            <li key={href} className="border-t-[3px] border-ink">
              <Link href={href} className="group block py-5 no-underline">
                <span className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] leading-tight group-hover:text-brand">{name}</span>
                <span className="mt-1 block text-body">{text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
