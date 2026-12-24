import { NextResponse } from "next/server";
import { enquirySchema, fieldErrors } from "@/lib/enquiry";

const clean = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this field in, bots usually do
  if (typeof body === "object" && body !== null && "company" in body && (body as { company?: unknown }).company) {
    return NextResponse.json({ ok: true });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const d = parsed.data;
  const text = [
    `Interest: ${d.interest}`,
    `Route: ${d.route}`,
    `Travel window: ${d.window}`,
    `Group size: ${d.groupSize}`,
    `Experience: ${d.experience}`,
    `Notes: ${d.notes || "-"}`,
    "",
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone or WhatsApp: ${d.phone || "-"}`,
    `Country: ${d.country}`,
    `Preferred reply: ${d.method}`,
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM;

  if (!key || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[enquiry]\n" + text);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ ok: false, error: "Email is not configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: d.email,
      subject: `New enquiry: ${clean(d.interest)} - ${clean(d.name)}`,
      text,
    }),
  });

  if (!res.ok) return NextResponse.json({ ok: false, error: "Could not send" }, { status: 502 });
  return NextResponse.json({ ok: true });
}