import type { Metadata } from "next";
import Index from "@/views/Index";
import { getAllPostSummaries } from "@/lib/blog";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "DIY Business Decals, Truck Lettering and Labels | Buckeye Biz Hub",
  description:
    "Truck and shop door decals you put on yourself, with the tools and steps for your job. Or have them installed in Columbus. Labels, signs and printing too.",
  path: "/",
});

export default function Page() {
  return <Index latestPosts={getAllPostSummaries().slice(0, 3)} />;
}
