"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import CrossFade from "@/components/public/CrossFade";

const manufacturingSteps = [
  {
    num: "01",
    image: "/figma/home/process/step-01-raw-film.jpg",
    imageAlt: "Rolls of BOPP capacitor film",
    imagePosition: "50% 50%",
    title: "BOPP Film Procurement",
    subtitle: "Certified BOPP Film",
    body: "Sourced from trusted Indian & overseas suppliers with strict dielectric strength tolerances.",
  },
  {
    num: "02",
    image: "/figma/home/process/step-02-metallization.jpg",
    imageAlt: "Leybold vacuum metallization chamber",
    imagePosition: "50% 50%",
    title: "In-House Metallization",
    subtitle: "In-House Alloy Deposition",
    body: "Zinc/Aluminium layers vacuum-deposited via Leybold (Germany) for uniform surface resistivity.",
  },
  {
    num: "03",
    image: "/figma/home/process/step-03-winding.jpg",
    imageAlt: "Metar automatic winding line",
    imagePosition: "50% 50%",
    title: "Metar Automatic Winding",
    subtitle: "Precision Non-Inductive Winding",
    body: "Metar (Switzerland) high-speed winding ensures <±5% capacitance tolerance and minimal internal losses.",
  },
  {
    num: "04",
    image: "/figma/home/process/step-04-encapsulation.jpg",
    imageAlt: "Automated capacitor encapsulation and packing line",
    imagePosition: "50% 50%",
    title: "Encapsulation & Safety",
    subtitle: "Dry & Oil Encapsulation",
    body: "Resin- or oil-filled housing with application-specific P2 over-pressure disconnectors for thermal and electrical stress protection.",
  },
  {
    num: "05",
    image: "/figma/home/process/step-05-testing.jpg",
    imageAlt: "In-house capacitor testing laboratory",
    imagePosition: "50% 50%",
    title: "Testing & Quality Check",
    subtitle: "BIS-Certified Batch Release",
    body: "100% tested for capacitance, voltage endurance, and insulation resistance before vacuum-sealed packaging.",
  },
] as const;

/** "End-to-End Control": the 5-step manufacturing process slider (About page). */
export default function ManufacturingProcessSection({
  id = "process",
  className = "bg-white",
}: { id?: string; className?: string }) {
  const [processIndex, setProcessIndex] = useState(0);
  const activeProcess = manufacturingSteps[processIndex];

  return (
        <section id={id} aria-label="Manufacturing process" className={`${className} px-6 py-24 lg:min-h-[600px] lg:px-[60px] lg:py-[100px]`}>
          <div className="mx-auto max-w-[1800px]">
            <p className="flex items-center gap-2 text-[14px] font-medium uppercase tracking-normal text-[#020202]">
              <span className="h-1.5 w-1.5 bg-[#58c7e8]" />
              End-to-End Control
            </p>
            <h2 className="type-h2 mt-5 max-w-[760px] font-normal lg:mt-6">
              From Raw Film to Final Capacitor
            </h2>
            <p className="type-lead mt-5 max-w-[820px] text-[#595959]">
              CAPCO&apos;s vertically integrated manufacturing ensures complete quality control, cost efficiency, and supply chain reliability, from BOPP film procurement to final testing.
            </p>
            <div className="mt-12 grid gap-12 lg:grid-cols-[0.95fr_1fr] lg:mt-[60px]">
            <div className="flex flex-col gap-6">
              <CrossFade
                items={manufacturingSteps}
                activeIndex={processIndex}
                className="w-full"
                render={(step) => (
                  <figure
                    style={{
                      clipPath:
                        "polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)",
                    }}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F4]"
                  >
                    {step.image ? (
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        loading="lazy"
                        style={{ objectPosition: step.imagePosition }}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full" aria-hidden="true" />
                    )}
                    <figcaption className="absolute left-4 top-4 inline-flex items-center gap-2 bg-white/90 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-[#020202] backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 bg-[#58C7E8]" />
                      Step {step.num} · {step.title}
                    </figcaption>
                  </figure>
                )}
              />
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-[#595959]" aria-live="polite">
                  {activeProcess.num}/05
                </span>
                <button
                  type="button"
                  aria-label="Previous process step"
                  onClick={() =>
                    setProcessIndex(
                      (prev) => (prev + manufacturingSteps.length - 1) % manufacturingSteps.length
                    )
                  }
                  className="grid h-[52px] w-[52px] cursor-pointer place-items-center rounded-[8px] bg-[#F4F4F4] transition hover:bg-[#E8E8E8]"
                >
                  <img src="/figma/solutions/a96fb.svg" alt="" aria-hidden="true" className="rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="Next process step"
                  onClick={() => setProcessIndex((prev) => (prev + 1) % manufacturingSteps.length)}
                  className="grid h-[52px] w-[52px] cursor-pointer place-items-center rounded-[8px] bg-[#F4F4F4] transition hover:bg-[#E8E8E8]"
                >
                  <img src="/figma/solutions/a96fb.svg" alt="" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="border-l border-[#E4E4E4] pl-8 lg:pl-12">
              <CrossFade
                items={manufacturingSteps}
                activeIndex={processIndex}
                render={(step) => (
                  <>
              <div className="product-badge flex h-16 w-16 items-center justify-center bg-[#F4F4F4] text-2xl font-normal text-[#595959]">
                {step.num}
              </div>
              <h3 className="type-h3-lg mt-6 font-normal text-[#020202]">
                {step.title}
              </h3>
              <p className="type-lead mt-3 font-medium text-[#58C7E8]">{step.subtitle}</p>
              <p className="type-lead mt-7 max-w-2xl text-[#595959]">
                {step.body}
              </p>
              <div className="mt-9">
                <Link
                  href="/about#facilities"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)",
                  }}
                  className="inline-flex min-h-[56px] w-full max-w-[300px] items-end justify-between gap-4 bg-[#58C7E8] px-3.5 pb-3 pt-6 text-[13px] font-medium leading-[1.2] text-[#020202] transition hover:-translate-y-0.5 hover:brightness-95"
                >
                  <span>View Our Manufacturing Facilities</span>
                  <img src="/figma/solutions/24503.svg" alt="" aria-hidden="true" />
                </Link>
              </div>
                  </>
                )}
              />
            </div>
          </div>
          </div>
        </section>
  );
}
