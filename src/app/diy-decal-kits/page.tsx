import type { Metadata } from "next";
import DiyDecalKits from "@/views/DiyDecalKits";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "DIY Truck Door Decals and Shop Door Kits, Columbus Ohio",
  description:
    "Truck and shop door decals you put on yourself, with the tools and a card for every step. Kits from $99. Or have them installed around Columbus, Ohio.",
  path: "/diy-decal-kits",
});

export default function Page() {
  return <DiyDecalKits />;
}
