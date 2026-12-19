import Link from "next/link";
import { db } from "@/lib/db/client";
import { resolveDateRange } from "@/lib/analytics/date-range";
import { getSubscriberGrowth } from "@/lib/analytics/subscriber-stats";
import { buildSubscriberWhere } from "@/lib/admin/subscribers";
import { DateRangePicker } from "@/components/admin/DateRangePicker";
import { SubscriberGrowthChart } from "@/components/admin/SubscriberGrowthChart";
import { SubscriberFilters } from "@/components/admin/SubscriberFilters";
import { SubscriberRowActions } from "@/components/admin/SubscriberRowActions";

const PAGE_SIZE = 25;

export default async function AdminSubscribersPage({
  searchParams,
}: {
  searchParams: Promise<{
    range?: string;
    from?: string;
    to?: string;
    q?: string;
    status?: string;
    source?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const range = resolveDateRange(params);
  const page = Math.max(1, Number(params.page) || 1);

  const where = buildSubscriberWhere({
    q: params.q,
    status: params.status as "active" | "unsubscribed" | undefined,
    source: params.source,
  });

  const [subscribers, total, growth] = await Promise.all([
    db.subscriber.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.subscriber.count({ where }),
    getSubscriberGrowth(range),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const exportQuery = new URLSearchParams({
    ...(params.q ? { q: params.q } : {}),
    ...(params.status ? { status: params.status } : {}),
    ...(params.source ? { source: params.source } : {}),
  }).toString();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-bold text-slate-900">Subscribers</h1>
        <DateRangePicker />
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">
          Growth — {range.label}
        </h2>
        <SubscriberGrowthChart data={growth} />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <SubscriberFilters q={params.q} status={params.status} source={params.source} />
          <a
            href={`/api/admin/subscribers/export?${exportQuery}`}
            className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Export CSV
          </a>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs text-slate-400">
              <th className="py-2 font-medium">Email</th>
              <th className="py-2 font-medium">Name</th>
              <th className="py-2 font-medium">Source</th>
              <th className="py-2 font-medium">Lesson</th>
              <th className="py-2 font-medium">Date</th>
              <th className="py-2 font-medium">Status</th>
              <th className="py-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((s) => (
              <tr key={s.id} className="border-b border-slate-100">
                <td className="py-2 text-slate-800">{s.email}</td>
                <td className="py-2 text-slate-600">{s.name ?? "—"}</td>
                <td className="py-2 text-slate-600">{s.source}</td>
                <td className="py-2 text-slate-600">{s.lessonSlug ?? "—"}</td>
                <td className="py-2 text-slate-600">{s.createdAt.toISOString().slice(0, 10)}</td>
                <td className="py-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      s.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
                <td className="py-2">
                  <SubscriberRowActions id={s.id} status={s.status} />
                </td>
              </tr>
            ))}
            {subscribers.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-slate-400">
                  No subscribers match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>
            Page {page} of {totalPages} ({total} total)
          </span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                href={`?${new URLSearchParams({ ...params, page: String(page - 1) } as Record<string, string>).toString()}`}
                className="rounded-full border border-slate-300 px-3 py-1 font-semibold hover:bg-slate-50"
              >
                Previous
              </Link>
            )}
            {page < totalPages && (
              <Link
                href={`?${new URLSearchParams({ ...params, page: String(page + 1) } as Record<string, string>).toString()}`}
                className="rounded-full border border-slate-300 px-3 py-1 font-semibold hover:bg-slate-50"
              >
                Next
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
