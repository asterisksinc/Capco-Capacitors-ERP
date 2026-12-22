"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PublicFaqSection,
  PublicFooter,
  ReadyToSpecifyCapcoSection,
} from "@/components/public/PublicChrome";
import JourneyRoadmap from "@/components/public/JourneyRoadmap";
import ExportMarketsSection from "@/components/public/ExportMarketsSection";
import HomeHero from "@/components/public/HomeHero";
import { CertificationStrip } from "@/components/public/CertificationStrip";
import ManufacturingProcessSection from "@/components/public/ManufacturingProcessSection";
import { clientTickerLogos } from "@/components/public/clientTickerLogos";

const JOURNEY_HIGHLIGHTS = [
  {
    num: "/001",
    tag: "Dealer Network",
    stat: "1,000+",
    title: "Authorized Distributors",
    body: "Spanning 20+ states with assured depot inventory, rapid logistics, zero margin undercutting, and full dealer replacement warranty guarantee.",
    bg: "bg-[#EEFAFF]",
  },
  {
    num: "/002",
    tag: "OEM Programme",
    stat: "15+",
    title: "Tier-1 OEM Partnerships",
    body: "Direct vendor code approval with leading air conditioning, submersible pump, industrial motor, and ballast assembly manufacturers.",
    bg: "bg-[#F4F4F4]",
  },
  {
    num: "/003",
    tag: "Track Record",
    stat: "32+",
    title: "Years In Industrial Market",
    body: "Uninterrupted field longevity. Continuous manufacturing reliability with failure rates under 15 PPM across heavy duty switching cycles.",
    bg: "bg-[#EEFAFF]",
  },
] as const;

const AFFILIATIONS = [
  "IEEMA Member",
  "FICCI Industrial Council",
  "Indian Standard Association (ISA)",
  "GCC Chamber of Commerce Approved",
] as const;

const TIMELINE_DATA = [
  { year: "1994", tag: "Founded", tagline: "The journey of CAPCO Capacitors began." },
  { year: "1996", tag: "Certification", tagline: "Obtained BIS certification for KVAR manufacturing, IS: 2834 (now IS: 13340)." },
  { year: "2005", tag: "Capability", tagline: "Integrated an in-house BOPP film metallization plant from LEYBOLD, Germany, with slitting lines for precision metallized film slitting." },
  { year: "2012", tag: "Export", tagline: "Began exporting capacitors to the Middle East & South East Asia." },
  { year: "2016", tag: "Facility", tagline: "New plant dedicated to fan & other motor run capacitors." },
  { year: "2020", tag: "Certification", tagline: "Obtained BIS certification for motor run capacitor manufacturing, IS: 2993." },
  { year: "2023", tag: "Facility", tagline: "Commissioned a state-of-the-art, fully integrated capacitor manufacturing facility in Industrial Park, Medak, Hyderabad." },
  { year: "2025", tag: "License", tagline: "Obtained license for motor start capacitor manufacturing." },
] as const;

const FACILITIES = [
  {
    tag: "PLANT 01 — AUTOMOTIVE PARK",
    title: "TSIIC Automotive Park, Medak",
    badge: "750K UNITS / MO",
    body: "Our flagship, latest upgraded heavy manufacturing campus commissioned in 2023. Houses vacuum metallization chambers, automated Swiss winding cells, and the primary corporate testing laboratory.",
    specs: [
      ["Built-up Industrial Footprint", "1 Lac Sq. Ft / 100,000 Sq. Ft"],
      ["Metallization Infrastructure", "Leybold (Germany) Line"],
    ],
  },
] as const;

function useInView<T extends HTMLElement = HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

/**
 * Scroll-linked stacking: as the container scrolls through the viewport each card rises and
 * settles onto the one before it (card i starts a little after card i-1). Reverses on scroll up.
 */
function useScrollStack(count: number) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const rect = container.getBoundingClientRect();
      // 0 when the stack's top reaches 95% of the viewport, 1 once ~70% of it has scrolled into view
      const progress = Math.min(1, Math.max(0, (vh * 0.95 - rect.top) / (rect.height * 0.7 + vh * 0.25)));
      const lift = window.innerWidth >= 1024 ? 160 : 90;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const start = i * (0.55 / Math.max(1, count - 1));
        const t = reduce ? 1 : Math.min(1, Math.max(0, (progress - start) / 0.45));
        const e = 1 - Math.pow(1 - t, 3); // ease-out
        card.style.transform = `translate3d(${(1 - e) * -28}px, ${(1 - e) * lift}px, 0) scale(${0.94 + 0.06 * e})`;
        card.style.opacity = String(0.15 + 0.85 * e);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    cardRefs.current[i] = el;
  };
  return [containerRef, setCardRef] as const;
}

