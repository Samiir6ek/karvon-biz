"use client";

import { formatUzs } from "@/lib/format";

export function MoneySlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix = "so‘m",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix?: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label className="text-sm font-medium text-(--color-slate)/80">
          {label}
        </label>
        <span className="font-numeric text-sm font-bold text-(--color-teal)">
          {formatUzs(value)} {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
      />
      <div className="mt-1 flex justify-between text-[11px] text-(--color-slate)/40">
        <span>{formatUzs(min)}</span>
        <span>{formatUzs(max)}</span>
      </div>
    </div>
  );
}
