import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://capco-psi.vercel.app"),
  title: { default: "Capacitor Manufacturer in India | Capco Capacitors", template: "%s | Capco Capacitors" },
  description: "BIS and CE certified capacitor manufacturer since 1994. MPP film, fan, motor, lighting and PFC capacitors for OEMs, dealers and global industrial buyers.",
  keywords: ["capacitor manufacturer India", "CAPCO Capacitors", "BIS certified capacitors", "PFC capacitors", "motor run capacitors"],
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "CAPCO Capacitors", title: "Capacitor Manufacturer in India | Capco Capacitors", description: "BIS and CE certified capacitors since 1994 for OEMs, dealers and global buyers." },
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
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

