"use client";
/* eslint-disable @next/next/no-img-element */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import HomeHero from "@/components/public/HomeHero";
import ProductCategoryGrid from "@/components/public/ProductCategoryGrid";
import ExportMarketsSection, { type ExportRegion } from "@/components/public/ExportMarketsSection";
import ManufacturingProcessSection from "@/components/public/ManufacturingProcessSection";
import { PlantFacilitiesSection } from "@/components/public/PlantFacilitiesSection";
import { PublicFaqSection } from "@/components/public/PublicChrome";
import { PartnerCtaSection, SiteFooter } from "@/components/public/SiteFooter";
import globalHero from "@/components/public/gobalhero.png";

const QUOTE_HREF = "/contact?category=export#enquiry-form";
const CATALOG_HREF = "/catalogs/capco-product-catalog.pdf";

/** Set to the verified count of countries supplied (e.g. "12+"); the card stays hidden while empty. */
const COUNTRIES_SERVED = "";

const KPIS: [string, string][] = [
  ["1000+", "Dealers Network"],
  ...(COUNTRIES_SERVED ? [[COUNTRIES_SERVED, "Countries Served"] as [string, string]] : []),
  ["32+", "Years Manufacturing"],
];

const WHY_CARDS = [
  {
    title: "Integrated Manufacturing",
    body: "In-house BOPP film metallisation and capacitor production support control over materials and process consistency, from film to finished unit.",
    cta: "Explore Our Facility",
    href: "/about#manufacturing-line",
    image: "/home/why-metallisation.jpg",
    alt: "CAPCO in-house vacuum metallisation chamber and film winding machine",
  },
  {
    title: "Documented Compliance",
    body: "BIS licences, ISO 9001 and ISO 45001 certification and CE compliance documents support supplier qualification for importers and OEMs.",
    cta: "View Certifications",
    href: "/gallery?filter=certifications",
    image: "/home/why-certified.jpg",
    alt: "CAPCO quality inspector measuring a capacitor beside test equipment",
  },
  {
    title: "Specification-Led Supply",
    body: "From motor run and motor start to power factor and solar applications, we align ratings, case types and terminations with your market and application needs.",
    cta: "Discuss Your Requirement",
    href: QUOTE_HREF,
    image: "/solutions/oem-equipment.jpg",
    alt: "CAPCO capacitors built to equipment manufacturer specifications",
  },
] as const;

const REGIONS: readonly ExportRegion[] = [
  {
    code: "01",
    name: "Middle East & GCC",
    summary: "Long-standing distributor network supplying HVAC, pump and panel builders across the Gulf.",
    countries: ["UAE", "Saudi Arabia", "Oman", "Qatar", "Kuwait"],
    compliance: "CE / GSO / SASO",
    products: "Motor run & AC capacitors",
  },
  {
    code: "02",
    name: "South Asia Neighbours",
    summary: "Short lead times and shared standards make CAPCO a preferred regional OEM partner.",
    countries: ["Nepal", "Bangladesh", "Sri Lanka", "Bhutan"],
    compliance: "IEC / SLS / BSTI",
    products: "Fan, motor & PF capacitors",
  },
  {
    code: "03",
    name: "African Continent",
    summary: "Rugged, type-tested designs built for unstable grids and high ambient temperatures.",
    countries: ["Kenya", "Nigeria", "Tanzania", "Ethiopia", "Egypt"],
    compliance: "SONCAP / PVOC / IEC",
    products: "Power factor & motor run",
  },
  {
    code: "04",
    name: "North America",
    summary: "Private-label and OEM supply programmes with full documentation and batch traceability.",
    countries: ["USA", "Canada", "Mexico"],
    compliance: "UL recognised components",
    products: "Motor run & start capacitors",
  },
];

const EXPORT_STATS = [
  { value: "9+", label: "Countries served" },
  { value: "4", label: "Export regions" },
  { value: "100%", label: "Pre-dispatch inspection" },
  { value: "48h", label: "Export docs turnaround" },
];

