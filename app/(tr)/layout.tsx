import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/SiteShell";
import { SITE_URL, site } from "@/lib/site";
import "../globals.css";

// app/opengraph-image.png; set here because the file sits above the two root layouts.
const images = [{ url: "/opengraph-image.png", width: 1200, height: 630 }];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // iOS Smart App Banner; only rendered once the real App Store id is set in lib/site.ts.
  ...(/^0+$/.test(site.appStoreId) ? {} : { itunes: { appId: site.appStoreId } }),
  title: {
    default: "SynapCart · Yapay zekâ destekli alışveriş asistanı",
    template: "%s · SynapCart",
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["alışveriş asistanı", "yapay zekâ", "fiyat karşılaştırma", "ürün önerisi", "SynapCart"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.name,
    url: "/",
    title: "SynapCart · Yapay zekâ destekli alışveriş asistanı",
    description: site.description,
    images,
  },
  twitter: {
    card: "summary_large_image",
    title: "SynapCart · Yapay zekâ destekli alışveriş asistanı",
    description: site.description,
    images,
  },
  other: {
    "google-play-app": `app-id=${site.packageName}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#060B14",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="tr">{children}</SiteShell>;
}
