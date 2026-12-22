"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import HomeHero from "@/components/public/HomeHero";
import ProductCategoryGrid from "@/components/public/ProductCategoryGrid";
import { CertificationStrip } from "@/components/public/CertificationStrip";
import { useState } from "react";
import {
  ArrowRight,
  Download,
  Plus,
} from "lucide-react";
import {
  PublicFooter,
  PublicFaqSection,
} from "@/components/public/PublicChrome";
import { exportMarkets, WhereWeOperateSection } from "@/components/public/WhereWeOperateSection";

const oemCapabilities = [
  {
    title: "Custom Metallization (Leybold Germany)",
    body: "Zinc/Aluminium alloy formulations tailored to your exact capacitance, voltage, dielectric strength, and self-healing requirements. Vacuum-deposited via Leybold equipment.",
  },
  {
    title: "Terminal & Housing Configuration",
    body: "Wide selection of terminal styles (Faston tabs, solder pins, flexible insulated wire leads) and flame-retardant plastic or aluminium canister housings engineered to fit your chassis envelope.",
  },
  {
    title: "Prototype & Testing",
    body: "Rapid turnaround on functional evaluation prototypes (10 to 50 sample units) delivered within 7–10 days.",
  },
  {
    title: "Technical Documentation",
    body: "Complete OEM compliance dossier including BIS certification certificates and CE declarations of conformity.",
  },
] as const;



const oemFaqs = [
  {
    q: "What is the minimum order quantity (MOQ) for OEM partnerships?",
    a: "Standard OEM mass production runs start at 10,000 units per specification, while prototype and engineering qualification batches can be supplied in sample quantities of 10 to 50 units.",
  },
  {
    q: "Can you match capacitors from other manufacturers?",
    a: "Yes. Our engineering lab can reverse-engineer or cross-reference existing imported or domestic capacitors to match exact capacitance, tan-delta dissipation factor, terminal styles, and housing dimensions.",
  },
  {
    q: "What is the typical lead time for custom capacitor development?",
    a: "Custom engineering prototypes are delivered within 7–10 working days, and full-scale mass production dispatch typically begins within 2–3 weeks of sample approval.",
  },
  {
    q: "Do you provide technical documentation for our compliance files?",
    a: "Every OEM and export shipment includes comprehensive BIS test certificates, NABL accredited lab reports, and RoHS/CE declarations of conformity.",
  },
  {
    q: "Can CAPCO support Just in Time delivery for our assembly lines?",
    a: "Yes. With a combined capacity of 15L+ units/month across our regional based stock depots, we support scheduled buffer and Just in Time replenishment.",
  },
  {
    q: "What industries do you currently serve as an OEM partner?",
    a: "We supply to manufacturers across Fan Industries, HVAC & air conditioning, submersible & agricultural pumps, consumer appliances, and industrial APFC panels.",
  },
] as const;