const FAQS = [
  { q: "Does CAPCO export capacitors?", a: "Yes. CAPCO began exporting in 2012, with supply to the Middle East and South East Asia. We also welcome enquiries from other regions." },
  { q: "Who can enquire about international supply?", a: "Importers, distributors, wholesalers, OEMs and project buyers who need capacitors for motor, fan, appliance, lighting or power factor applications." },
  { q: "Which capacitor types are available for export?", a: "Our range includes MPP film, fan, motor run and motor start, submersible panel, AC, refrigeration and washing machine, lighting and UV, power factor (cylindrical and box type), capacitor banks and custom capacitors. Availability for each market depends on ratings and compliance requirements." },
  { q: "Can you manufacture capacitors to custom specifications?", a: "Yes, we offer custom capacitors. Share capacitance, voltage, frequency, case dimensions, terminal type and application, and our team will review feasibility." },
  { q: "What certifications does CAPCO hold?", a: "CAPCO holds BIS licences for shunt power capacitors (IS 13340), a.c. motor capacitors (IS 2993 Part 1) and motor start capacitors (IS 2993 Part 2). It also holds ISO 9001:2015 and ISO 45001:2018 certification and CE compliance documents. Our Certifications page lists current scope and validity." },
  { q: "Are your capacitors CE compliant?", a: "We hold CE Certificates of Compliance for the EMC and Low Voltage Directives. Please contact us to confirm that your specific product and rating are covered." },
  { q: "Can you support documentation for import clearance?", a: "We can share applicable certificates, test documentation and product data for your enquiry. Requirements vary by country, so please tell us your destination market." },
  { q: "What is the minimum order quantity?", a: "MOQ depends on the product, rating and whether the order is standard or custom. Send us your requirement and we will advise." },
  { q: "Can you supply private-label or OEM-branded capacitors?", a: "Share your branding, packaging and specification requirements, and our team will confirm what we can support for your order." },
  { q: "How do I request a quotation?", a: "Use the Request an Export Quote button, or email us with the product type, ratings, quantity, destination country and delivery timeline. Our team will respond with the next steps." },
  { q: "What are the payment and shipping terms?", a: "Terms are agreed per order, based on destination, volume and product type. We discuss these when we quote." },
  { q: "Can you become our long-term supplier or distribution partner?", a: "We welcome long-term partnerships. Contact us with your market, channel and product interests, and we will discuss how we can work together." },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-[14px] font-medium uppercase tracking-normal text-[#020202]">
      <span className="h-1.5 w-1.5 bg-[#58c7e8]" />
      {children}
    </div>
  );
}

