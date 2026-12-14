import { NextResponse } from "next/server";

/**
 * "Register your school's interest" endpoint. Emails the enquiry through Resend,
 * using the sascoaustralia.com sending domain already verified for the SASCO site.
 *
 * Environment variables (set in Vercel, never committed):
 *   RESEND_API_KEY  required
 *   INTEREST_FROM   optional, defaults to "WorldWise Website <website@sascoaustralia.com>"
 *   INTEREST_TO     optional, defaults to worldwise@sascoaustralia.com
 */

const SUPPORT_EMAIL = "worldwise@sascoaustralia.com";

const MAX = { name: 120, school: 160, role: 80, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success.
  if (clean(data.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(data.name, MAX.name);
  const school = clean(data.school, MAX.school);
  const role = clean(data.role, MAX.role);
  const email = clean(data.email, MAX.email);
  const message = clean(data.message, MAX.message);

  if (!name || !school || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Interest form: RESEND_API_KEY is not set");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }

  const from = process.env.INTEREST_FROM || "WorldWise Website <website@sascoaustralia.com>";
  const to = process.env.INTEREST_TO || SUPPORT_EMAIL;
  // Strip line breaks so nothing from the visitor can alter the subject line
  const subject = `WorldWise interest: ${name}, ${school}`.replace(/[\r\n]+/g, " ");
  const text = [
    `Name: ${name}`,
    `School: ${school}`,
    role ? `Role: ${role}` : null,
    `Email: ${email}`,
    "",
    message || "(No message)",
    "",
    "Sent from the register-interest form on worldwiseapp.com.au",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject, text }),
  });

  if (!response.ok) {
    console.error("Interest form: Resend returned", response.status, await response.text());
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
