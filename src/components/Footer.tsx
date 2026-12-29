import Link from "next/link";
import { CATALOG, INDUSTRIES, catalogItem, productsInGroup } from "@/content/catalog";

const logo = "/assets/buckeye-logo-256.png";

// Kept in the footer: the main menu only has four links.
const company = [
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "About David", href: "/about" },
  { label: "Everything we print", href: "/services" },
];

// Catalog groups stacked in five columns.
const COLUMNS = [["trucks", "doors"], ["banners", "signs"], ["cards"], ["mailers", "stickers", "promo"], ["shirts"]];

const linkCls = "text-[0.95rem] text-white/85 no-underline hover:text-white hover:underline";
const headCls = "mb-3 text-[1.05rem] font-extrabold text-white";

// Server component: the full link list lives in the HTML for search engines,
// not in the browser bundle.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink pb-24 text-white lg:pb-0">
      <div className="mx-auto max-w-[1320px] px-5 py-14 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b-[3px] border-white pb-10">
          <div>
          <Link href="/" className="flex items-center gap-3 no-underline">
            <img src={logo} alt="" width={44} height={44} className="h-11 w-11" />
            <span className="text-[1.6rem] font-extrabold leading-none tracking-[-0.015em] [font-variation-settings:'FLAR'_100,'VOLM'_55]">
              Buckeye <span className="text-[hsl(var(--red-bright))]">Biz Hub</span>
            </span>
          </Link>
          <p className="mt-4 max-w-md text-white/85">
              Truck decals, door lettering, banners, signs, event displays, cards, forms, shirts and labels, shipped
              anywhere in the US. Put the decals on yourself and save, or ask us about installing them around Columbus.
          </p>
          </div>
          <div className="space-y-1 sm:text-right">
            <a href="tel:+16145613358" className="block text-[1.6rem] font-extrabold leading-tight no-underline hover:underline">
              (614) 561-3358
            </a>
            <a href="mailto:david@buckeyebizhub.com" className="block no-underline hover:underline">
              david@buckeyebizhub.com
            </a>
            <p className="text-white/80">Based in Columbus, Ohio. We ship anywhere in the US.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 sm:grid-cols-3 lg:grid-cols-6">
          {COLUMNS.map((ids) => (
            <div key={ids[0]}>
              {ids.map((id, i) => {
                const g = CATALOG.find((x) => x.id === id)!;
                return (
                  <div key={id} className={i > 0 ? "mt-8" : undefined}>
                    <p className={headCls}>{g.label}</p>
                    <ul className="space-y-2">
                      {g.slugs.map(catalogItem).map((p) => (
                        <li key={p.href}>
                          <Link href={p.href} className={linkCls}>
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ))}
          <div>
            <p className={headCls}>Company</p>
            <ul className="space-y-2">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="/review" target="_blank" rel="noopener noreferrer" className={linkCls}>
                  Leave us a Google review
                </a>
              </li>
            </ul>
            <p className={`${headCls} mt-8`}>Industries</p>
            <ul className="space-y-2">
              {INDUSTRIES.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className={linkCls}>
                    {p.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/25 pt-6 text-sm text-white/70 lg:flex-row lg:items-center lg:justify-between">
          <p>
            &copy; {year} Buckeye Biz Hub, LLC. North Fork Plumbing and East Main Bakery are made-up examples.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>Also from David:</span>
            {productsInGroup("more").map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="no-underline hover:text-white">
                {p.navLabel}
              </Link>
            ))}
            <a href="https://www.facebook.com/BuckeyeBizHub/" target="_blank" rel="noopener noreferrer" className="no-underline hover:text-white">
              Facebook
            </a>
            <Link href="/vehicle-wraps" className="no-underline hover:text-white">
              Full wraps
            </Link>
            <Link href="/privacy-policy" className="no-underline hover:text-white">
              Privacy
            </Link>
            <Link href="/sms-terms" className="no-underline hover:text-white">
              SMS terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
