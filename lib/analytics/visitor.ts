import { createHash } from "node:crypto";
import { db } from "@/lib/db/client";

/** YYYY-MM-DD in UTC, used as the salt-rotation key and daily_stats key. */
export function todayKey(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

const saltCache = new Map<string, string>();

/** Fetches today's salt, creating one if it doesn't exist yet (race-safe via unique id). */
export async function getDailySalt(date: Date = new Date()): Promise<string> {
  const key = todayKey(date);
  const cached = saltCache.get(key);
  if (cached) return cached;

  const existing = await db.dailySalt.findUnique({ where: { date: key } });
  if (existing) {
    saltCache.set(key, existing.salt);
    return existing.salt;
  }

  const salt = createHash("sha256")
    .update(`${key}:${crypto.randomUUID()}`)
    .digest("hex");

  try {
    const created = await db.dailySalt.create({ data: { date: key, salt } });
    saltCache.set(key, created.salt);
    return created.salt;
  } catch {
    // Another request created it first.
    const row = await db.dailySalt.findUniqueOrThrow({ where: { date: key } });
    saltCache.set(key, row.salt);
    return row.salt;
  }
}

/** sha256(daily_salt + ip + user_agent) — never persists the raw IP. */
export function computeVisitorHash(salt: string, ip: string, userAgent: string): string {
  return createHash("sha256").update(`${salt}:${ip}:${userAgent}`).digest("hex");
}

/**
 * A session is a run of events from the same visitor within 30-minute gaps.
 * We derive a stable session id client-side-ish: based on the visitor hash
 * and a 30-minute time bucket that resets whenever the gap since that
 * visitor's last event exceeds 30 minutes. Since events are the only record
 * we have, we look up the visitor's most recent event to decide whether to
 * continue the previous session or start a new one.
 */
export async function resolveSessionId(visitorHash: string): Promise<string> {
  const SESSION_GAP_MS = 30 * 60 * 1000;
  const last = await db.event.findFirst({
    where: { visitorHash },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true, sessionId: true },
  });

  if (last && Date.now() - last.createdAt.getTime() < SESSION_GAP_MS) {
    return last.sessionId;
  }

  return crypto.randomUUID();
}
