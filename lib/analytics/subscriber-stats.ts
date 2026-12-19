import { db } from "@/lib/db/client";
import { Prisma } from "@/lib/generated/prisma/client";
import type { DateRange } from "@/lib/analytics/date-range";

export async function getSubscriberGrowth(range: DateRange) {
  const rows = await db.$queryRaw<{ day: Date; count: bigint }[]>(Prisma.sql`
    SELECT date_trunc('day', created_at) AS day, COUNT(*)::bigint AS count
    FROM subscribers
    WHERE created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY day
    ORDER BY day ASC
  `);
  return rows.map((r) => ({ date: r.day.toISOString().slice(0, 10), count: Number(r.count) }));
}
