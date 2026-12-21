import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PublicNav } from "@/components/public/PublicChrome";
import { SiteFooter } from "@/components/public/SiteFooter";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = canonicalMetadata("/awards", "Awards and Achievements | Capco Capacitors Hyderabad", "Recognitions earned by Capco Capacitors across manufacturing, quality and business excellence.", ["capacitor manufacturer awards India", "Capco achievements"]);

export default function AwardsPage() {
  redirect("/gallery?filter=awards");
  return <main className="min-h-screen bg-white text-[#020202]"><PublicNav /><section className="mx-auto max-w-[1200px] px-6 py-24 lg:px-[60px]"><p className="type-caption uppercase tracking-[0.14em] text-[#58C7E8]">Capco Capacitors</p><h1 className="type-display mt-5">Recognition Built on Consistency</h1><p className="type-lead mt-8 max-w-2xl text-[#595959]">Explore Capco&apos;s manufacturing, quality and business milestones. Certification and award documentation is available for procurement review on request.</p></section><SiteFooter /></main>;
}
