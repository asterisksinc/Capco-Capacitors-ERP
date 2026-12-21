import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { PublicFooter, PublicNav } from "@/components/public/PublicChrome";
import ProductCategoryGrid from "@/components/public/ProductCategoryGrid";
import ExportMarketsSection from "@/components/public/ExportMarketsSection";
import { exportMarkets, WhereWeOperateSection } from "@/components/public/WhereWeOperateSection";

export function GlobalSolutionsView() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#020202]">
      <PublicNav />

      <section className="relative isolate overflow-hidden bg-[#020202] px-6 pb-20 pt-28 text-white lg:px-[60px] lg:pb-28 lg:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgba(88,199,232,.22),transparent_34%),linear-gradient(120deg,#020202_25%,#101b22_100%)]" />
        <div className="relative z-10 mx-auto grid max-w-[1800px] gap-14 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[.12em] text-[#58c7e8]">
              <span className="h-1.5 w-1.5 bg-[#58c7e8]" /> Global Solutions
            </p>
            <h1 className="mt-7 max-w-[920px] text-[clamp(54px,8vw,118px)] font-normal leading-[.92] tracking-[-.065em]">
              Capacitors built for markets everywhere.
            </h1>
            <p className="type-lead mt-8 max-w-[640px] text-white/70">
              From India to the world, CAPCO supplies dependable capacitor solutions for OEMs, distributors and infrastructure partners with the documentation, standards and lead times each market requires.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="#export-markets" className="inline-flex min-h-[56px] items-center justify-between gap-8 bg-[#58c7e8] px-5 py-4 text-[14px] font-semibold text-[#020202]" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)" }}>
                <span>Explore our markets</span><ArrowRight size={17} />
              </Link>
              <a href="/catalogs/capco-product-catalog.pdf" download="CAPCO-Catalog.pdf" className="inline-flex min-h-[56px] items-center gap-4 border border-white/30 px-5 py-4 text-[14px] font-semibold text-white transition hover:border-white">
                <span>Download catalog</span><Download size={17} />
              </a>
            </div>
          </div>
          <div className="hidden lg:block lg:pb-3">
            <div className="ml-auto max-w-[380px] border-l border-white/25 pl-7">
              <p className="text-[12px] uppercase tracking-[.12em] text-white/50">Our global promise</p>
              <p className="mt-5 text-[24px] leading-[1.2] tracking-[-.03em]">Consistent engineering, reliable supply and market-ready compliance.</p>
              <div className="mt-12 grid grid-cols-2 gap-5 border-t border-white/15 pt-5 text-[12px] uppercase tracking-[.1em] text-white/60">
                <span><strong className="block text-3xl font-normal text-white">9+</strong>Countries served</span>
                <span><strong className="block text-3xl font-normal text-white">30+</strong>Years of trust</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-8 bg-white [clip-path:polygon(0_0,59%_0,62%_100%,100%_100%,0_100%)]" />
      </section>

      <section className="px-6 py-16 lg:px-[60px] lg:py-24">
        <div className="mx-auto grid max-w-[1800px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="type-small flex items-center gap-2 font-medium uppercase tracking-normal"><span className="h-[6px] w-[6px] bg-[#58C7E8]" /> Built for every market</p>
            <h2 className="type-h2 mt-5 max-w-[760px] font-normal">One manufacturing backbone. A world of applications.</h2>
          </div>
          <p className="type-body max-w-[620px] text-[#595959] lg:justify-self-end">Use CAPCO as your dependable capacitor partner across product categories, export regions and OEM programmes. Existing engineering, testing and dispatch capabilities scale with your requirements.</p>
        </div>
      </section>

      <section className="bg-[#f5f7fa] px-6 py-16 lg:px-[60px] lg:py-24">
        <div className="mx-auto max-w-[1800px]">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div><p className="type-small flex items-center gap-2 font-medium uppercase tracking-normal"><span className="h-[6px] w-[6px] bg-[#58C7E8]" /> Complete capacitor solutions</p><h2 className="type-h2 mt-5 font-normal">Browse by Product Category</h2></div>
            <Link href="/products" className="inline-flex items-center gap-3 text-sm font-semibold">View all products <ArrowRight size={16} /></Link>
          </div>
          <ProductCategoryGrid className="mt-12" />
        </div>
      </section>

      <ExportMarketsSection />
      <WhereWeOperateSection locations={exportMarkets} />

      <section className="bg-[#020202] px-6 py-20 text-white lg:px-[60px] lg:py-28">
        <div className="mx-auto flex max-w-[1800px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div><p className="type-small flex items-center gap-2 font-medium uppercase tracking-normal text-white"><span className="h-[6px] w-[6px] bg-[#58C7E8]" /> Ready to partner</p><h2 className="type-h2 mt-5 max-w-[800px] font-normal">Let&apos;s build your next supply programme.</h2></div>
          <Link href="/contact?category=export#enquiry-form" className="inline-flex min-h-[56px] items-center justify-between gap-8 bg-[#58c7e8] px-5 py-4 text-sm font-semibold text-[#020202]" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)" }}><span>Talk to our export team</span><ArrowRight size={17} /></Link>
        </div>
      </section>
      <PublicFooter ctaTitle="Ready to build?" ctaButton="Start a Project" />
    </main>
  );
}
