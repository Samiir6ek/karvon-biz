import { db } from "@/lib/db/client";
import { Prisma } from "@/lib/generated/prisma/client";
import type { DateRange } from "@/lib/analytics/date-range";

export type OverviewTotals = {
  uniqueVisitors: number;
  pageviews: number;
  sessions: number;
  avgSessionDurationSec: number;
  bounceRate: number;
  newSubscribers: number;
};

async function totalsFor(from: Date, to: Date): Promise<OverviewTotals> {
  const [basic] = await db.$queryRaw<
    { unique_visitors: bigint; pageviews: bigint; sessions: bigint }[]
  >(Prisma.sql`
    SELECT
      COUNT(DISTINCT visitor_hash)::bigint AS unique_visitors,
      COUNT(*) FILTER (WHERE name = 'pageview')::bigint AS pageviews,
      COUNT(DISTINCT session_id)::bigint AS sessions
    FROM events
    WHERE created_at BETWEEN ${from} AND ${to}
  `);

  const [sessionStats] = await db.$queryRaw<
    { avg_duration: number | null; bounce_rate: number | null }[]
  >(Prisma.sql`
    WITH session_durations AS (
      SELECT
        session_id,
        COUNT(*) AS event_count,
        EXTRACT(EPOCH FROM (MAX(created_at) - MIN(created_at))) AS duration_sec
      FROM events
      WHERE created_at BETWEEN ${from} AND ${to}
      GROUP BY session_id
    )
    SELECT
      AVG(duration_sec) FILTER (WHERE event_count > 1) AS avg_duration,
      (COUNT(*) FILTER (WHERE event_count = 1))::float / NULLIF(COUNT(*), 0) * 100 AS bounce_rate
    FROM session_durations
  `);

  const newSubscribers = await db.subscriber.count({
    where: { createdAt: { gte: from, lte: to } },
  });

  return {
    uniqueVisitors: Number(basic?.unique_visitors ?? 0),
    pageviews: Number(basic?.pageviews ?? 0),
    sessions: Number(basic?.sessions ?? 0),
    avgSessionDurationSec: Math.round(sessionStats?.avg_duration ?? 0),
    bounceRate: Math.round((sessionStats?.bounce_rate ?? 0) * 10) / 10,
    newSubscribers,
  };
}

export async function getOverviewStats(range: DateRange) {
  const [current, previous, totalActiveSubscribers] = await Promise.all([
    totalsFor(range.from, range.to),
    totalsFor(range.prevFrom, range.prevTo),
    db.subscriber.count({ where: { status: "active" } }),
  ]);

  return { current, previous, totalActiveSubscribers };
}

export async function getDailySeries(range: DateRange) {
  const rows = await db.$queryRaw<{ day: Date; visitors: bigint; pageviews: bigint }[]>(Prisma.sql`
    SELECT
      date_trunc('day', created_at) AS day,
      COUNT(DISTINCT visitor_hash)::bigint AS visitors,
      COUNT(*) FILTER (WHERE name = 'pageview')::bigint AS pageviews
    FROM events
    WHERE created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY day
    ORDER BY day ASC
  `);

  return rows.map((r) => ({
    date: r.day.toISOString().slice(0, 10),
    visitors: Number(r.visitors),
    pageviews: Number(r.pageviews),
  }));
}

export async function getLiveVisitorCount(): Promise<number> {
  const fiveMinAgo = new Date(Date.now() - 5 * 60_000);
  const [row] = await db.$queryRaw<{ count: bigint }[]>(Prisma.sql`
    SELECT COUNT(DISTINCT visitor_hash)::bigint AS count
    FROM events
    WHERE created_at >= ${fiveMinAgo}
  `);
  return Number(row?.count ?? 0);
}

export async function getTopPages(range: DateRange, limit = 5) {
  const rows = await db.$queryRaw<{ path: string; count: bigint }[]>(Prisma.sql`
    SELECT path, COUNT(*)::bigint AS count
    FROM events
    WHERE name = 'pageview' AND path IS NOT NULL
      AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY path
    ORDER BY count DESC
    LIMIT ${limit}
  `);
  return rows.map((r) => ({ path: r.path, count: Number(r.count) }));
}

export async function getTopReferrers(range: DateRange, limit = 5) {
  const rows = await db.$queryRaw<{ referrer_domain: string; count: bigint }[]>(Prisma.sql`
    SELECT referrer_domain, COUNT(*)::bigint AS count
    FROM events
    WHERE name = 'pageview' AND referrer_domain IS NOT NULL
      AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY referrer_domain
    ORDER BY count DESC
    LIMIT ${limit}
  `);
  return rows.map((r) => ({ domain: r.referrer_domain, count: Number(r.count) }));
}

export async function getTopCountries(range: DateRange, limit = 5) {
  const rows = await db.$queryRaw<{ country: string; count: bigint }[]>(Prisma.sql`
    SELECT country, COUNT(DISTINCT visitor_hash)::bigint AS count
    FROM events
    WHERE country IS NOT NULL
      AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY country
    ORDER BY count DESC
    LIMIT ${limit}
  `);
  return rows.map((r) => ({ country: r.country, count: Number(r.count) }));
}
