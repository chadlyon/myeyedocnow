import { NextResponse } from "next/server";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const preferredContact = body.preferredContact;

  if (
    !name ||
    name.length > 100 ||
    !emailPattern.test(email) ||
    email.length > 254 ||
    phone.length > 40 ||
    (preferredContact !== "email" && preferredContact !== "phone")
  ) {
    return NextResponse.json(
      { error: "Please check your name, email, and contact preference." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;
  const sender = process.env.CONTACT_FROM;

  if (!apiKey || !recipient || !sender) {
    return NextResponse.json(
      {
        error:
          "The contact form isn't available yet. Please email Dr. Cho directly at drcho@myeyedocnow.com.",
      },
      { status: 503 },
    );
  }

  const message = [
    "A new Dry Eye Disease care inquiry was submitted.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Preferred contact: ${preferredContact}`,
    "",
    "No health details were requested by the contact form.",
  ].join("\n");

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: "New Dry Eye Disease care inquiry",
        text: message,
      }),
    });
  } catch (error) {
    console.error("Contact email provider request failed.", error);
    return NextResponse.json(
      { error: "We couldn't send your request. Please email Dr. Cho directly." },
      { status: 502 },
    );
  }

  if (!providerResponse.ok) {
    console.error(
      `Contact email provider returned HTTP ${providerResponse.status}.`,
    );
    return NextResponse.json(
      { error: "We couldn't send your request. Please email Dr. Cho directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
