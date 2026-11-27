import { NextResponse } from "next/server";

// Per-process fallback throttle. Use a shared limiter (Redis/WAF) when scaling to multiple instances.
const hits = new Map<string, { count: number; reset: number }>();
export function rateLimited(request: Request, key: string, limit = 8) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const id = `${key}:${forwarded}`;
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [storedKey, storedValue] of hits) {
      if (storedValue.reset < now) hits.delete(storedKey);
    }
    if (hits.size > 10000) hits.clear();
  }
  const entry = hits.get(id);
  if (!entry || entry.reset < now) {
    hits.set(id, { count: 1, reset: now + 10 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

export function jsonError(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status });
}

export async function readJson(request: Request) {
  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > 12_000) throw new Error("PAYLOAD_TOO_LARGE");
  return JSON.parse(raw) as unknown;
}
