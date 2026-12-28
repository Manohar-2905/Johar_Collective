import { Resend } from "resend";

export const runtime = "nodejs";

type Inquiry = { name?: unknown; email?: unknown; inquiryType?: unknown; message?: unknown };

export async function POST(request: Request) {
  let payload: Inquiry;
  try {
    payload = (await request.json()) as Inquiry;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const inquiryType = typeof payload.inquiryType === "string" ? payload.inquiryType.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const validEmail = email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (name.length < 2 || name.length > 120 || !validEmail || message.length < 10 || message.length > 5000) {
    return Response.json({ error: "Please check your details and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return Response.json({ error: "Contact email is not configured." }, { status: 503 });
  }

  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: "Johar Collective inquiry: " + (inquiryType || "New message"),
    text: [
      "Name: " + name,
      "Email: " + email,
      "Inquiry type: " + (inquiryType || "Not specified"),
      "",
      "Message:",
      message,
    ].join("\n"),
  });
  if (result.error) return Response.json({ error: "Email could not be sent." }, { status: 502 });
  return Response.json({ ok: true });
}
