import { resolveDateRange } from "@/lib/analytics/date-range";
import {
  getReferrerDomains,
  getUtmCampaigns,
  getDeviceBreakdown,
  getCountryBreakdown,
  getOutboundClicks,
  getCtaClicks,
} from "@/lib/analytics/traffic-stats";
import { DateRangePicker } from "@/components/admin/DateRangePicker";

export default async function AdminTrafficPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; from?: string; to?: string }>;
}) {
  const params = await searchParams;
  const range = resolveDateRange(params);

  const [referrers, utm, devices, countries, outbound, cta] = await Promise.all([
    getReferrerDomains(range),
    getUtmCampaigns(range),
    getDeviceBreakdown(range),
    getCountryBreakdown(range),
    getOutboundClicks(range),
    getCtaClicks(range),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-bold text-slate-900">Traffic — {range.label}</h1>
        <DateRangePicker />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ListCard title="Referrer domains" rows={referrers.map((r) => ({ label: r.domain, count: r.count }))} />
        <ListCard title="Countries" rows={countries.map((c) => ({ label: c.country, count: c.count }))} />
        <ListCard title="Devices" rows={devices.device.map((d) => ({ label: d.value, count: d.count }))} />
        <ListCard title="Browsers" rows={devices.browser.map((d) => ({ label: d.value, count: d.count }))} />
        <ListCard title="Operating systems" rows={devices.os.map((d) => ({ label: d.value, count: d.count }))} />
        <ListCard title="Outbound clicks" rows={outbound.map((o) => ({ label: o.target, count: o.count }))} />
        <ListCard title="CTA clicks" rows={cta.map((c) => ({ label: c.ctaId, count: c.count }))} />
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">UTM campaigns</h2>
        {utm.length === 0 ? (
          <p className="text-sm text-slate-400">No tagged traffic in this period.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-400">
                <th className="py-1 font-medium">Source</th>
                <th className="py-1 font-medium">Medium</th>
                <th className="py-1 font-medium">Campaign</th>
                <th className="py-1 font-medium">Pageviews</th>
              </tr>
            </thead>
            <tbody>
              {utm.map((row, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="py-1.5 text-slate-700">{row.source ?? "—"}</td>
                  <td className="py-1.5 text-slate-700">{row.medium ?? "—"}</td>
                  <td className="py-1.5 text-slate-700">{row.campaign}</td>
                  <td className="py-1.5 text-slate-700">{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
