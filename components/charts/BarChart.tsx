"use client";

import { formatUzs } from "@/lib/format";

export type BarDatum = {
  label: string;
  value: number;
  color: string;
};

export function BarChart({ data }: { data: BarDatum[] }) {
  const max = Math.max(...data.map((d) => Math.abs(d.value)), 1);

  return (
    <div className="flex items-end justify-around gap-4 px-2" style={{ height: 160 }}>
      {data.map((d) => {
        const heightPct = Math.max((Math.abs(d.value) / max) * 100, 2);
        return (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
            <span className="font-numeric text-xs font-bold text-(--color-slate)">
              {formatUzs(d.value)}
            </span>
            <div className="flex h-[120px] w-full items-end justify-center">
              <div
                className="w-10 rounded-t-md transition-all sm:w-14"
                style={{ height: `${heightPct}%`, backgroundColor: d.color }}
              />
            </div>
            <span className="text-center text-[11px] font-medium text-(--color-slate)/60">
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
