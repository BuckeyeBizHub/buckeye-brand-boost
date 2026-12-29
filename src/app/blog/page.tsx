import { pageMetadata } from "@/lib/page-metadata";
import { getAllPostSummaries, getCategories } from "@/lib/blog";
import Blog from "@/views/Blog";

export const metadata = pageMetadata({
  title: "Decal, Banner and Printing How-To Guides, Columbus Ohio",
  description:
    "Plain how-to guides on truck decals, banners, yard signs, event displays, cards and forms for Columbus and Central Ohio businesses. By David Stein.",
  path: "/blog",
});

// Posts come from content/blog/*.json, read at build time.
export default function Page() {
  return <Blog posts={getAllPostSummaries()} categories={getCategories()} />;
}
