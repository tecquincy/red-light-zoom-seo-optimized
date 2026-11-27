import { NextResponse } from "next/server";
import { getPool } from "../../../lib/db";
import { bookingSchema } from "../../../lib/validation";
import { jsonError, rateLimited, readJson } from "../../../lib/api";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (rateLimited(request, "booking", 5)) return jsonError("Too many requests. Please try again later.", 429);
  try {
    const raw = await readJson(request);
    const parsed = bookingSchema.safeParse(raw);
    if (!parsed.success) return jsonError(parsed.error.issues[0]?.message || "Please check your details.", 400);
    if (parsed.data.website) return jsonError("Unable to process this submission.", 400);
    const pool = getPool();
    const result = await pool.query(
      `INSERT INTO booking_requests (name,email,organization,organization_type,preferred_date,preferred_time,notes) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
      [parsed.data.name, parsed.data.email, parsed.data.organization, parsed.data.organizationType, parsed.data.preferredDate, parsed.data.preferredTime, parsed.data.notes],
    );
    return NextResponse.json({ ok: true, reference: result.rows[0].id, message: "Your consultation request has been received. We will contact you to confirm a time." }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "PAYLOAD_TOO_LARGE") return jsonError("Your submission is too large.", 413);
    if (error instanceof SyntaxError) return jsonError("Invalid form submission. Please try again.", 400);
    if (error instanceof Error && error.message === "DATABASE_NOT_CONFIGURED") return jsonError("Booking requests are not configured yet. Please try again later.", 503);
    console.error("Booking request failed", error);
    return jsonError("We couldn't save your request. Please try again later.", 500);
  }
}
