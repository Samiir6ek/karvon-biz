"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";

type CompanyKey = "supermarket" | "fintech";

const PROFILES: Record<
  CompanyKey,
  {
    label: string;
    revenue: number;
    grossProfit: number;
    netProfit: number;
    liquidity: number;
    note: string;
  }
> = {
  supermarket: {
    label: "Kompaniya A (Supermarket)",
    revenue: 10000000000,
    grossProfit: 2000000000,
    netProfit: 400000000,
    liquidity: 1.6,
    note: "Past marja, lekin katta hajm va barqaror to‘lov qobiliyati.",
  },
  fintech: {
    label: "Kompaniya B (Fintex / IT Ilova)",
    revenue: 3000000000,
    grossProfit: 2400000000,
    netProfit: 900000000,
    liquidity: 2.2,
    note: "Tushumi 3 barobar kam bo‘lsa ham, sof foydasi 2 barobar ko‘p!",
  },
};

export function CompanyXraySimulator() {
  const [company, setCompany] = useState<CompanyKey>("supermarket");
  const p = PROFILES[company];
  const grossMargin = (p.grossProfit / p.revenue) * 100;
  const netMargin = (p.netProfit / p.revenue) * 100;

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">
        2 ta kompaniyani solishtiring: qaysi biri aslida kuchliroq?
      </p>
      <div className="flex gap-2">
        {(Object.keys(PROFILES) as CompanyKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setCompany(key)}
            className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
              company === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {PROFILES[key].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">Tushum</p>
          <p className="font-numeric text-sm font-bold text-(--color-slate)">
            {formatUzs(p.revenue)}
          </p>
        </div>
        <div className="rounded-xl bg-(--color-teal)/10 p-3">
          <p className="text-xs font-semibold text-(--color-teal)">Yalpi marja</p>
          <p className="font-numeric text-sm font-bold text-(--color-teal)">
            {grossMargin.toFixed(0)}%
          </p>
        </div>
        <div className="rounded-xl bg-(--color-amber)/10 p-3">
          <p className="text-xs font-semibold text-(--color-amber)">Sof marja</p>
          <p className="font-numeric text-sm font-bold text-(--color-amber)">
            {netMargin.toFixed(0)}%
          </p>
        </div>
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">Likvidlik</p>
          <p className="font-numeric text-sm font-bold text-(--color-slate)">
            {p.liquidity.toFixed(1)}
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
        {p.note}
      </p>
    </div>
  );
}
