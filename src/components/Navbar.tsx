"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const logo = "/assets/buckeye-logo-256.png";

// The main menu. Industries, Pricing, FAQ, Blog and Contact live in the footer.
export const MAIN_MENU = [
  { label: "Printing", href: "/services" },
  { label: "DIY truck kits", href: "/diy-decal-kits" },
  { label: "Banners and signs", href: "/banners-and-flags" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  return (
    <header className="site-header sticky top-0 z-50 border-b-[3px] border-ink bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-2 px-5 pt-3.5 lg:min-h-[76px] lg:flex-nowrap lg:gap-x-[30px] lg:px-10 lg:pt-0">
        <Link href="/" className="mr-auto flex shrink-0 items-center gap-1.5 no-underline lg:gap-2.5" aria-label="Buckeye Biz Hub home">
          <img src={logo} alt="" width={40} height={40} className="h-8 w-8 lg:h-10 lg:w-10" />
          <span className="whitespace-nowrap text-[clamp(15px,4.6vw,22px)] font-extrabold leading-none tracking-[-0.015em] text-ink [font-variation-settings:'FLAR'_100,'VOLM'_55] lg:text-[25px]">
            Buckeye <span className="text-brand">Biz Hub</span>
          </span>
        </Link>
        <a
          href="tel:+16145613358"
          className="rounded bg-ink whitespace-nowrap px-[9px] py-2.5 text-[clamp(12.5px,3.6vw,15px)] font-bold leading-[1.2] text-white no-underline lg:order-3 lg:px-[22px] lg:py-[17px] lg:text-lg lg:leading-[1.2]"
        >
          (614) 561-3358
        </a>
        <nav
          aria-label="Main"
          className="order-3 flex w-full justify-between gap-2.5 overflow-x-auto text-[clamp(13.5px,3.85vw,16px)] scrollbar-hide lg:order-2 lg:w-auto lg:justify-start lg:gap-[26px] lg:text-[18px]"
        >
          {MAIN_MENU.map((l) => {
            const on = pathname === l.href || pathname.startsWith(`${l.href}/`);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={on ? "page" : undefined}
                className={`whitespace-nowrap border-b-4 pb-2 pt-3 font-semibold text-ink no-underline lg:py-2 ${
                  on ? "border-brand" : "border-transparent hover:border-ink/30"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
