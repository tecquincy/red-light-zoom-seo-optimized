import { NextResponse } from "next/server";
import { getPool } from "../../../lib/db";
import { newsletterSchema } from "../../../lib/validation";
import { jsonError, rateLimited, readJson } from "../../../lib/api";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (rateLimited(request, "newsletter", 5)) return jsonError("Too many attempts. Please try again later.", 429);
  try {
    const raw = await readJson(request);
    const parsed = newsletterSchema.safeParse(raw);
    if (!parsed.success) return jsonError("Enter a valid email and confirm your subscription.", 400);
    if (parsed.data.website) return jsonError("Unable to process this submission.", 400);
    const pool = getPool();
    await pool.query(
      `INSERT INTO newsletter_subscribers (email) VALUES ($1) ON CONFLICT (email) DO UPDATE SET subscribed_at = NOW(), unsubscribed_at = NULL`,
      [parsed.data.email],
    );
    return NextResponse.json({ ok: true, message: "You're subscribed to Red-light Zoom updates." }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "PAYLOAD_TOO_LARGE") return jsonError("Your submission is too large.", 413);
    if (error instanceof SyntaxError) return jsonError("Invalid form submission. Please try again.", 400);
    if (error instanceof Error && error.message === "DATABASE_NOT_CONFIGURED") return jsonError("Newsletter signup is not configured yet. Please try again later.", 503);
    console.error("Newsletter signup failed", error);
    return jsonError("We couldn't save your subscription. Please try again later.", 500);
  }
}
