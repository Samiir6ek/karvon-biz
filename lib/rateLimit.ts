/**
 * Simple in-memory fixed-window rate limiter.
 *
 * Caveat: state is per server process. Fine for a single Railway instance;
 * if this ever runs with >1 replica, swap this for a Redis/Postgres-backed
 * limiter so limits are shared across instances.
 */

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

// Avoid unbounded growth from one-off keys (e.g. per-IP keys from scanners).
const MAX_BUCKETS = 50_000;

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): { ok: boolean; remaining: number } {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    if (buckets.size >= MAX_BUCKETS) buckets.clear();
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }

  if (existing.count >= limit) {
    return { ok: false, remaining: 0 };
  }

  existing.count += 1;
  return { ok: true, remaining: limit - existing.count };
}
