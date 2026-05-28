import { NextResponse } from "next/server";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Missing or invalid fields" }, { status: 422 });
  }

  // No mail provider is wired in this static landing build — record the
  // enquiry to the server log so it isn't silently dropped. Swap this for
  // an email/CRM integration when one is available.
  console.log("[contact] enquiry", { name, email, company: body.company ?? "", message });

  return NextResponse.json({ ok: true });
}
