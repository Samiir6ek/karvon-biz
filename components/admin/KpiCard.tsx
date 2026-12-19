export function KpiCard({
  label,
  value,
  deltaPct,
}: {
  label: string;
  value: string | number;
  deltaPct?: number | null;
}) {
  const showDelta = typeof deltaPct === "number" && Number.isFinite(deltaPct);
  const up = showDelta && (deltaPct as number) >= 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
      {showDelta && (
        <p className={`mt-1 text-xs font-semibold ${up ? "text-emerald-600" : "text-red-500"}`}>
          {up ? "↑" : "↓"} {Math.abs(deltaPct as number).toFixed(1)}% vs previous period
        </p>
      )}
    </div>
  );
}
