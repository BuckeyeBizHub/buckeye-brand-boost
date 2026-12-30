import { test, expect } from "vitest";
import { PRODUCTS, INDUSTRIES, getProduct, getIndustry } from "@/content/catalog";
import { SITE_ROUTES } from "@/lib/site-routes";
import fs from "node:fs";
test("every product link, industry link and page photo resolves", () => {
  const bad: string[] = [];
  for (const p of PRODUCTS) {
    for (const s of [...p.related, ...(p.children ?? []).flatMap((c) => c.slugs)]) if (!getProduct(s)) bad.push(`${p.slug} -> ${s}`);
    for (const s of p.industries ?? []) if (!getIndustry(s)) bad.push(`${p.slug} -> ind ${s}`);
    for (const img of [p.hero, ...p.sections.map((x) => x.image).filter(Boolean)]) if (!fs.existsSync("public" + img!.src)) bad.push(`${p.slug} img ${img!.src}`);
  }
  for (const i of INDUSTRIES) for (const s of [...i.first.map((f) => f.href), ...i.rest.map((r) => r[2])]) if (!getProduct(s.slice(1))) bad.push(`${i.slug} -> ${s}`);
  const slugs = PRODUCTS.map((p) => p.slug);
  expect(slugs.length).toBe(new Set(slugs).size);
  expect(bad).toEqual([]);
});

// The only outside links in page copy: the boat number, back glass, glass door and ADA sign rules.
const OFFICIAL = ["https://www.law.cornell.edu/cfr/text/33/173.27", "https://codes.ohio.gov/ohio-administrative-code/rule-1501:47-1-07", "https://codes.ohio.gov/ohio-administrative-code/rule-4501-41-03", "https://www.law.cornell.edu/regulations/new-york/12-NYCRR-47.8", "https://www.access-board.gov/ada/guides/chapter-7-signs"];

test("links inside page copy point at real product or industry pages", () => {
  const bad: string[] = [];
  let found = 0;
  for (const p of [...PRODUCTS, ...INDUSTRIES]) {
    // Sections, "also", answers, "when this, pick that": every string on the page.
    for (const body of [JSON.stringify(p)]) {
      for (const m of body.matchAll(/\[[^\]]+\]\(([^)]*)\)/g)) {
        found++;
        if (OFFICIAL.includes(m[1])) continue;
        const slug = m[1].replace(/^\//, "");
        if (!m[1].startsWith("/") || (!getProduct(slug) && !getIndustry(slug) && !SITE_ROUTES.includes(m[1]))) bad.push(`${p.slug} -> ${m[1]}`);
      }
    }
  }
  expect(found).toBeGreaterThan(0);
  expect(bad).toEqual([]);
});
