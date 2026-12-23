import type { Metadata } from "next";
import { PublicNav } from "@/components/public/PublicChrome";
import { SiteFooter } from "@/components/public/SiteFooter";
import { canonicalMetadata } from "@/lib/seo";
import { SeoJsonLd } from "@/components/public/SeoJsonLd";

export const metadata: Metadata = canonicalMetadata("/certifications", "BIS, ISO and CE Certified Capacitors | Capco Capacitors", "View Capco Capacitors' BIS, ISO and CE compliance information for motor run, PFC, lighting and custom capacitor products.", ["BIS certified capacitor manufacturer", "IS 2993 capacitor", "ISO 9001 capacitor manufacturer"]);

export default function CertificationsPage() {
  return <main className="min-h-screen bg-white text-[#020202]"><SeoJsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "CAPCO Capacitors Certifications", about: { "@type": "Organization", name: "Capco Capacitors" } }} /><PublicNav /><section className="mx-auto max-w-[1200px] px-6 py-24 lg:px-[60px]"><p className="type-caption uppercase tracking-[0.14em] text-[#58C7E8]">Quality and compliance</p><h1 className="type-display mt-5">Certifications That Support Procurement Decisions</h1><p className="type-lead mt-8 max-w-2xl text-[#595959]">Ask the Capco team for current BIS licences, ISO certifications and CE compliance documentation for your application and market.</p></section><SiteFooter /></main>;
}
