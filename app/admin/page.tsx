import { resolveDateRange, percentChange } from "@/lib/analytics/date-range";
import {
  getOverviewStats,
  getDailySeries,
  getLiveVisitorCount,
  getTopPages,
  getTopReferrers,
  getTopCountries,
} from "@/lib/analytics/overview-stats";
import { DateRangePicker } from "@/components/admin/DateRangePicker";
import { KpiCard } from "@/components/admin/KpiCard";
import { VisitorsChart } from "@/components/admin/VisitorsChart";
import { LiveCounter } from "@/components/admin/LiveCounter";

export default async function AdminOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; from?: string; to?: string }>;
}) {
  const params = await searchParams;
  const range = resolveDateRange(params);

  const [{ current, previous, totalActiveSubscribers }, series, liveCount, topPages, topReferrers, topCountries] =
    await Promise.all([
      getOverviewStats(range),
      getDailySeries(range),
      getLiveVisitorCount(),
      getTopPages(range),
      getTopReferrers(range),
      getTopCountries(range),
    ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-bold text-slate-900">Overview — {range.label}</h1>
        <div className="flex items-center gap-3">
          <LiveCounter initialCount={liveCount} />
          <DateRangePicker />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <KpiCard
          label="Unique visitors"
          value={current.uniqueVisitors}
          deltaPct={percentChange(current.uniqueVisitors, previous.uniqueVisitors)}
        />
        <KpiCard
          label="Pageviews"
          value={current.pageviews}
          deltaPct={percentChange(current.pageviews, previous.pageviews)}
        />
        <KpiCard
          label="Sessions"
          value={current.sessions}
          deltaPct={percentChange(current.sessions, previous.sessions)}
        />
        <KpiCard
          label="Avg. session"
          value={`${Math.floor(current.avgSessionDurationSec / 60)}m ${current.avgSessionDurationSec % 60}s`}
        />
        <KpiCard
          label="Bounce rate"
          value={`${current.bounceRate}%`}
          deltaPct={percentChange(current.bounceRate, previous.bounceRate)}
        />
        <KpiCard
          label="New subscribers"
          value={current.newSubscribers}
          deltaPct={percentChange(current.newSubscribers, previous.newSubscribers)}
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="mb-3 text-xs text-slate-500">
          Total active subscribers: <span className="font-semibold text-slate-900">{totalActiveSubscribers}</span>
        </p>
        <VisitorsChart data={series} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <TopList title="Top pages" rows={topPages.map((p) => ({ label: p.path, count: p.count }))} />
        <TopList title="Top referrers" rows={topReferrers.map((r) => ({ label: r.domain, count: r.count }))} />
        <TopList title="Top countries" rows={topCountries.map((c) => ({ label: c.country, count: c.count }))} />
      </div>
    </div>
  );
}

function TopList({ title, rows }: { title: string; rows: { label: string; count: number }[] }) {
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
