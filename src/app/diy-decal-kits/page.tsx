import type { Metadata } from "next";
import DiyDecalKits from "@/views/DiyDecalKits";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Truck Decals for Business in Columbus, Ohio, Kits From $99",
  description:
    "Truck and shop door decals you put on yourself, with the tools and a card for every step. Kits from $99. Or have them installed around Columbus, Ohio.",
  path: "/diy-decal-kits",
});

export default function Page() {
  return <DiyDecalKits />;
}
