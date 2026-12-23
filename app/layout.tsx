import type { Metadata, Viewport } from "next";
import { AppProviders } from "@/components/AppProviders";
import { SeoJsonLd } from "@/components/public/SeoJsonLd";
import { SITE_URL, organizationSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Capacitor Manufacturer in India | Capco Capacitors", template: "%s" },
  description: "BIS and CE certified capacitor manufacturer since 1994. MPP film, fan, motor, lighting and PFC capacitors for OEMs, dealers and global industrial buyers.",
  keywords: ["capacitor manufacturer India", "CAPCO Capacitors", "BIS certified capacitors", "PFC capacitors", "motor run capacitors"],
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL, languages: { "en-IN": SITE_URL, "x-default": `${SITE_URL}/regions/global` } },
  openGraph: { type: "website", siteName: "CAPCO Capacitors", title: "Capacitor Manufacturer in India | Capco Capacitors", description: "BIS and CE certified capacitors since 1994 for OEMs, dealers and global buyers.", url: SITE_URL },
  twitter: { card: "summary", title: "Capacitor Manufacturer in India | Capco Capacitors", description: "BIS and CE certified capacitors since 1994 for OEMs, dealers and global buyers." },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="min-h-full">
        <SeoJsonLd data={[{ ...organizationSchema, "@id": `${SITE_URL}/#organization` }, websiteSchema]} />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

