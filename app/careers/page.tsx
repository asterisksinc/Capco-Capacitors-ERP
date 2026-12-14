"use client";

import { ArrowDown, ArrowRight, Check, Upload } from "lucide-react";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { PublicNav } from "@/components/public/PublicChrome";
import { SiteFooter } from "@/components/public/SiteFooter";

const positions = [
  { team: "Engineering", title: "Product & Application Engineer", location: "Hyderabad · Full time", detail: "Own product selection, application sizing and technical conversations with OEM customers." },
  { team: "Operations", title: "Production Planning Lead", location: "Medak · Full time", detail: "Coordinate capacity, material availability and dispatch readiness across the plant." },
  { team: "Sales", title: "Export Sales Manager", location: "Hyderabad · Full time", detail: "Build long-term distributor and OEM relationships across our export markets." },
];

export default function CareersPage() {
  const [selectedPosition, setSelectedPosition] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("position", selectedPosition || "General application");
    try {
      const response = await fetch("/api/careers", { method: "POST", body: formData });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to submit your application.");
      setSubmitted(true);
      form.reset();
      setSelectedPosition("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit your application.");
    }
  }

  return (
    <main className="bg-[#f4f4f1] text-[#020202]">
      <section className="relative overflow-hidden bg-[#0b1722] text-white">
        <PublicNav variant="overlay" logoSrc="/figma/solutions/capco-logo-white.png" />
        <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(88,199,232,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(88,199,232,.12)_1px,transparent_1px)] bg-[size:72px_72px]" />
          <div className="absolute -right-32 top-24 h-[560px] w-[560px] rounded-full border border-[#58c7e8]/30" />
          <div className="absolute -right-12 top-44 h-[380px] w-[380px] rounded-full border border-[#58c7e8]/20" />
        </div>
        <div className="relative mx-auto grid min-h-[680px] max-w-[1800px] items-end gap-12 px-6 pb-16 pt-24 lg:grid-cols-[1.15fr_.85fr] lg:px-[60px] lg:pb-24 lg:pt-28">
          <div>
            <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[.12em] text-[#58c7e8]"><span className="h-1.5 w-1.5 bg-[#58c7e8]" /> Careers at CAPCO</p>
            <h1 className="mt-7 max-w-[850px] text-[clamp(54px,8vw,118px)] font-normal leading-[.92] tracking-[-.065em]">Build what keeps the world moving.</h1>
            <p className="type-lead mt-8 max-w-[560px] text-white/75">We design, manufacture and deliver the components behind the motors, machines and infrastructure people rely on every day.</p>
            <Link href="#open-positions" className="mt-10 inline-flex min-h-[56px] items-end justify-between gap-10 bg-[#58c7e8] px-4 pb-3 pt-6 text-[14px] font-semibold text-[#020202] transition hover:bg-white" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)" }}><span>Open positions</span><ArrowRight size={17} /></Link>
          </div>
          <div className="hidden lg:block lg:pb-3">
            <div className="ml-auto max-w-[360px] border-l border-white/25 pl-7"><p className="text-[12px] uppercase tracking-[.12em] text-white/50">Our point of view</p><p className="mt-5 text-[24px] leading-[1.2] tracking-[-.03em]">Good engineering is practical, curious and built to last.</p><div className="mt-12 flex items-center gap-3 text-[12px] uppercase tracking-[.12em] text-white/60"><ArrowDown size={15} className="text-[#58c7e8]" /> Scroll to explore</div></div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-[60px] lg:py-[120px]"><div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-24"><div><p className="text-[12px] font-semibold uppercase tracking-[.12em] text-[#58c7e8]">Why CAPCO</p><h2 className="type-h2 mt-5 max-w-[520px] font-normal">Bring your full voltage.</h2></div><div className="grid gap-10 border-t border-[#c9c9c5] pt-8 sm:grid-cols-3"><div><strong className="text-4xl font-normal tracking-[-.05em]">30+</strong><p className="mt-3 text-sm text-[#595959]">years of making things that work</p></div><div><strong className="text-4xl font-normal tracking-[-.05em]">1L+</strong><p className="mt-3 text-sm text-[#595959]">square feet of manufacturing</p></div><div><strong className="text-4xl font-normal tracking-[-.05em]">9+</strong><p className="mt-3 text-sm text-[#595959]">countries served from India</p></div><p className="type-lead text-[#595959] sm:col-span-3">At CAPCO, you will work close to the product, close to the customer and close to the people who make both possible. We value ownership, clear thinking and the satisfaction of getting the details right.</p></div></div></section>

      <section id="open-positions" className="bg-white px-6 py-20 lg:px-[60px] lg:py-[110px]"><div className="mx-auto max-w-[1440px]"><div className="flex flex-col justify-between gap-6 border-b border-[#d8d8d4] pb-8 lg:flex-row lg:items-end"><div><p className="text-[12px] font-semibold uppercase tracking-[.12em] text-[#58c7e8]">Open positions</p><h2 className="type-h2 mt-5 font-normal">Find your next build.</h2></div><p className="max-w-[420px] text-sm leading-7 text-[#595959]">If you do not see the right role today, send us your profile. We are always interested in people who make complex things simpler.</p></div><div className="divide-y divide-[#d8d8d4]">{positions.map((position) => <button key={position.title} type="button" onClick={() => { setSelectedPosition(position.title); document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" }); }} className="group grid w-full gap-5 py-8 text-left transition hover:bg-[#f4f4f1] lg:grid-cols-[.5fr_1.2fr_1fr_auto] lg:items-center lg:px-5"><span className="text-[12px] uppercase tracking-[.1em] text-[#8a8a8a]">{position.team}</span><span className="text-[23px] tracking-[-.03em]">{position.title}</span><span className="text-sm text-[#595959]">{position.location}<br /><span className="hidden pt-2 text-xs leading-5 lg:inline-block">{position.detail}</span></span><ArrowRight className="text-[#58c7e8] transition group-hover:translate-x-1" /></button>)}</div></div></section>

      <section id="application-form" className="bg-[#58c7e8] px-6 py-20 lg:px-[60px] lg:py-[110px]"><div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><div><p className="text-[12px] font-semibold uppercase tracking-[.12em] text-[#020202]/60">Join the team</p><h2 className="type-h2 mt-5 max-w-[480px] font-normal">Tell us where you can make a difference.</h2><p className="mt-6 max-w-[390px] text-sm leading-7 text-[#020202]/70">Share a little about yourself and attach your CV. Our team will review your application and get back to you if there is a fit.</p></div><div className="bg-white p-6 sm:p-9"><form onSubmit={submitApplication} className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm">Name *<input name="name" required className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label><label className="grid gap-2 text-sm">Email *<input name="email" type="email" required className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label><label className="grid gap-2 text-sm">Phone<input name="phone" type="tel" className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label><label className="grid gap-2 text-sm">Role of interest<select name="position" value={selectedPosition} onChange={(event) => setSelectedPosition(event.target.value)} className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]"><option value="">Select a position</option>{positions.map((position) => <option key={position.title} value={position.title}>{position.title}</option>)}<option value="General application">General application</option></select></label><label className="grid gap-2 text-sm sm:col-span-2">Message<textarea name="message" rows={4} className="resize-y border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" placeholder="What would you like to build with us?" /></label><label className="flex cursor-pointer items-center gap-3 border border-dashed border-[#b9b9b5] p-4 text-sm sm:col-span-2"><Upload size={17} className="text-[#58c7e8]" /><span className="flex-1">Attach CV <span className="text-xs text-[#8a8a8a]">(PDF, DOC or DOCX · 5 MB max)</span></span><input name="resume" type="file" accept=".pdf,.doc,.docx" className="sr-only" /></label><div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center"><button type="submit" className="inline-flex min-h-[54px] items-end justify-between gap-12 bg-[#020202] px-4 pb-3 pt-6 text-sm font-semibold text-white transition hover:bg-[#343434]" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)" }}>Submit application <ArrowRight size={17} /></button>{submitted && <p className="flex items-center gap-2 text-sm text-[#18713d]"><Check size={17} /> Application received. Thank you.</p>}{error && <p className="text-sm text-red-700">{error}</p>}</div></form></div></div></section>
      <SiteFooter showPartnerCta={false} />
    </main>
  );
}
