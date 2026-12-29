import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, Commissioner } from "next/font/google";
import Providers from "./providers";
import Navbar from "@/components/Navbar";
import { MENU, MORE } from "@/content/menu";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import GA4PageTracker from "@/components/GA4PageTracker";
import BackToTop from "@/components/BackToTop";
import MobileCTABar from "@/components/MobileCTABar";
import MetaPixel from "@/components/MetaPixel";
import { META_DOMAIN_VERIFICATION } from "@/lib/tracking";
import { METRO, SHIPS_TO } from "@/lib/schema";
import { SITE_URL } from "@/lib/structured-data";
import "@/index.css";

// Commissioner is the page font (flare and volume axes for the headlines).
// Archivo is only for the lettering on the product pictures.
const commissioner = Commissioner({ subsets: ["latin"], variable: "--font-commissioner", display: "swap", axes: ["FLAR", "VOLM"] });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap", preload: false, axes: ["wdth"] });

const GA4_ID = "G-WY6SCF05ZZ";

// Pages set their own title, description and canonical. Only site-wide
// defaults live here, so no page inherits the homepage's canonical.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "Buckeye Biz Hub" }],
  verification: { google: "GlfdZ2a56ajoxopx3uMFjqsApqB1sliewFOTh4LmI-c" },
  other: { "facebook-domain-verification": META_DOMAIN_VERIFICATION },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
};

// One LocalBusiness record for the whole site. The old site also claimed a
// 5.0 rating from 500 reviews and three unnamed reviews; those are gone until
// there are real reviews to point at.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: "Buckeye Biz Hub",
  description:
    "Custom labels, decals, vehicle lettering, signs, business printing, custom apparel and decal kits. Based in Columbus, Ohio, shipping anywhere in the US. Decal installs around Columbus only.",
  url: `${SITE_URL}/`,
  telephone: "+1-614-561-3358",
  email: "david@buckeyebizhub.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1193 Virginia Ave",
    addressLocality: "Columbus",
    addressRegion: "OH",
    postalCode: "43212",
    addressCountry: "US",
  },
  image: `${SITE_URL}/assets/product-collage-hero.jpg`,
  logo: `${SITE_URL}/assets/buckeye-logo.png`,
  areaServed: [SHIPS_TO, ...METRO.map((name) => ({ "@type": "City", name }))],
  sameAs: [
    "https://www.facebook.com/BuckeyeBizHub",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${commissioner.variable} ${archivo.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
        {/* Plain script, not next/script: gtag has to exist before React runs, or
            GA4PageTracker skips the first page of the visit. The library below
            still loads late and works through the queue. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}',{send_page_view:false});`,
          }}
        />
        <Providers>
          <ScrollToTop />
          <GA4PageTracker />
          <MetaPixel />
          <Navbar menu={MENU} more={MORE} />
          <main id="main-content">{children}</main>
          <Footer />
          <BackToTop />
          <MobileCTABar />
        </Providers>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
