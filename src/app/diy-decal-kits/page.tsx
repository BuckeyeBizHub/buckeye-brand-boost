import type { Metadata } from "next";
import DiyDecalKits from "@/views/DiyDecalKits";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Truck Decals for Business: DIY Kits or Installed | Buckeye Biz Hub",
  description:
    "Business decals for truck doors, storefronts and fleets, shipped with tools and step cards. Put them on yourself, or have them installed in Columbus.",
  path: "/diy-decal-kits",
});

export default function Page() {
  return <DiyDecalKits />;
}
