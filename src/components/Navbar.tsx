"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { MenuPanel } from "@/content/menu";
import { priceHref } from "@/content/quote";

const logo = "/assets/buckeye-logo-256.png";

const tab =
  "flex items-center gap-0.5 whitespace-nowrap border-b-4 pb-2 pt-3 font-semibold text-ink no-underline lg:gap-1 lg:py-2";
const edge = (on: boolean) => (on ? "border-brand" : "border-transparent hover:border-ink/30");
const item = "block py-[7px] text-[17px] leading-snug text-ink no-underline hover:text-brand hover:underline lg:py-[5px]";

/**
 * Four product menus that open a panel with every page in them. Tap or click
 * to open. Escape, a click outside or a new page closes it. The links are in
 * the HTML the whole time, so Google reads them too.
 */
export default function Navbar({ menu, more }: { menu: MenuPanel[]; more: { label: string; href: string }[] }) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState<string | null>(null);
  const [page, setPage] = useState(pathname);
  const header = useRef<HTMLElement>(null);

  if (page !== pathname) {
    setPage(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      header.current?.querySelector<HTMLButtonElement>(`[aria-controls="menu-${open}"]`)?.focus();
      setOpen(null);
    };
    const out = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", out);
    document.addEventListener("focusin", out);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("focusin", out);
    };
  }, [open]);

  const close = () => setOpen(null);
  const button = (id: string, label: string, on: boolean, className = "") => (
    <button
      type="button"
      aria-expanded={open === id}
      aria-controls={`menu-${id}`}
      onClick={() => setOpen(open === id ? null : id)}
      className={`${tab} ${edge(on || open === id)} ${className}`}
    >
      {label}
      <ChevronDown aria-hidden className={`h-3.5 w-3.5 shrink-0 transition-transform motion-reduce:transition-none lg:h-[18px] lg:w-[18px] ${open === id ? "rotate-180" : ""}`} strokeWidth={3} />
    </button>
  );
  const link = (href: string, label: string) => (
    <Link href={href} aria-current={pathname === href ? "page" : undefined} className={`${tab} ${edge(pathname === href)}`}>
      {label}
    </Link>
  );
  const panel =
    "absolute inset-x-0 top-full max-h-[calc(100dvh-170px)] overflow-y-auto overscroll-contain border-b-[3px] border-t-[3px] border-ink bg-white shadow-[0_18px_30px_rgba(20,23,26,.16)] lg:max-h-[calc(100dvh-90px)]";

  return (
    <header ref={header} className="site-header sticky top-0 z-50 border-b-[3px] border-ink bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-2 px-5 pt-3.5 lg:min-h-[76px] lg:flex-nowrap lg:gap-x-5 lg:px-8 lg:pt-0 xl:gap-x-[30px] xl:px-10">
        <Link href="/" className="mr-auto flex shrink-0 items-center gap-1.5 no-underline lg:gap-2.5" aria-label="Buckeye Biz Hub home">
          <img src={logo} alt="" width={40} height={40} className="h-8 w-8 lg:h-10 lg:w-10" />
          <span className="whitespace-nowrap text-[clamp(15px,4.6vw,22px)] font-extrabold leading-none tracking-[-0.015em] text-ink [font-variation-settings:'FLAR'_100,'VOLM'_55] xl:text-[25px]">
            Buckeye <span className="text-brand">Biz Hub</span>
          </span>
        </Link>
        <a
          href="tel:+16145613358"
          className="whitespace-nowrap rounded bg-ink px-[9px] py-2.5 text-[clamp(12.5px,3.6vw,15px)] font-bold leading-[1.2] text-white no-underline lg:order-3 lg:bg-transparent lg:p-0 lg:text-[17px] lg:text-ink lg:hover:underline xl:text-lg"
        >
          (614) 561-3358
        </a>
        <Link
          href={priceHref(pathname)}
          onClick={close}
          className="hidden whitespace-nowrap rounded bg-brand px-[18px] py-[15px] text-[17px] font-bold leading-[1.2] text-white no-underline hover:bg-ink lg:order-4 lg:block xl:px-[22px] xl:text-lg"
        >
          Get a price
        </Link>
        <nav aria-label="Main" className="order-3 w-full lg:order-2 lg:w-auto">
          <ul className="flex justify-between gap-1 text-[clamp(13px,4vw,16.5px)] lg:justify-start lg:gap-[18px] lg:text-[17px] xl:gap-[24px] xl:text-[18px]">
            {menu.map((m) => (
              <li key={m.id}>
                {button(m.id, m.label, m.groups.some((g) => g.items.some((i) => i.href === pathname)))}
                <div id={`menu-${m.id}`} hidden={open !== m.id} className={panel}>
                  <div className="mx-auto grid max-w-[1320px] gap-x-12 gap-y-7 px-5 pb-8 pt-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-10 lg:pb-10 lg:pt-9">
                    <div className="flex flex-col gap-x-14 gap-y-7 lg:flex-row">
                      {m.groups.map((g) => (
                        <div key={g.label} className={g.items.length > 8 ? "lg:flex-[2]" : "lg:flex-1"}>
                          <p className="mb-2 border-b-2 border-ink pb-2 text-[19px] font-extrabold leading-tight">{g.label}</p>
                          <ul className={`grid grid-cols-2 gap-x-5 ${g.items.length > 8 ? "" : "lg:grid-cols-1"}`}>
                            {g.items.map((i) => (
                              <li key={i.href}>
                                <Link href={i.href} onClick={close} aria-current={pathname === i.href ? "page" : undefined} className={item}>
                                  {i.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <Link href={m.feature.href} onClick={close} className="group hidden text-ink no-underline lg:block">
                      <img src={m.feature.img} alt={m.feature.alt} width={600} height={400} loading="lazy" decoding="async" className="block h-auto w-full" />
                      <span className="mt-3 flex items-baseline justify-between gap-4 text-[18px] font-extrabold leading-tight group-hover:underline">
                        {m.feature.name} <span className="whitespace-nowrap text-brand">from {m.feature.price}</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </li>
            ))}
            <li className="xl:hidden">
              {button("more", "More", more.some((l) => l.href === pathname))}
              <div id="menu-more" hidden={open !== "more"} className={panel}>
                <ul className="mx-auto grid max-w-[1320px] grid-cols-2 gap-x-5 px-5 pb-7 pt-5 lg:grid-cols-6 lg:px-8">
                  {more.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={close} aria-current={pathname === l.href ? "page" : undefined} className={`${item} font-semibold`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li className="hidden xl:block">{link("/pricing", "Prices")}</li>
            <li className="hidden xl:block">{link("/about", "About")}</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
