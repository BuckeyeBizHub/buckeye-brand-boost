import type { Metadata } from "next";
import DiyDecalKits from "@/views/DiyDecalKits";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Truck Door Decals for Business, Kits From $99 With Tools",
  description:
    "Truck and shop door decals you put on yourself, with the tools and step cards. Kits from $99, shipped anywhere in the US. Installed around Columbus, Ohio only.",
  path: "/diy-decal-kits",
});

export default function Page() {
  return <DiyDecalKits />;
}
