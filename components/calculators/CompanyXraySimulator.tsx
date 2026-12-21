"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";
import { useLanguage, type Language } from "@/lib/i18n";

type CompanyKey = "supermarket" | "fintech";

const NUMBERS: Record<CompanyKey, { revenue: number; grossProfit: number; netProfit: number; liquidity: number }> = {
  supermarket: { revenue: 10000000000, grossProfit: 2000000000, netProfit: 400000000, liquidity: 1.6 },
  fintech: { revenue: 3000000000, grossProfit: 2400000000, netProfit: 900000000, liquidity: 2.2 },
};

const PROFILE_TEXT: Record<Language, Record<CompanyKey, { label: string; note: string }>> = {
  uz: {
    supermarket: { label: "Kompaniya A (Supermarket)", note: "Past marja, lekin katta hajm va barqaror to‘lov qobiliyati." },
    fintech: {
      label: "Kompaniya B (Fintex / IT Ilova)",
      note: "Tushumi 3 barobar kam bo‘lsa ham, sof foydasi 2 barobar ko‘p!",
    },
  },
  ru: {
    supermarket: { label: "Компания A (Супермаркет)", note: "Низкая маржа, но большой объём и стабильная платёжеспособность." },
    fintech: {
      label: "Компания B (Финтех / IT-приложение)",
      note: "Выручка в 3 раза меньше, но чистая прибыль в 2 раза больше!",
    },
  },
  en: {
    supermarket: { label: "Company A (Supermarket)", note: "Low margin, but large volume and stable liquidity." },
    fintech: {
      label: "Company B (Fintech / IT App)",
      note: "Revenue is 3x smaller, but net profit is 2x larger!",
    },
  },
};

const UI_TEXT = {
  uz: { prompt: "2 ta kompaniyani solishtiring: qaysi biri aslida kuchliroq?", revenue: "Tushum", grossMargin: "Yalpi marja", netMargin: "Sof marja", liquidity: "Likvidlik" },
  ru: { prompt: "Сравните две компании: какая на самом деле сильнее?", revenue: "Выручка", grossMargin: "Валовая маржа", netMargin: "Чистая маржа", liquidity: "Ликвидность" },
  en: { prompt: "Compare two companies: which one is actually stronger?", revenue: "Revenue", grossMargin: "Gross margin", netMargin: "Net margin", liquidity: "Liquidity" },
};

export function CompanyXraySimulator() {
  const { language } = useLanguage();
  const [company, setCompany] = useState<CompanyKey>("supermarket");
  const n = NUMBERS[company];
  const profiles = PROFILE_TEXT[language];
  const ui = UI_TEXT[language];
  const grossMargin = (n.grossProfit / n.revenue) * 100;
  const netMargin = (n.netProfit / n.revenue) * 100;

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">{ui.prompt}</p>
      <div className="flex gap-2">
        {(Object.keys(NUMBERS) as CompanyKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setCompany(key)}
            className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
              company === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {profiles[key].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{ui.revenue}</p>
          <p className="font-numeric text-sm font-bold text-(--color-slate)">
            {formatUzs(n.revenue)}
          </p>
        </div>
        <div className="rounded-xl bg-(--color-teal)/10 p-3">
          <p className="text-xs font-semibold text-(--color-teal)">{ui.grossMargin}</p>
          <p className="font-numeric text-sm font-bold text-(--color-teal)">
            {grossMargin.toFixed(0)}%
          </p>
        </div>
        <div className="rounded-xl bg-(--color-amber)/10 p-3">
          <p className="text-xs font-semibold text-(--color-amber)">{ui.netMargin}</p>
          <p className="font-numeric text-sm font-bold text-(--color-amber)">
            {netMargin.toFixed(0)}%
          </p>
        </div>
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{ui.liquidity}</p>
          <p className="font-numeric text-sm font-bold text-(--color-slate)">
            {n.liquidity.toFixed(1)}
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
        {profiles[company].note}
      </p>
    </div>
  );
}
