import { NextResponse, type NextRequest } from "next/server";
import { contactData } from "@/lib/data/contact";
import {
  validateInquiryPayload,
  type ProjectInquiryPayload,
} from "@/lib/validation/inquiry";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const ipRateLimits = new Map<string, RateLimitEntry>();

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  // Prune expired entries periodically to prevent unbounded growth
  if (ipRateLimits.size > 500) {
    for (const [key, entry] of ipRateLimits.entries()) {
      if (entry.resetAt <= now) {
        ipRateLimits.delete(key);
      }
    }
  }

  const existing = ipRateLimits.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipRateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body. Expected JSON." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json(
      { error: "Invalid inquiry payload." },
      { status: 400 }
    );
  }

  const body = rawBody as Record<string, unknown>;

  // Honeypot check: silently accept bot submissions without sending email
  if (asTrimmedString(body.website).length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp, Date.now())) {
    return NextResponse.json(
      {
        error:
          "Too many inquiries sent from this address. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const payload: ProjectInquiryPayload = {
    fullName: asTrimmedString(body.fullName),
    email: asTrimmedString(body.email),
    businessName: asTrimmedString(body.businessName),
    category: asTrimmedString(body.category),
    description: asTrimmedString(body.description),
  };

  const fieldErrors = validateInquiryPayload(payload);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim();
  const fromEmail = process.env.INQUIRY_FROM_EMAIL?.trim();

  if (!resendApiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      {
        error:
          "The inquiry email service is not configured yet. Please reach out using the direct contact options.",
      },
      { status: 503 }
    );
  }

  const categoryLabel =
    contactData.categories.find((c) => c.value === payload.category)?.label ??
    payload.category;

  const subject = `New EXYLET Inquiry: ${payload.fullName} (${payload.businessName})`;

  const textBody = [
    `New project inquiry from ${payload.fullName}`,
    ``,
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Business: ${payload.businessName}`,
    `Category: ${categoryLabel}`,
    ``,
    `Project Description:`,
    payload.description,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: sans-serif; color: #292723; line-height: 1.5; max-width: 600px;">
      <h2 style="margin: 0 0 16px;">New EXYLET Project Inquiry</h2>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px;">
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 700;">Name</td><td style="padding: 6px 0;">${escapeHtml(payload.fullName)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 700;">Email</td><td style="padding: 6px 0;">${escapeHtml(payload.email)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 700;">Business</td><td style="padding: 6px 0;">${escapeHtml(payload.businessName)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 700;">Category</td><td style="padding: 6px 0;">${escapeHtml(categoryLabel)}</td></tr>
      </table>
      <p style="font-weight: 700; margin: 0 0 6px;">Project Description</p>
      <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(payload.description)}</p>
    </div>
  `;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          error:
            "We could not deliver your inquiry right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        error:
          "A network error occurred while sending your inquiry. Please try again.",
      },
      { status: 502 }
    );
  }
}
