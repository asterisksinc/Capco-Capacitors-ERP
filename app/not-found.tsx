import Link from "next/link";
import { PublicNav } from "@/components/public/PublicChrome";
import { SiteFooter } from "@/components/public/SiteFooter";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white text-[#020202]">
      <PublicNav />
      <section className="mx-auto max-w-[1200px] px-6 py-32 lg:px-[60px]">
        <p className="type-caption uppercase tracking-[0.14em] text-[#58C7E8]">404 · Page not found</p>
        <h1 className="type-display mt-5 font-normal">That page is not available.</h1>
        <p className="type-lead mt-7 max-w-2xl text-[#595959]">Use the product catalogue or contact CAPCO for help finding the right capacitor solution.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/products" className="bg-[#58C7E8] px-5 py-4 text-sm font-semibold">Browse products</Link>
          <Link href="/contact" className="bg-[#020202] px-5 py-4 text-sm font-semibold text-white">Contact sales</Link>
        </div>
      </section>
      <SiteFooter showPartnerCta={false} />
    </main>
  );
}
