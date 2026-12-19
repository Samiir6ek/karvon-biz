import { resolveDateRange } from "@/lib/analytics/date-range";
import {
  getLessonStats,
  getBekatFunnel,
  getStoryStats,
  getCalculatorStats,
  getGlossaryStats,
} from "@/lib/analytics/content-stats";
import { DateRangePicker } from "@/components/admin/DateRangePicker";

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; from?: string; to?: string }>;
}) {
  const params = await searchParams;
  const range = resolveDateRange(params);

  const [lessons, funnel, stories, calculators, glossary] = await Promise.all([
    getLessonStats(range),
    getBekatFunnel(range),
    getStoryStats(range),
    getCalculatorStats(range),
    getGlossaryStats(range),
  ]);

  const maxFunnel = Math.max(1, ...funnel.map((f) => f.visitors));
  const lessonsByBekat = Array.from({ length: 5 }, (_, i) => i + 1).map((bekat) => ({
    bekat,
    lessons: lessons.filter((l) => l.bekat === bekat),
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-bold text-slate-900">Content — {range.label}</h1>
        <DateRangePicker />
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">Bekat funnel</h2>
        <div className="flex flex-col gap-2">
          {funnel.map((f) => (
            <div key={f.bekat} className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-xs font-medium text-slate-500">Bekat {f.bekat}</span>
              <div className="h-5 flex-1 rounded-full bg-slate-100">
                <div
                  className="h-5 rounded-full bg-teal-600"
                  style={{ width: `${(f.visitors / maxFunnel) * 100}%` }}
                />
              </div>
              <span className="w-12 shrink-0 text-right text-xs font-semibold text-slate-900">
                {f.visitors}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">Lessons</h2>
        {lessonsByBekat.map(({ bekat, lessons: rows }) => (
          <div key={bekat} className="mb-5 last:mb-0">
            <p className="mb-2 text-xs font-semibold text-slate-500">Bekat {bekat}</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400">
                  <th className="py-1 font-medium">Lesson</th>
                  <th className="py-1 font-medium">Views</th>
                  <th className="py-1 font-medium">Unique</th>
                  <th className="py-1 font-medium">Completion</th>
                  <th className="py-1 font-medium">Avg. time</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((lesson) => (
                  <tr key={lesson.slug} className="border-t border-slate-100">
                    <td className="py-1.5 pr-2 text-slate-700">{lesson.title}</td>
                    <td className="py-1.5 text-slate-700">{lesson.views}</td>
                    <td className="py-1.5 text-slate-700">{lesson.uniqueViewers}</td>
                    <td className="py-1.5 text-slate-700">{lesson.completionRate}%</td>
                    <td className="py-1.5 text-slate-700">
                      {lesson.avgTimeOnPageSec ? `${lesson.avgTimeOnPageSec}s` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <ListCard
          title="Stories"
          rows={stories.map((s) => ({ label: s.slug, count: s.views }))}
        />
        <ListCard
          title="Calculators"
          rows={calculators.map((c) => ({ label: c.calculator, count: c.uses }))}
        />
        <ListCard
          title="Top searched terms"
          rows={glossary.topSearched.map((g) => ({ label: g.term, count: g.count }))}
        />
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-2 text-sm font-semibold text-slate-700">
          Glossary searches with no results
        </h2>
        <p className="mb-3 text-xs text-slate-400">These terms are worth adding to the glossary.</p>
        {glossary.noResults.length === 0 ? (
          <p className="text-sm text-slate-400">None in this period.</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {glossary.noResults.map((g) => (
              <li
                key={g.term}
                className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700"
              >
                {g.term} ({g.count})
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function ListCard({ title, rows }: { title: string; rows: { label: string; count: number }[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-slate-500">{title}</p>
      {rows.length === 0 ? (
        <p className="text-sm text-slate-400">No data yet.</p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {rows.map((row) => (
            <li key={row.label} className="flex items-center justify-between text-sm">
              <span className="truncate text-slate-700">{row.label}</span>
              <span className="font-semibold text-slate-900">{row.count}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
