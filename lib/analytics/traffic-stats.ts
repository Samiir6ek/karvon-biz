import { db } from "@/lib/db/client";
import { Prisma } from "@/lib/generated/prisma/client";
import type { DateRange } from "@/lib/analytics/date-range";

export async function getReferrerDomains(range: DateRange, limit = 20) {
  const rows = await db.$queryRaw<{ domain: string; count: bigint }[]>(Prisma.sql`
    SELECT COALESCE(referrer_domain, 'direct') AS domain, COUNT(*)::bigint AS count
    FROM events
    WHERE name = 'pageview' AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY domain
    ORDER BY count DESC
    LIMIT ${limit}
  `);
  return rows.map((r) => ({ domain: r.domain, count: Number(r.count) }));
}

export async function getUtmCampaigns(range: DateRange, limit = 20) {
  const rows = await db.$queryRaw<
    { utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; count: bigint }[]
  >(Prisma.sql`
    SELECT utm_source, utm_medium, utm_campaign, COUNT(*)::bigint AS count
    FROM events
    WHERE name = 'pageview' AND utm_campaign IS NOT NULL
      AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY utm_source, utm_medium, utm_campaign
    ORDER BY count DESC
    LIMIT ${limit}
  `);
  return rows.map((r) => ({
    source: r.utm_source,
    medium: r.utm_medium,
    campaign: r.utm_campaign,
    count: Number(r.count),
  }));
}

export async function getDeviceBreakdown(range: DateRange) {
  async function breakdown(column: "device" | "browser" | "os") {
    const rows = await db.$queryRaw<{ value: string; count: bigint }[]>(Prisma.sql`
      SELECT ${Prisma.raw(column)} AS value, COUNT(DISTINCT visitor_hash)::bigint AS count
      FROM events
      WHERE ${Prisma.raw(column)} IS NOT NULL AND created_at BETWEEN ${range.from} AND ${range.to}
      GROUP BY value
      ORDER BY count DESC
    `);
    return rows.map((r) => ({ value: r.value, count: Number(r.count) }));
  }

  const [device, browser, os] = await Promise.all([
    breakdown("device"),
    breakdown("browser"),
    breakdown("os"),
  ]);

  return { device, browser, os };
}

export async function getCountryBreakdown(range: DateRange, limit = 20) {
  const rows = await db.$queryRaw<{ country: string; count: bigint }[]>(Prisma.sql`
    SELECT country, COUNT(DISTINCT visitor_hash)::bigint AS count
    FROM events
    WHERE country IS NOT NULL AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY country
    ORDER BY count DESC
    LIMIT ${limit}
  `);
  return rows.map((r) => ({ country: r.country, count: Number(r.count) }));
}

export async function getOutboundClicks(range: DateRange) {
  const rows = await db.$queryRaw<{ target: string; count: bigint }[]>(Prisma.sql`
    SELECT props->>'target' AS target, COUNT(*)::bigint AS count
    FROM events
    WHERE name = 'outbound_click' AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY target
    ORDER BY count DESC
  `);
  return rows.map((r) => ({ target: r.target, count: Number(r.count) }));
}

export async function getCtaClicks(range: DateRange) {
  const rows = await db.$queryRaw<{ cta_id: string; count: bigint }[]>(Prisma.sql`
    SELECT props->>'ctaId' AS cta_id, COUNT(*)::bigint AS count
    FROM events
    WHERE name = 'cta_click' AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY cta_id
    ORDER BY count DESC
  `);
  return rows.map((r) => ({ ctaId: r.cta_id, count: Number(r.count) }));
}
