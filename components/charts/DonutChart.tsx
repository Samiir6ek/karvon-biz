"use client";

export type DonutDatum = {
  label: string;
  value: number;
  color: string;
};

export function DonutChart({ data, centerLabel }: { data: DonutDatum[]; centerLabel?: string }) {
  const total = data.reduce((sum, d) => sum + Math.max(d.value, 0), 0) || 1;
  const radius = 15.9155;
  const circumference = 2 * Math.PI * radius;

  const segments = data.reduce<
    Array<DonutDatum & { dash: number; gap: number; offset: number }>
  >((acc, d) => {
    const previousOffset = acc.length > 0 ? acc[acc.length - 1].offset + acc[acc.length - 1].dash : 0;
    const fraction = Math.max(d.value, 0) / total;
    const dash = fraction * circumference;
    const gap = circumference - dash;
    return [...acc, { ...d, dash, gap, offset: previousOffset }];
  }, []);

  return (
    <div className="flex items-center gap-5">
      <div className="relative h-32 w-32 shrink-0">
        <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
          <circle cx="18" cy="18" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="4" />
          {segments.map((d) => (
            <circle
              key={d.label}
              cx="18"
              cy="18"
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth="4"
              strokeDasharray={`${d.dash} ${d.gap}`}
              strokeDashoffset={-d.offset}
              strokeLinecap="butt"
            />
          ))}
        </svg>
        {centerLabel && (
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <span className="font-numeric text-xs font-bold text-(--color-slate)">
              {centerLabel}
            </span>
          </div>
        )}
      </div>
      <ul className="flex flex-col gap-1.5">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: d.color }}
            />
            <span className="text-(--color-slate)/70">{d.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