export function OemSolutionView() {
  const [activeCapability, setActiveCapability] = useState<number | null>(0);

  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#020202]">
      {/* 1. Hero (shared with the home page) */}
      <HomeHero
        id="oem-hero-title"
        image="/solutions/oem-hero.jpg"
        imageAlt="CAPCO engineers reviewing motor-run capacitors and an opened electric motor with an OEM team on the factory floor"
        overlay
        description={<>Co-engineered capacitor solutions, vertically integrated manufacturing, and dedicated support for India&apos;s most leading equipment manufacturers.</>}
        largeDescription
        tags={["1,000+ Authorised Dealers", "20+ States Covered"]}
        title={["Your Strategic OEM", "Capacitor Partner"]}
        primary={{ label: "Schedule Technical Consultation", href: "/contact?category=oem#enquiry-form" }}
        secondary={{ label: "View OEM", href: "/catalogs/capco-product-catalog.pdf", download: "CAPCO-OEM-Solutions.pdf" }}
        cutColor="#ffffff"
      />

      {/* 2. Built for Equipment Manufacturers */}
      <section id="oem-overview" className="relative z-10 bg-white px-6 pb-24 pt-16 lg:px-[60px] lg:pt-20 lg:pb-32">
        <div className="mx-auto max-w-[1800px]">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2 text-[14px] font-medium tracking-[0.02em] text-[#020202]">
                <span className="h-[6px] w-[6px] bg-[#58C7E8]" />
                30+ Years of OEM Trust
              </div>
              <h2 className="type-h2 mt-4 font-normal text-[#020202]">
                Built for Equipment
                <br />
                Manufacturers
              </h2>
            </div>
            <p className="type-body max-w-[500px] text-[#595959]">
              CAPCO partners with HVAC, TPW Fan Manufacturers, Motor &amp; Panel appliances, and industrial equipment OEMs to deliver custom capacitor solutions that meet exact technical specifications, compliance requirements, and production timelines.
            </p>
          </div>

          {/* Interactive Card */}
          <div className="mt-14 overflow-hidden rounded-[24px] bg-[#F5F5F5] lg:grid lg:grid-cols-2">
            {/* Left Column: OEM co-engineering photo */}
            <div className="relative min-h-[380px] w-full lg:min-h-[580px]">
              <img
                src="/solutions/oem-equipment.jpg"
                alt="CAPCO engineer checking a motor-run capacitor against a technical drawing beside motors, AC units and capacitor samples"
                className="h-full w-full object-cover lg:rounded-l-[24px]"
              />
            </div>

            {/* Right Column: Accordion Items */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-14">
              <div className="divide-y divide-[#E5E5E5]">
                {oemCapabilities.map((item, idx) => {
                  const isOpen = activeCapability === idx;
                  return (
                    <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setActiveCapability(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={`oem-capability-${idx}`}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                      >
                        <span
                          className={`text-[20px] font-normal tracking-[-0.52px] transition-colors duration-300 sm:text-[24px] lg:text-[26px] ${
                            isOpen ? "text-[#020202]" : "text-[#8C8C8C] hover:text-[#020202]"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-black text-white transition-transform duration-300 ease-out ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        >
                          <Plus size={15} />
                        </span>
                      </button>
                      <div
                        id={`oem-capability-${idx}`}
                        inert={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="type-small max-w-[500px] pt-3 leading-[1.5] text-[#595959]">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-4">
                <Link
                  href="/contact?category=oem#enquiry-form"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)",
                  }}
                  className="inline-flex min-h-[56px] min-w-[240px] items-center justify-between gap-6 bg-white px-4 py-3 text-[14px] font-semibold leading-[1.2] !text-[#121212] transition hover:-translate-y-0.5 hover:bg-[#EAEAEA]"
                >
                  <span className="!text-[#121212]">Start Co-Engineering Project</span>
                  <ArrowRight size={16} className="!text-[#121212] shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Certifications & key numbers (shared with the About page) */}
      <CertificationStrip />

      {/* 6. Browse by Product Category */}
      <section className="bg-white px-6 py-20 lg:px-[60px] lg:py-32">
        <div className="mx-auto max-w-[1800px]">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-[14px] font-medium tracking-[0.02em] text-[#020202]">
                <span className="h-[6px] w-[6px] bg-[#58C7E8]" />
                COMPLETE CAPACITOR SOLUTIONS
              </div>
              <h2 className="type-h2 mt-4 font-normal text-[#020202]">
                Browse by Product Category
              </h2>
            </div>

            <a
              href="/catalogs/capco-product-catalog.pdf"
              download="CAPCO-Catalog.pdf"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)",
              }}
              className="inline-flex min-h-[52px] items-center gap-4 bg-[#58C7E8] px-6 py-3 text-[14px] font-semibold !text-[#020202] transition hover:brightness-105"
            >
              <span className="!text-[#020202]">Download Complete Catalog (PDF)</span>
              <Download size={17} className="!text-[#020202] shrink-0" />
            </a>
          </div>

          <ProductCategoryGrid className="mt-14" />
        </div>
      </section>

      {/* 7. Where We Operate */}
      <WhereWeOperateSection locations={exportMarkets} />

      {/* 8. Start Your OEM Journey with Capco Capacitors */}
      <section className="bg-[#000000] px-6 py-20 text-white lg:px-[60px] lg:py-32">
        <div className="mx-auto max-w-[1800px]">
          <div>
            <div className="flex items-center gap-2 text-[14px] font-medium tracking-[0.02em] text-white">
              <span className="h-[6px] w-[6px] bg-[#58C7E8]" />
              Ready to Partner?
            </div>
            <h2 className="type-h2 mt-4 font-normal text-white">
              Start Your OEM Journey
              <br />
              with Capco Capacitors
            </h2>
          </div>

          {/* 3 Step Cards */}
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div>
              <div className="h-[360px] w-full overflow-hidden rounded-[20px] bg-[#1a1a1a] sm:h-[400px]">
                <img
                  src="/figma/solutions/oem-journey-1.png"
                  alt="OEM Technical Consultation"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="type-h3 mt-6 font-medium text-white">
                Technical Consultation
              </h3>
              <p className="type-small mt-2 leading-relaxed text-[#8C8C8C]">
                Share your specifications, application requirements, and target pricing. Our engineers will recommend optimal solutions.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact?category=oem#enquiry-form"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)",
                  }}
                  className="inline-flex min-h-[52px] items-center justify-between gap-4 bg-white px-5 py-3 text-[14px] font-semibold !text-[#121212] transition hover:bg-[#EAEAEA]"
                >
                  <span className="!text-[#121212]">Schedule Technical Consultation</span>
                  <ArrowRight size={16} className="!text-[#121212] shrink-0" />
                </Link>
              </div>
            </div>

            {/* Step 2 */}
            <div>
              <div className="h-[360px] w-full overflow-hidden rounded-[20px] bg-[#1a1a1a] sm:h-[400px]">
                <img
                  src="/figma/solutions/oem-journey-2.png"
                  alt="Prototype & Validation"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="type-h3 mt-6 font-medium text-white">
                Prototype &amp; Validation
              </h3>
              <p className="type-small mt-2 leading-relaxed text-[#8C8C8C]">
                Receive samples for testing and validation. We&apos;ll iterate based on your feedback until performance matches your expectations.
              </p>
            </div>

            {/* Step 3 */}
            <div>
              <div className="h-[360px] w-full overflow-hidden rounded-[20px] bg-[#1a1a1a] sm:h-[400px]">
                <img
                  src="/figma/solutions/oem-journey-3.png"
                  alt="Production & Delivery"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="type-h3 mt-6 font-medium text-white">
                Production &amp; Delivery
              </h3>
              <p className="type-small mt-2 leading-relaxed text-[#8C8C8C]">
                Finalize commercial terms, sign supply agreement, and begin regular deliveries with JIT or bulk shipment options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions (same component as the home page) */}
      <PublicFaqSection items={oemFaqs} />


      {/* 11. Public Footer (Clean, matching Figma reference with hideCta to prevent duplicate CTA) */}
      <PublicFooter />
    </main>
  );
}
