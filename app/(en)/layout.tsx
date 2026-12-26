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
    default: "SynapCart · AI shopping assistant",
    template: "%s · SynapCart",
  },
  description: site.descriptionEn,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "SynapCart · AI shopping assistant",
    description: site.descriptionEn,
    images,
  },
  twitter: {
    card: "summary_large_image",
    title: "SynapCart · AI shopping assistant",
    description: site.descriptionEn,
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

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
