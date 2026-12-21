"use client";

import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const DEFAULT_CURRENCY = { uz: "so‘m", ru: "сум", en: "UZS" };

export function MoneySlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix?: string;
}) {
  const { language } = useLanguage();
  const resolvedSuffix = suffix ?? DEFAULT_CURRENCY[language];

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label className="text-sm font-medium text-(--color-slate)/80">
          {label}
        </label>
        <span className="font-numeric text-sm font-bold text-(--color-teal)">
          {formatUzs(value)} {resolvedSuffix}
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
