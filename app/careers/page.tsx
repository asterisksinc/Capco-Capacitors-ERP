"use client";

import { ArrowRight, Check } from "lucide-react";
import { FormEvent, useState } from "react";
import HomeHero from "@/components/public/HomeHero";
import { SiteFooter } from "@/components/public/SiteFooter";

export default function CareersPage() {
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
        cutColor="#ffffff"
        overlay
        descriptionAtBottom
      />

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
