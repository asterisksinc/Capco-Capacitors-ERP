import { NextResponse } from "next/server";

/**
 * Forwards public contact submissions to the Google Apps Script webhook that
 * owns the enquiry sheet. The URL stays server-side so it is never exposed to
 * visitors or bundled into the client.
 */
export async function POST(request: Request) {
  const webhookUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { ok: false, error: "The Google Sheets webhook is not configured." },
      { status: 503 },
    );
  }

  try {
    const payload = await request.json();
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        source: "capco-public-website",
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({ ok: false, error: "The enquiry could not be saved." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "The enquiry could not be saved." }, { status: 400 });
  }
}
