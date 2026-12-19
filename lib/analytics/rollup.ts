import { db } from "@/lib/db/client";
import { Prisma } from "@/lib/generated/prisma/client";

/**
 * Fills/refreshes daily_stats for the given day (default: yesterday, since
 * "today" isn't finished yet). Safe to re-run — upserts by date.
 */
export async function rollupDay(date: Date = yesterday()): Promise<void> {
  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(date);
  dayEnd.setHours(23, 59, 59, 999);
  const dateKey = dayStart.toISOString().slice(0, 10);

  const [basic] = await db.$queryRaw<
    { unique_visitors: bigint; pageviews: bigint; sessions: bigint }[]
  >(Prisma.sql`
    SELECT
      COUNT(DISTINCT visitor_hash)::bigint AS unique_visitors,
      COUNT(*) FILTER (WHERE name = 'pageview')::bigint AS pageviews,
      COUNT(DISTINCT session_id)::bigint AS sessions
    FROM events
    WHERE created_at BETWEEN ${dayStart} AND ${dayEnd}
  `);

  const [sessionStats] = await db.$queryRaw<{ avg_duration: number | null; bounce_rate: number | null }[]>(
    Prisma.sql`
      WITH session_durations AS (
        SELECT session_id, COUNT(*) AS event_count,
          EXTRACT(EPOCH FROM (MAX(created_at) - MIN(created_at))) AS duration_sec
        FROM events
        WHERE created_at BETWEEN ${dayStart} AND ${dayEnd}
        GROUP BY session_id
      )
      SELECT
        AVG(duration_sec) FILTER (WHERE event_count > 1) AS avg_duration,
        (COUNT(*) FILTER (WHERE event_count = 1))::float / NULLIF(COUNT(*), 0) * 100 AS bounce_rate
      FROM session_durations
    `
  );

  const newSubscribers = await db.subscriber.count({
    where: { createdAt: { gte: dayStart, lte: dayEnd } },
  });

  await db.dailyStat.upsert({
    where: { date: dateKey },
    create: {
      date: dateKey,
      uniqueVisitors: Number(basic?.unique_visitors ?? 0),
      pageviews: Number(basic?.pageviews ?? 0),
      sessions: Number(basic?.sessions ?? 0),
      avgSessionSec: Math.round(sessionStats?.avg_duration ?? 0),
      bounceRate: Math.round((sessionStats?.bounce_rate ?? 0) * 10) / 10,
      newSubscribers,
    },
    update: {
      uniqueVisitors: Number(basic?.unique_visitors ?? 0),
      pageviews: Number(basic?.pageviews ?? 0),
      sessions: Number(basic?.sessions ?? 0),
      avgSessionSec: Math.round(sessionStats?.avg_duration ?? 0),
      bounceRate: Math.round((sessionStats?.bounce_rate ?? 0) * 10) / 10,
      newSubscribers,
    },
  });
}

function yesterday(): Date {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d;
}
