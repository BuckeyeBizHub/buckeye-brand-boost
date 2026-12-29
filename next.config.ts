import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import { GOOGLE_RATING, WRITE_REVIEW_URL } from "./src/content/reviews";

// Real 301s. The Lovable site faked these in the browser after the old page
// had already loaded, so search engines never saw them.
const PERMANENT_REDIRECTS: [string, string][] = [
  ["/brochures-and-business-printing", "/business-printing"],
  ["/promo-products", "/promotional-products"],
  ["/promo", "/promotional-products"],
  ["/wraps", "/vehicle-wraps"],
  ["/cards", "/business-printing"],
  ["/seo", "/local-seo"],
  ["/apparel", "/custom-apparel"],
  ["/signs", "/yard-signs-and-signage"],
  ["/signage", "/yard-signs-and-signage"],
  ["/rebrand", "/full-rebrand-kits"],
  ["/web-design", "/website-design"],
  ["/business-cards", "/business-cards-printing"],
  ["/branded-apparel-and-uniforms", "/custom-apparel"],
  ["/vehicle-wraps-and-fleet-branding", "/vehicle-wraps"],
  ["/decals", "/decals-and-stickers"],
  ["/vehicle-branding", "/vehicle-lettering"],
  ["/fleet-wraps", "/fleet-decals"],
  // Two old posts that sold wraps (Dec 29, 2026).
  ["/blog/vehicle-branding", "/blog/fleet-vehicle-branding-ohio-2026"],
  ["/blog/promoting-wraps-social-media-best-practices-2026", "/blog/fleet-vehicle-branding-ohio-2026"],
  ["/testimonials", "/about"],
  ["/admin/photos", "/"],
  ["/domain-check", "/"],
  // Oct 2026 rebuild: pages merged or renamed.
  ["/vehicle-decals", "/vehicle-lettering"],
  ["/large-format-printing", "/banners-and-flags"],
  ["/graduation-2026", "/banners-and-flags"],
  ["/portfolio", "/services"],
  ["/labels", "/custom-labels"],
  ["/stickers", "/decals-and-stickers"],
  ["/magnets", "/car-magnets"],
  ["/eddm", "/eddm-postcards"],
  ["/flyers", "/flyers-and-brochures"],
  ["/brochures", "/flyers-and-brochures"],
  // Old quote link from the WordPress blog.
  ["/quote", "/contact"],
  // Dead addresses people still land on (Analytics, Dec 29, 2026).
  ["/contact-us", "/contact"],
  ["/pages/contact", "/contact"],
  ["/pages/contact-us", "/contact"],
  ["/products", "/services"],
  // Dead old printing and folder URLs, sent to the closest live page.
  ["/business-printing-columbus", "/business-printing"],
  ["/custom-printing-columbus", "/business-printing"],
  ["/real-estate-printing", "/real-estate"],
  ["/custom-die-cut-folders", "/presentation-folders"],
  ["/branded-folders-columbus", "/presentation-folders"],
  ["/presentation-folders-columbus", "/presentation-folders"],
  ["/corporate-folders-columbus", "/presentation-folders"],
  ["/eco-friendly-folders-columbus", "/presentation-folders"],
  // Oct 2026 apparel section: the single apparel page split into a hub,
  // decoration pages and garment pages.
  ["/embroidered-apparel", "/embroidery"],
];

// The old WordPress blog. Once buckeyebizhub.blog points at this Vercel
// project, every request on that host lands here: posts keep their slug
// under /blog, and anything else (home, categories, feeds) goes to /blog.
const SITE = "https://www.buckeyebizhub.com";
const OLD_BLOG_HOSTS = ["buckeyebizhub.blog", "www.buckeyebizhub.blog"];
const OLD_BLOG_SLUGS = fs
  .readdirSync(path.join(process.cwd(), "content", "blog"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.slice(0, -".json".length));

/** Posts taken down since the move. On the old blog host they go where the new address goes. */
const RETIRED_POSTS = ["vehicle-branding", "promoting-wraps-social-media-best-practices-2026"];

function oldBlogRedirects() {
  return OLD_BLOG_HOSTS.flatMap((host) => {
    const has = [{ type: "host" as const, value: host }];
    return [
      ...OLD_BLOG_SLUGS.map((slug) => ({
        source: `/${slug}`,
        has,
        destination: `${SITE}/blog/${slug}`,
        statusCode: 301 as const,
      })),
      ...RETIRED_POSTS.map((slug) => ({
        source: `/${slug}`,
        has,
        destination: `${SITE}/blog/fleet-vehicle-branding-ohio-2026`,
        statusCode: 301 as const,
      })),
      { source: "/:path*", has, destination: `${SITE}/blog`, statusCode: 301 as const },
    ];
  });
}

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      ...oldBlogRedirects(),
      // Short links for cards, emails and texts. 302, so they can change later.
      { source: "/review", destination: WRITE_REVIEW_URL, statusCode: 302 as const },
      { source: "/reviews", destination: GOOGLE_RATING.url, statusCode: 302 as const },
      ...PERMANENT_REDIRECTS.map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
    ];
  },
};

export default nextConfig;
