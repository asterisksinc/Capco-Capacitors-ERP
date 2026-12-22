"use client";

import { ArrowRight, Check, Upload } from "lucide-react";
import { FormEvent, useState } from "react";
import HomeHero from "@/components/public/HomeHero";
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
    const webhookUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL;
    if (!webhookUrl) {
      setError("Applications are not configured yet. Please try again later.");
      return;
    }
    try {
      const payload = Object.fromEntries(formData.entries());
      await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString(), source: "CAPCO Careers" }),
      });
      setSubmitted(true);
      form.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit your application.");
    }
  }

  return (
    <main className="bg-[#f4f4f1] text-[#020202]">
      {/* Hero (shared with the home, About and Solutions pages) */}
      <HomeHero
        id="careers-hero-title"
        image="/careers/hero.jpg"
        imageAlt="CAPCO engineer, site supervisor and technician discussing work on the capacitor manufacturing floor"
        description={<>We design, manufacture and deliver the components behind the motors, machines and infrastructure people rely on every day.</>}
        tags={["Careers at CAPCO", "Hyderabad & Medak, Telangana"]}
        title={["Build what keeps", "the world moving."]}
        primary={{ label: "Submit application", href: "#application-form-new" }}
        secondary={null}
        cutColor="#58c7e8"
        overlay
        descriptionAtBottom
      />


      <section id="application-form" className="bg-[#58c7e8] px-6 py-20 lg:px-[60px] lg:py-[110px]"><div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><div><p className="text-[12px] font-semibold uppercase tracking-[.12em] text-[#020202]/60">Join the team</p><h2 className="type-h2 mt-5 max-w-[480px] font-normal">Tell us where you can make a difference.</h2><p className="mt-6 max-w-[390px] text-sm leading-7 text-[#020202]/70">Share a little about yourself and attach your CV. Our team will review your application and get back to you if there is a fit.</p></div><div className="bg-white p-6 sm:p-9"><form onSubmit={submitApplication} className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm">Name *<input name="name" required className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label><label className="grid gap-2 text-sm">Email *<input name="email" type="email" required className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label><label className="grid gap-2 text-sm">Phone<input name="phone" type="tel" className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label><label className="grid gap-2 text-sm">Role of interest<select name="position" value={selectedPosition} onChange={(event) => setSelectedPosition(event.target.value)} className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]"><option value="">Select a position</option>{positions.map((position) => <option key={position.title} value={position.title}>{position.title}</option>)}<option value="General application">General application</option></select></label><label className="grid gap-2 text-sm sm:col-span-2">Message<textarea name="message" rows={4} className="resize-y border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" placeholder="What would you like to build with us?" /></label><label className="flex cursor-pointer items-center gap-3 border border-dashed border-[#b9b9b5] p-4 text-sm sm:col-span-2"><Upload size={17} className="text-[#58c7e8]" /><span className="flex-1">Attach CV <span className="text-xs text-[#8a8a8a]">(PDF, DOC or DOCX · 5 MB max)</span></span><input name="resume" type="file" accept=".pdf,.doc,.docx" className="sr-only" /></label><div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center"><button type="submit" className="inline-flex min-h-[54px] items-end justify-between gap-12 bg-[#020202] px-4 pb-3 pt-6 text-sm font-semibold text-white transition hover:bg-[#343434]" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)" }}>Submit application <ArrowRight size={17} /></button>{submitted && <p className="flex items-center gap-2 text-sm text-[#18713d]"><Check size={17} /> Application received. Thank you.</p>}{error && <p className="text-sm text-red-700">{error}</p>}</div></form></div></div></section>
      <section id="application-form-new" className="bg-white px-6 py-20 lg:px-[60px] lg:py-[110px]">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[.12em] text-[#58c7e8]">Join the team</p>
            <h2 className="type-h2 mt-5 max-w-[480px] font-normal">Tell us where you can make a difference.</h2>
            <p className="mt-6 max-w-[390px] text-sm leading-7 text-[#595959]">Share your details and a link to your resume. Our team will review your application and get back to you if there is a fit.</p>
          </div>
          <div className="bg-[#f4f4f1] p-6 sm:p-9">
            <form onSubmit={submitApplication} className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm">Name *<input name="name" required className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label>
              <label className="grid gap-2 text-sm">Email *<input name="email" type="email" required className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label>
              <label className="grid gap-2 text-sm">Phone *<input name="phone" type="tel" required className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label>
              <label className="grid gap-2 text-sm sm:col-span-2">Resume link *<input name="resumeLink" type="url" required placeholder="Paste your Google Drive resume link" className="border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" /></label>
              <label className="grid gap-2 text-sm sm:col-span-2">Message <span className="text-xs text-[#8a8a8a]">(Optional)</span><textarea name="message" rows={4} className="resize-y border-b border-[#b9b9b5] bg-transparent px-0 py-3 outline-none focus:border-[#58c7e8]" placeholder="What would you like to build with us?" /></label>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                <button type="submit" className="inline-flex min-h-[54px] items-end justify-between gap-12 bg-[#020202] px-4 pb-3 pt-6 text-sm font-semibold text-white transition hover:bg-[#343434]" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)" }}>Submit application <ArrowRight size={17} /></button>
                {submitted && <p className="flex items-center gap-2 text-sm text-[#18713d]"><Check size={17} /> Application received. Thank you.</p>}
                {error && <p className="text-sm text-red-700">{error}</p>}
              </div>
            </form>
          </div>
        </div>
      </section>
      <SiteFooter showPartnerCta={false} />
    </main>
  );
}
