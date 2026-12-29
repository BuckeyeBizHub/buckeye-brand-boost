import type { Metadata } from "next";
import Index from "@/views/Index";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Truck Decals, Banners, Signs and Printing in Columbus, Ohio",
  description:
    "Truck decals you put on yourself, banners, signs, event tents, cards, forms and shirts for Columbus businesses. You approve a proof first. Kits from $99.",
  path: "/",
});

export default function Page() {
  return <Index />;
}
