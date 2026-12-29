import Link from "next/link";
import { breadcrumbLd } from "@/lib/schema";
import { CtaBand, Crumbs } from "@/components/site/blocks";
import { WRAP } from "@/components/site/product";
import { JsonLd } from "@/components/site/ui";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogPostSummary } from "@/lib/blog-utils";
import BlogBrowser from "./BlogBrowser";

interface BlogProps {
  /** All posts, newest first (loaded from content/blog by the server page). */
  posts: BlogPostSummary[];
  categories: BlogCategory[];
}

const LINKS: [string, string][] = [
  ["Truck and door decal kits", "/diy-decal-kits"],
  ["Banners and flags", "/banners-and-flags"],
  ["Yard signs", "/yard-signs-and-signage"],
  ["Trade show displays", "/trade-show-displays"],
  ["Business cards", "/business-cards-printing"],
  ["Work orders", "/carbonless-forms"],
];

export default function Blog({ posts, categories }: BlogProps) {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section className={cn(WRAP, "pb-9 pt-7 md:pb-12 md:pt-10")}>
        <Crumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />
        <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)]">How to measure it, hang it and order it</h1>
        <p className="mt-6 max-w-[58ch] text-[1.2rem] leading-relaxed text-body">
          Measuring a truck door, hanging a banner, picking paper. Plain guides on decals, signs and printing for Columbus
          and Central Ohio businesses.
        </p>
      </section>

      <div className={cn(WRAP, "pb-14 md:pb-20")}>
        <BlogBrowser posts={posts} categories={categories} />
      </div>

      <section className="bg-cream">
        <div className={cn(WRAP, "grid gap-x-16 gap-y-7 py-14 md:grid-cols-[1fr_1.5fr]")}>
          <h2 className="text-[clamp(1.95rem,3.9vw,3.1rem)]">Rather just order it?</h2>
          <ul className="grid gap-x-10 border-ink sm:grid-cols-2">
            {LINKS.map(([name, href]) => (
              <li key={href} className="border-t-[3px] border-ink py-3.5">
                <Link href={href} className="font-display text-[1.3rem] leading-tight no-underline hover:text-brand">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Ready to put it to work?" body="Send us the size and how many. We'll have a price back within 24 hours." />
    </>
  );
}
