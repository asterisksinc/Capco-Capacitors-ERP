"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import CrossFade from "@/components/public/CrossFade";

const manufacturingSteps = [
  ["01", "/about/process-metallisation.jpg", "Metallisation", "Precision Metal Deposition", "Conductive metal layers are deposited onto polypropylene film to create the dielectric material used in capacitor manufacturing.", "In-house metallisation", "Explore Metallisation"],
  ["02", "/figma/home/process/step-01-raw-film.jpg", "Slitting", "Accuracy in Every Roll", "Metallised film is slit into precise widths to meet the dimensional requirements of different capacitor designs.", "Precision-width film rolls", "Explore Slitting"],
  ["03", "/figma/home/process/step-03-winding.jpg", "Winding", "Building the Capacitor Core", "Precisely controlled film winding forms compact capacitor elements engineered for consistent electrical performance.", "Automated winding process", "Explore Winding"],
  ["04", "/figma/home/process/step-04-encapsulation.jpg", "Spraying", "Reliable Electrical Contact", "The ends of wound capacitor elements are metal-sprayed to establish electrical contact and prepare them for terminal connections.", "Consistent end-contact formation", "Explore Spraying"],
  ["05", "/figma/home/process/step-05-testing.jpg", "Soldering", "Secure Terminal Connections", "Terminals and connecting components are joined to the capacitor elements to establish dependable electrical pathways.", "Secure electrical connections", "Explore Soldering"],
  ["06", "/figma/home/process/step-04-encapsulation.jpg", "Epoxy", "Protection Built Into Every Unit", "Epoxy encapsulation helps protect applicable capacitor assemblies against environmental exposure and supports electrical insulation.", "Protective encapsulation", "Explore Epoxy"],
  ["07", "/figma/home/process/step-05-testing.jpg", "Test, Print & Pack", "Verified. Identified. Ready.", "Finished units undergo electrical checks, product identification and careful packaging before they are cleared for dispatch.", "Testing and batch identification", "Explore Quality Control"],
  ["08", "/figma/home/process/step-01-raw-film.jpg", "Finished Goods", "Ready for Reliable Delivery", "Approved products are organized and managed as finished inventory, supporting dependable order fulfilment and distribution.", "Finished-goods inventory", "Explore Finished Goods"],
] as const;

/** Real line footage per step (muted, looping); steps with two clips play them back to back. */
const stepVideos: Partial<Record<string, readonly string[]>> = {
  "03": ["winding-1", "winding-2"],
  "04": ["spraying"],
  "05": ["soldering-1", "soldering-2"],
  "06": ["epoxy"],
  "07": ["testing", "test-print-pack"],
};

function StepVideo({ clips, label }: { clips: readonly string[]; label: string }) {
  const [clip, setClip] = useState(0);
  const name = clips[clip % clips.length];
  return (
    <video
      key={name}
      src={`/process/${name}.mp4`}
      poster={`/process/${name}.jpg`}
      autoPlay
      muted
      playsInline
      loop={clips.length === 1}
      preload="auto"
      onEnded={() => setClip((c) => c + 1)}
      aria-label={`${label} on the CAPCO production line`}
      className="h-full w-full object-cover"
    />
  );
}

export default function ManufacturingProcessSection({ id = "process", className = "bg-white" }: { id?: string; className?: string }) {
  const [processIndex, setProcessIndex] = useState(0);
  const activeProcess = manufacturingSteps[processIndex];

  return (
    <section id={id} aria-label="Manufacturing process" className={`${className} px-6 py-24 lg:min-h-[600px] lg:px-[60px] lg:py-[100px]`}>
      <div className="mx-auto max-w-[1800px]">
        <p className="flex items-center gap-2 text-[14px] font-medium uppercase tracking-normal text-[#020202]"><span className="h-1.5 w-1.5 bg-[#58c7e8]" />End-to-End Control</p>
        <h2 className="type-h2 mt-5 max-w-[760px] font-normal lg:mt-6">From Raw Film to Final Capacitor</h2>
        <p className="type-lead mt-5 max-w-[820px] text-[#595959]">CAPCO&apos;s vertically integrated manufacturing ensures complete quality control, cost efficiency, and supply chain reliability, from BOPP film procurement to final testing.</p>
        <div className="mt-12 grid gap-12 lg:mt-[60px] lg:grid-cols-[0.95fr_1fr]">
          <div className="flex flex-col gap-6">
            <CrossFade items={manufacturingSteps} activeIndex={processIndex} className="w-full" render={(step, index) => (
              <figure style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)" }} className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F4]">
                {stepVideos[step[0]] && index === processIndex
                  ? <StepVideo clips={stepVideos[step[0]]!} label={step[2]} />
                  : <img src={stepVideos[step[0]] ? `/process/${stepVideos[step[0]]![0]}.jpg` : step[1]} alt={step[2]} loading="lazy" className="h-full w-full object-cover" />}
                <figcaption className="absolute left-4 top-4 inline-flex items-center gap-2 bg-white/90 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-[#020202] backdrop-blur-sm"><span className="h-1.5 w-1.5 bg-[#58C7E8]" />Step {step[0]} · {step[2]}</figcaption>
              </figure>
            )} />
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-[#595959]" aria-live="polite">{activeProcess[0]}/08</span>
              <button type="button" aria-label="Previous process step" onClick={() => setProcessIndex((prev) => (prev + manufacturingSteps.length - 1) % manufacturingSteps.length)} className="grid h-[52px] w-[52px] cursor-pointer place-items-center rounded-[8px] bg-[#F4F4F4] transition hover:bg-[#E8E8E8]"><img src="/figma/solutions/a96fb.svg" alt="" aria-hidden="true" className="rotate-180" /></button>
              <button type="button" aria-label="Next process step" onClick={() => setProcessIndex((prev) => (prev + 1) % manufacturingSteps.length)} className="grid h-[52px] w-[52px] cursor-pointer place-items-center rounded-[8px] bg-[#F4F4F4] transition hover:bg-[#E8E8E8]"><img src="/figma/solutions/a96fb.svg" alt="" aria-hidden="true" /></button>
            </div>
          </div>
          <div className="border-l border-[#E4E4E4] pl-8 lg:pl-12">
            <CrossFade items={manufacturingSteps} activeIndex={processIndex} render={(step) => <>
              <div className="product-badge flex h-16 w-16 items-center justify-center bg-[#F4F4F4] text-2xl font-normal text-[#595959]">{step[0]}</div>
              <h3 className="type-h3-lg mt-6 font-normal text-[#020202]">{step[2]}</h3>
              <p className="type-lead mt-3 font-medium text-[#58C7E8]">{step[3]}</p>
              <p className="type-lead mt-7 max-w-2xl text-[#595959]">{step[4]}</p>
              <p className="mt-5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#595959]">Metric: {step[5]}</p>
              <div className="mt-9"><Link href="/about#facilities" style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)" }} className="inline-flex min-h-[56px] w-full max-w-[300px] items-end justify-between gap-4 bg-[#58C7E8] px-3.5 pb-3 pt-6 text-[13px] font-medium leading-[1.2] text-[#020202] transition hover:-translate-y-0.5 hover:brightness-95"><span>{step[6]}</span><img src="/figma/solutions/24503.svg" alt="" aria-hidden="true" /></Link></div>
            </>} />
          </div>
        </div>
      </div>
    </section>
  );
}
