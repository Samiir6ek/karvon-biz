import { db } from "@/lib/db/client";
import { Prisma } from "@/lib/generated/prisma/client";
import type { DateRange } from "@/lib/analytics/date-range";
import { allLessons } from "@/data/curriculum";

export async function getLessonStats(range: DateRange) {
  const rows = await db.$queryRaw<
    {
      bekat: string | null;
      slug: string | null;
      views: bigint;
      unique_viewers: bigint;
      completions: bigint;
      avg_time: number | null;
    }[]
  >(Prisma.sql`
    SELECT
      props->>'bekat' AS bekat,
      props->>'lessonSlug' AS slug,
      COUNT(*) FILTER (WHERE name = 'lesson_view')::bigint AS views,
      COUNT(DISTINCT visitor_hash) FILTER (WHERE name = 'lesson_view')::bigint AS unique_viewers,
      COUNT(*) FILTER (WHERE name = 'lesson_complete')::bigint AS completions,
      AVG((props->>'timeOnPageSec')::int) FILTER (WHERE name = 'lesson_complete') AS avg_time
    FROM events
    WHERE name IN ('lesson_view', 'lesson_complete')
      AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY bekat, slug
  `);

  const byKey = new Map(rows.map((r) => [`${r.bekat}:${r.slug}`, r]));

  return allLessons.map((lesson) => {
    const row = byKey.get(`${lesson.trackId}:${lesson.slug}`);
    const views = Number(row?.views ?? 0);
    const completions = Number(row?.completions ?? 0);
    return {
      bekat: lesson.trackId,
      slug: lesson.slug,
      title: lesson.title,
      views,
      uniqueViewers: Number(row?.unique_viewers ?? 0),
      completions,
      completionRate: views > 0 ? Math.round((completions / views) * 1000) / 10 : 0,
      avgTimeOnPageSec: row?.avg_time ? Math.round(row.avg_time) : null,
    };
  });
}

export async function getBekatFunnel(range: DateRange) {
  const rows = await db.$queryRaw<{ bekat: string | null; visitors: bigint }[]>(Prisma.sql`
    SELECT props->>'bekat' AS bekat, COUNT(DISTINCT visitor_hash)::bigint AS visitors
    FROM events
    WHERE name = 'lesson_view' AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY bekat
  `);
  const byBekat = new Map(rows.map((r) => [r.bekat, Number(r.visitors)]));
  return [1, 2, 3, 4, 5].map((bekat) => ({
    bekat,
    visitors: byBekat.get(String(bekat)) ?? 0,
  }));
}

export async function getStoryStats(range: DateRange, limit = 20) {
  const rows = await db.$queryRaw<{ slug: string; views: bigint }[]>(Prisma.sql`
    SELECT props->>'storySlug' AS slug, COUNT(*)::bigint AS views
    FROM events
    WHERE name = 'story_view' AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY slug
    ORDER BY views DESC
    LIMIT ${limit}
  `);
  return rows.map((r) => ({ slug: r.slug, views: Number(r.views) }));
}

export async function getCalculatorStats(range: DateRange) {
  const rows = await db.$queryRaw<{ calculator: string; uses: bigint }[]>(Prisma.sql`
    SELECT props->>'calculator' AS calculator, COUNT(*)::bigint AS uses
    FROM events
    WHERE name = 'calculator_use' AND created_at BETWEEN ${range.from} AND ${range.to}
    GROUP BY calculator
    ORDER BY uses DESC
  `);
  return rows.map((r) => ({ calculator: r.calculator, uses: Number(r.uses) }));
}

export async function getGlossaryStats(range: DateRange, limit = 15) {
  const [topSearched, noResults] = await Promise.all([
    db.$queryRaw<{ term: string; count: bigint }[]>(Prisma.sql`
      SELECT props->>'term' AS term, COUNT(*)::bigint AS count
      FROM events
      WHERE name = 'glossary_search' AND created_at BETWEEN ${range.from} AND ${range.to}
      GROUP BY term
      ORDER BY count DESC
      LIMIT ${limit}
    `),
    db.$queryRaw<{ term: string; count: bigint }[]>(Prisma.sql`
      SELECT props->>'term' AS term, COUNT(*)::bigint AS count
      FROM events
      WHERE name = 'glossary_search' AND (props->>'hasResults') = 'false'
        AND created_at BETWEEN ${range.from} AND ${range.to}
      GROUP BY term
      ORDER BY count DESC
      LIMIT ${limit}
    `),
  ]);

  return {
    topSearched: topSearched.map((r) => ({ term: r.term, count: Number(r.count) })),
    noResults: noResults.map((r) => ({ term: r.term, count: Number(r.count) })),
  };
}