export default function AboutPage() {
  const [journeyRef, isJourneyInView] = useInView<HTMLElement>(0.12);
  const [journeyStackRef, setJourneyCardRef] = useScrollStack(JOURNEY_HIGHLIGHTS.length);

  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#020202]">
      {/* 1. Hero (shared with the home and Solutions pages) */}
      <HomeHero
        id="about-hero-title"
        image="/about/hero-campus.jpg"
        imageAlt="CAPCO team walking outside the Hyderabad manufacturing plant with staff, forklifts and pallets of CAPCO cartons"
        description={<>CAPCO Capacitors is the flagship capacitor brand of <span className="whitespace-nowrap">Dada Energies (P) Ltd.</span>, a Hyderabad-based manufacturer established in 1994. Dada Energies provides the manufacturing strength and quality systems behind CAPCO&rsquo;s motor run, PFC, lighting and custom capacitor solutions.</>}
        tags={["Since 1994 | HYD-PLANT-01 6 02", "Make in India"]}
        title={["32+ Years of Capacitor", "Manufacturing Excellence"]}
        primary={{ label: "Explore Manufacturing Line", href: "#manufacturing-line" }}
        secondary={{ label: "Explore Timeline", href: "#company-timeline" }}
        cutColor="#ffffff"
        overlay
        descriptionAtBottom
      />

      {/* 2. 7-COLUMN CERTIFICATIONS & METRICS BAR (also the #compliance anchor for nav / footer links) */}
      <CertificationStrip id="compliance" className="mt-8 lg:mt-[60px]" />

      {/* 4. SPLIT "WHO WE ARE" SECTION */}
      <section className="mx-auto grid max-w-[1920px] grid-cols-[minmax(0,1fr)] lg:min-h-[673px] lg:grid-cols-[930fr_990fr]">
        {/* Left: CAPCO product range at the plant */}
        <div className="relative min-h-[420px] w-full overflow-hidden bg-[#1A1A1A] sm:min-h-[560px] lg:min-h-[673px]">
          <Image
            src="/figma/about/capco-product-showcase.jpg"
            alt="CAPCO capacitor range on display at the manufacturing plant"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_62%]"
          />
        </div>

        {/* Right Dark Technical Copy Block */}
        <div
          style={{
            backgroundImage: 'url("/figma/products/product-11.png")',
            backgroundSize: "cover",
          }}
          className="flex flex-col justify-between bg-[#020202] px-6 py-12 text-white sm:px-10 lg:px-[60px] lg:py-[72px]"
        >
          <div>
            <p className="type-small inline-flex items-center gap-2 font-medium uppercase tracking-normal text-white">
              <span className="h-[6px] w-[6px] bg-[#58C7E8]" />
              WHO WE ARE
            </p>
            <h2 className="type-h2 mt-5 max-w-[680px] font-normal text-white lg:mt-6">
              Vertically Integrated. Compliance-
              <br />
              Backed. Export-Ready.
            </h2>

            <div className="type-body mt-7 max-w-[840px] space-y-4 font-normal text-white/85 lg:mt-8">
              <p>
                Established in 1994, Dada Energies Private Limited engineers high-integrity
                dielectric film capacitors under the trusted flagship brand CAPCO. Operating across
                two state-of-the-art facilities in Hyderabad, Telangana, we represent the vanguard
                of Indian electrical manufacturing-providing an uncompromising domestic alternative
                to unpredictable foreign imports.
              </p>
              <p>
                Our core technical differentiation lies in rigorous upstream control: from imported
                electrical-grade virgin BOPP film to our in-house German Leybold Optics high-vacuum
                metallizers and Swiss Metar high-speed winding stations. Every single microfarad is
                calibrated, pressurized, and sealed under strictly conditioned cleanroom parameters.
              </p>
              <p>
                Today, CAPCO serves three balanced commercial vectors: large-scale original
                equipment manufacturers (OEMs) in HVAC and water pumping, a protected distributor
                ecosystem of 1,000+ dealers with guaranteed 12-25% operational margin stability, and
                major utility/industrial APFC panel contractors. Through our international logistics
                division, we ship regularly to the UAE, Sri Lanka, Bangladesh, Turkey, Egypt, and
                North America.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)",
              }}
              className="inline-flex min-h-[56px] w-[218px] max-w-full items-end justify-between bg-[#58C7E8] px-3 pb-3 pt-6 text-[14px] font-medium leading-[1.2] text-[#121212] transition hover:-translate-y-0.5 hover:brightness-95"
            >
              <span>Explore Our Products</span>
              <img src="/figma/solutions/24503.svg" alt="" aria-hidden="true" />
            </Link>

            <a
              href="https://drive.google.com/file/d/1fGbRi79YmpcgZUmjUKGuA0bI7KFwqQKc/view?usp=sharing"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)",
              }}
              className="inline-flex min-h-[56px] w-[280px] max-w-full items-end justify-between gap-3 bg-white px-3 pb-3 pt-6 text-[14px] font-semibold leading-[1.2] !text-[#121212] transition hover:-translate-y-0.5 hover:bg-[#F4F4F4]"
            >
              <span className="!text-[#121212]">Download Company Profile (PDF)</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#121212"
                strokeWidth="2"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M12 4v12M6 10l6 6 6-6M4 20h16" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* 5. OUR JOURNEY — 1,000+ DEALERS, 15+ OEM PARTNERS, 9+ EXPORT MARKETS */}
      <section ref={journeyRef} className="px-6 py-16 lg:px-[60px] lg:py-[100px]">
        <div className="mx-auto max-w-[1800px]">
          <div
            style={{
              opacity: isJourneyInView ? 1 : 0,
              transform: isJourneyInView ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-[860px]">
              <p className="type-small inline-flex items-center gap-2 font-medium uppercase tracking-normal text-[#020202]">
                <span className="h-[6px] w-[6px] bg-[#58C7E8]" />
                OUR JOURNEY
              </p>
              <h2 className="type-h2 mt-5 font-normal text-[#020202] lg:mt-6">
                1,000+ Dealers, 15+ OEM Partners,
                <br className="hidden lg:block" />{" "}
                9+ Export Markets
              </h2>
            </div>
            <p className="type-lead max-w-[520px] font-light text-[#4F4F4F] lg:pb-1.5">
              Supplying primary electrical power units to Tier-1 white goods manufacturers and
              critical sub-station grid installations nationwide.
            </p>
          </div>

          {/* 3 highlight cards cascading diagonally: each sits right of and slightly over the previous */}
          <div ref={journeyStackRef} className="relative mx-auto mt-12 max-w-[1080px] pb-4 lg:mt-[72px] lg:pb-8">
            {JOURNEY_HIGHLIGHTS.map((card, idx) => (
              <div
                key={card.num}
                ref={setJourneyCardRef(idx)}
                style={{
                  zIndex: idx + 1,
                  filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.10)) drop-shadow(0 -6px 16px rgba(0,0,0,0.05))",
                  ["--stack-x" as string]: `${idx * 16}px`,
                  ["--stack-x-lg" as string]: `${idx * 21}%`,
                  transformOrigin: "left top",
                  willChange: "transform, opacity",
                }}
                className={`relative ${idx > 0 ? "mt-5 lg:-mt-10" : ""} ml-[var(--stack-x)] w-[calc(100%-32px)] lg:ml-[var(--stack-x-lg)] lg:w-[58%]`}
              >
              <article
                style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 42px), calc(100% - 42px) 100%, 0 100%)" }}
                className={`${card.bg} flex min-h-[220px] flex-col justify-between p-6 sm:p-8 lg:min-h-[240px] lg:p-[34px]`}
              >
                <div className="type-caption flex items-center gap-3 font-medium uppercase tracking-[0.1em] text-[#595959]">
                  <span className="text-[#58C7E8]">{card.num}</span>
                  <span className="h-px w-6 bg-[#595959]/30" aria-hidden="true" />
                  <span>{card.tag}</span>
                </div>
                <div className="mt-6">
                  <strong className="block text-[40px] font-light leading-none tracking-[-0.04em] text-[#020202] lg:text-[48px]">
                    {card.stat}
                  </strong>
                  <h3 className="type-h4 mt-3 font-medium text-[#020202]">
                    {card.title}
                  </h3>
                  <p className="type-small mt-2 max-w-[520px] font-light leading-[1.55] text-[#4F4F4F] lg:text-[15px]">
                    {card.body}
                  </p>
                </div>
              </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ENGINEERING SUPPLIER LOGOS & INDUSTRY AFFILIATIONS */}
      <section className="bg-[#F4F4F4] px-6 py-16 lg:px-[60px] lg:py-[72px]">
        <div className="mx-auto max-w-[1800px] text-center">
          <p className="type-caption inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.02em] text-[#020202]">
            <span className="h-[5px] w-[5px] bg-[#58C7E8]" />
            ENGINEERING SUPPLIER TO NATIONWIDE LEADERS &amp; GLOBAL DISTRIBUTORS
          </p>

          {/* 2x5 client logo grid (same artwork as the home page logo strip) */}
          <div className="mx-auto mt-10 grid max-w-[1180px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clientTickerLogos
              .filter((logo) => !logo.alt.endsWith("wordmark"))
              .slice(0, 10)
              .map((logo) => (
                <div
                  key={logo.src}
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)",
                  }}
                  className="relative flex h-[92px] items-center justify-center bg-white px-6 py-4"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    sizes="140px"
                    unoptimized={logo.src.endsWith(".gif")}
                    className="h-full max-h-[56px] w-auto max-w-full object-contain"
                  />
                </div>
              ))}
          </div>

          {/* Industry Affiliations Row */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <span className="mr-1 text-[13px] font-normal uppercase tracking-[0.02em] text-[#595959]">
              INDUSTRY AFFILIATIONS:
            </span>
            {AFFILIATIONS.map((badge) => (
              <span
                key={badge}
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%)",
                }}
                className="inline-flex h-[34px] items-center bg-[#EAEAEA] px-3.5 text-[13px] font-normal text-[#020202]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 32 YEARS OF GROWTH, INNOVATION & COMPLIANCE TIMELINE (Interactive Scroll Ticker) */}
      <JourneyRoadmap milestones={TIMELINE_DATA} />

      {/* 8. END-TO-END CONTROL: 5-step manufacturing process (moved here from the home page) */}
      <ManufacturingProcessSection id="manufacturing-line" className="bg-[#EEFAFF]" />

      {/* 9. COMPLIANCE — BIS, ISO, CE & IEC CERTIFIED MANUFACTURING */}

      {/* 10. FACILITIES — ONE STRATEGIC LOCATION IN HYDERABAD, TELANGANA, INDIA */}
      <section id="facilities" className="scroll-mt-[100px] px-6 py-16 lg:px-[60px] lg:py-[100px]">
        <div className="mx-auto max-w-[1800px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[680px]">
              <p className="type-small inline-flex items-center gap-2 font-medium uppercase tracking-normal text-[#020202]">
                <span className="h-[6px] w-[6px] bg-[#58C7E8]" />
                FACILITIES
              </p>
              <h2 className="type-h2 mt-5 font-normal text-[#020202] lg:mt-6">
                One Strategic Location in
                <br />
                Hyderabad, Telangana, INDIA
              </h2>
            </div>
            <p className="type-lead max-w-[612px] font-normal text-[#595959]">
              Combining high-volume automated production at our primary Mega Plant with flexible
              custom-batch winding at our legacy facility.
            </p>
          </div>

          {/* Map (left, same card shape) + plant card (right) */}
          <div className="mt-12 grid gap-6 lg:mt-[60px] lg:grid-cols-2 lg:gap-[32px]">
            <div
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 42px), calc(100% - 42px) 100%, 0 100%)",
              }}
              className="relative min-h-[320px] overflow-hidden bg-[#F4F4F4] lg:min-h-[399px]"
            >
              <iframe
                title="Map: DADA ENERGIES (P) LTD., Medak, Telangana"
                src="https://www.google.com/maps?q=17.7359222,78.4825576&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
              <a
                href="https://maps.app.goo.gl/iCLxR4jT38AWZDBQ7"
                target="_blank"
                rel="noopener noreferrer"
                className="type-caption absolute right-4 top-4 inline-flex items-center gap-2 bg-white px-3 py-2 font-medium uppercase tracking-[0.08em] text-[#020202] shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition hover:bg-[#58C7E8]"
              >
                Open in Google Maps
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </div>
            {FACILITIES.map((plant) => (
              <article
                key={plant.title}
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - 42px), calc(100% - 42px) 100%, 0 100%)",
                }}
                className="flex flex-col justify-between bg-[#F4F4F4] p-7 sm:p-10 lg:min-h-[399px] lg:p-[42px]"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="type-small uppercase text-[#595959]">{plant.tag}</p>
                      <h3 className="type-h3 mt-1.5 font-medium text-[#020202]">
                        {plant.title}
                      </h3>
                    </div>
                    <span
                      style={{
                        clipPath:
                          "polygon(0 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%)",
                      }}
                      className="inline-flex h-[34px] items-center bg-white px-3.5 text-[12px] font-medium text-[#020202]"
                    >
                      {plant.badge}
                    </span>
                  </div>

                  <p className="type-body mt-5 text-[#595959]">{plant.body}</p>
                </div>

                <div className="mt-7 border-t border-[#58C7E8]/45 pt-6">
                  <dl className="space-y-3 text-[14px]">
                    {plant.specs.map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-4">
                        <dt className="text-[#595959]">{k}</dt>
                        <dd className="text-right font-medium text-[#020202]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11b. EXPORT MARKETS */}
      <ExportMarketsSection />

      {/* 13. READY TO SPECIFY CAPCO? CYAN GRID BANNER */}
      <ReadyToSpecifyCapcoSection />

      {/* 14. FREQUENTLY ASKED QUESTIONS */}
      <PublicFaqSection />

      {/* 15. READY TO PARTNER CONCENTRIC RINGS CTA + DARK GRID FOOTER */}
      <PublicFooter />
    </main>
  );
}

