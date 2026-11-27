import { NextResponse } from "next/server";
import { getPool } from "../../../lib/db";
import { contactSchema } from "../../../lib/validation";
import { jsonError, rateLimited, readJson } from "../../../lib/api";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (rateLimited(request, "contact")) return jsonError("Too many attempts. Please try again later.", 429);
  try {
    const raw = await readJson(request);
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) return jsonError("Please check the form fields and try again.", 400);
    if (parsed.data.website) return jsonError("Unable to process this submission.", 400); // honeypot; never report an unpersisted submission as successful
    const pool = getPool();
    await pool.query(
      `INSERT INTO contact_messages (name, email, organization, topic, message) VALUES ($1,$2,$3,$4,$5)`,
      [parsed.data.name, parsed.data.email, parsed.data.organization, parsed.data.topic, parsed.data.message],
    );
    return NextResponse.json({ ok: true, message: "Your message has been received." }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "PAYLOAD_TOO_LARGE") return jsonError("Your submission is too large.", 413);
    if (error instanceof SyntaxError) return jsonError("Invalid form submission. Please try again.", 400);
    if (error instanceof Error && error.message === "DATABASE_NOT_CONFIGURED") return jsonError("The contact service is not configured yet. Please try again later.", 503);
    console.error("Contact submission failed", error);
    return jsonError("We couldn't save your message. Please try again later.", 500);
  }
}
