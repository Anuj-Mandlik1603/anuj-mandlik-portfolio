import { NextRequest, NextResponse } from "next/server";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot spam trap: return 200 without forwarding if triggered
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Submission received.",
    });
  }

  const name = typeof body.name === "string" ? sanitizeSingleLine(body.name) : "";
  const email =
    typeof body.email === "string" ? sanitizeSingleLine(body.email) : "";
  const subject =
    typeof body.subject === "string" ? sanitizeSingleLine(body.subject) : "";
  const message =
    typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Name must be between 2 and 100 characters.";
  }

  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    fieldErrors.email = "Please provide a valid email address.";
  }

  if (subject.length > 140) {
    fieldErrors.subject = "Subject must be 140 characters or fewer.";
  }

  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message = "Message must be between 10 and 4000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed. Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: `Email delivery is not configured on this server. Please reach out directly at ${PERSONAL_INFO.email}.`,
      },
      { status: 503 }
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || PERSONAL_INFO.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: subject
          ? `[Portfolio] ${subject}`
          : `[Portfolio] New inquiry from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Subject: ${subject || "N/A"}`,
          "",
          "Message:",
          message,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `Email delivery service returned an error. Please email ${PERSONAL_INFO.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Message sent successfully. Thank you for reaching out.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unable to reach the email delivery service. Please email ${PERSONAL_INFO.email} directly.`,
      },
      { status: 502 }
    );
  }
}