export function GlobalSolutionsView() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#020202]">
      {/* 1. Hero (shared with home / About / Solutions) */}
      <HomeHero
        id="global-hero-title"
        image={globalHero}
        imageAlt="CAPCO capacitor manufacturing for international buyers"
        description={<>Since 1994, CAPCO has manufactured capacitors for motor, fan, appliance, lighting and power factor applications. Since 2012, we have supplied international buyers. We work with importers, distributors and OEMs to deliver specification-led capacitor solutions, supported by BIS licences, ISO management systems and CE compliance documentation.</>}
        tags={["Global Solutions", "Export & International Supply"]}
        title={["Indian Capacitor Manufacturing,", "Engineered for Global Requirements."]}
        primary={{ label: "Request an Export Quote", href: QUOTE_HREF }}
        secondary={{ label: "Download Product Catalogue", href: CATALOG_HREF, download: "CAPCO-Product-Catalogue.pdf" }}
        cutColor="#f5f5f5"
        overlay
      />

      {/* 2. KPI cards (home page strip design) */}
      <section aria-label="CAPCO at a glance" className={`grid border-b border-[#e4e4e4] bg-[#f5f5f5] ${KPIS.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {KPIS.map(([value, label]) => (
          <div key={label} className="flex min-h-[124px] flex-col items-center justify-center border-[#e4e4e4] py-8 md:min-h-[200px] md:border-r">
            <strong className="text-[30px] font-normal leading-none tracking-[-0.03em] md:text-[40px]">{value}</strong>
            <span className="mt-3 text-[15px] text-[#595959] md:text-base">{label}</span>
          </div>
        ))}
      </section>

      {/* 3. Why CAPCO (home page feature rows) */}
      <div className="home-page">
        <section id="why" className="px-6 py-20 lg:px-[60px] lg:py-[100px]">
          <div className="mx-auto grid max-w-[1800px] gap-10 lg:grid-cols-[minmax(0,680fr)_minmax(0,612fr)]">
            <div>
              <Eyebrow>Why CAPCO</Eyebrow>
              <h2 className="type-h2 mt-6 font-normal">A Manufacturing Partner Built for International Supply</h2>
            </div>
            <p className="self-center text-[18px] leading-[1.5] text-[#595959] lg:max-w-[600px] lg:justify-self-end lg:text-[20px]">
              International buyers need consistent specifications, documented compliance and dependable communication. CAPCO combines in-house film metallisation, a dedicated production facility near Hyderabad and a broad capacitor range. This lets us support both standard catalogue requirements and application-specific builds.
            </p>
          </div>
        </section>

        <section aria-label="Why international buyers choose CAPCO" className="px-6 lg:px-[60px]">
          <div className="mx-auto max-w-[1800px] border-b border-[#e4e4e4]">
            {WHY_CARDS.map((card) => (
              <article className="feature-row" key={card.title}>
                <div className="feature-image overflow-hidden">
                  <Image src={card.image} alt={card.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                </div>
                <div className="feature-copy">
                  <div><img src="/figma/home/85f0e.svg" alt="" /><h3>{card.title}</h3></div>
                  <p>{card.body}</p>
                  <Link href={card.href} className="home-button home-button--muted">
                    <span>{card.cta}</span>
                    <img src="/figma/solutions/a9bc9.svg" alt="" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* 4. Export markets */}
      <div className="mt-20 lg:mt-[100px]">
        <ExportMarketsSection
          title="Supplying the Middle East and South East Asia, Open to New Markets"
          description="CAPCO began exporting in 2012, with supply to buyers in the Middle East and South East Asia. We welcome enquiries from importers, distributors and OEMs in other regions. Each market has its own standards and documentation requirements, so we review these with you before quoting."
          regions={REGIONS}
          stats={EXPORT_STATS}
        />
      </div>

      {/* 5. Export-ready portfolio */}
      <section className="px-6 py-20 lg:px-[60px] lg:py-[100px]">
        <div className="mx-auto max-w-[1800px]">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Export-Ready Portfolio</Eyebrow>
              <h2 className="type-h2 mt-5 font-normal">Capacitor Solutions for<br className="hidden sm:block" /> Global Applications</h2>
            </div>
            <a href={CATALOG_HREF} download="CAPCO-Product-Catalogue.pdf" className="inline-flex min-h-[56px] items-center justify-between gap-8 bg-[#58c7e8] px-5 py-4 text-[14px] font-semibold text-[#020202]" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)" }}>
              <span>Download Product Catalogue</span><Download size={17} />
            </a>
          </div>
          <ProductCategoryGrid className="mt-12" />
          <Link href="/products" className="mt-10 inline-flex items-center gap-3 text-sm font-semibold">View all products <ArrowRight size={16} /></Link>
        </div>
      </section>

      {/* 6. From raw film to final capacitor */}
      <ManufacturingProcessSection id="manufacturing-line" className="bg-[#EEFAFF]" />

      {/* 7. FAQ */}
      <PublicFaqSection eyebrow="FAQs" title="Answers for International Buyers" items={FAQS} />

      {/* 8. Plant facilities */}
      <PlantFacilitiesSection />

      {/* 9. CTA + footer */}
      <PartnerCtaSection
        body="Tell us your product type, ratings, quantity, destination country and delivery timeline, and our export team will respond with the next steps."
        button="Request an Export Quote"
        href={QUOTE_HREF}
      />
      <SiteFooter showPartnerCta={false} />
    </main>
  );
}
