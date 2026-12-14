import { NextResponse } from "next/server";
import { supabaseAdminConfig, supabaseAdminRequest } from "@/lib/server/supabaseAdmin";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]);

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim().toLowerCase();
    const phone = String(form.get("phone") || "").trim();
    const position = String(form.get("position") || "General application").trim();
    const message = String(form.get("message") || "").trim();
    const resume = form.get("resume");

    if (!name || !email || !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ ok: false, message: "Please provide a valid name and email." }, { status: 400 });
    if (resume instanceof File && resume.size > 0 && (!ALLOWED_TYPES.has(resume.type) || resume.size > MAX_RESUME_BYTES)) return NextResponse.json({ ok: false, message: "Please attach a PDF, DOC or DOCX file up to 5 MB." }, { status: 400 });
    if (!supabaseAdminConfig.url || !supabaseAdminConfig.serviceRoleKey) return NextResponse.json({ ok: false, message: "Applications are temporarily unavailable. Please email careers@capcocapacitor.com." }, { status: 503 });

    let resumePath: string | null = null;
    if (resume instanceof File && resume.size > 0) {
      const safeName = resume.name.replace(/[^a-zA-Z0-9._-]+/g, "-");
      resumePath = `${Date.now()}-${safeName}`;
      const upload = await fetch(`${supabaseAdminConfig.url.replace(/\/$/, "")}/storage/v1/object/career-resumes/${resumePath}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${supabaseAdminConfig.serviceRoleKey}`, apikey: supabaseAdminConfig.serviceRoleKey, "Content-Type": resume.type || "application/octet-stream" },
        body: await resume.arrayBuffer(),
      });
      if (!upload.ok) throw new Error("Resume storage upload failed");
    }

    await supabaseAdminRequest("/rest/v1/career_applications", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ name, email, phone: phone || null, position, message: message || null, resume_name: resume instanceof File && resume.size > 0 ? resume.name : null, resume_path: resumePath }),
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Career application failed", error);
    return NextResponse.json({ ok: false, message: "We could not submit your application. Please try again." }, { status: 500 });
  }
}
