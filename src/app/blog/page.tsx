import { pageMetadata } from "@/lib/page-metadata";
import { getAllPostSummaries, getCategories } from "@/lib/blog";
import Blog from "@/views/Blog";

export const metadata = pageMetadata({
  title: "Decal, Banner, Sign and Printing How-To Guides, Free",
  description:
    "Plain how-to guides on truck decals, banners, yard signs, event displays, cards and forms for small business owners. From Buckeye Biz Hub in Ohio.",
  path: "/blog",
});

// Posts come from content/blog/*.json, read at build time.
export default function Page() {
  return <Blog posts={getAllPostSummaries()} categories={getCategories()} />;
}
