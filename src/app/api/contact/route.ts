import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/validations";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  // Honeypot tripped — pretend success, drop silently.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, message } = parsed.data;

  try {
    // Wire up a provider (Resend, Postmark, etc.) via env vars in production.
    // Until then, log server-side so submissions aren't lost in development.
    if (process.env.RESEND_API_KEY) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [siteConfig.email],
          reply_to: email,
          subject: `New message from ${name}`,
          text: `${message}\n\n— ${name} (${email})`,
        }),
      });
    } else {
      console.info("[contact] New submission", { name, email, message });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to deliver message", err);
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please email me directly." },
      { status: 500 },
    );
  }
}
