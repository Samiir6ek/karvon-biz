"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

type CompanyType = "importer" | "exporter";

const BASE_PROFIT = 50000000;

const TEXT = {
  uz: {
    prompt: "Dollar kursi o‘zgarsa, kompaniyangiz foydasi nima bo‘ladi?",
    importer: "Importyor (tovar chetdan, sotuv so‘mda)",
    exporter: "Eksportyor / IT (xarajat so‘mda, tushum dollarda)",
    fxChange: "Valyuta kursi o‘zgarishi",
    newProfit: "Yangi oylik sof foyda",
    base: (amount: string, pct: string) => `Boshlang‘ich: ${amount} so‘m (${pct}%)`,
    importerNote: "Yechim: mahalliy xomashyo ulushini oshirish (Localization).",
    exporterNote:
      "Dollarda tushum oladigan eksportyor va IT-autsorsing kompaniyalari so‘m qadrsizlanishidan foyda ko‘radi.",
    currency: "so‘m",
  },
  ru: {
    prompt: "Что произойдёт с прибылью компании при изменении курса доллара?",
    importer: "Импортёр (товар из-за рубежа, продажа в сумах)",
    exporter: "Экспортёр / IT (расходы в сумах, выручка в долларах)",
    fxChange: "Изменение курса валюты",
    newProfit: "Новая месячная чистая прибыль",
    base: (amount: string, pct: string) => `Исходно: ${amount} сум (${pct}%)`,
    importerNote: "Решение: увеличить долю местного сырья (локализация).",
    exporterNote:
      "Экспортёры и IT-аутсорсинговые компании, получающие выручку в долларах, выигрывают от девальвации сума.",
    currency: "сум",
  },
  en: {
    prompt: "What happens to your company's profit if the dollar rate changes?",
    importer: "Importer (goods from abroad, sells in UZS)",
    exporter: "Exporter / IT (costs in UZS, revenue in USD)",
    fxChange: "Exchange rate change",
    newProfit: "New monthly net profit",
    base: (amount: string, pct: string) => `Starting point: ${amount} UZS (${pct}%)`,
    importerNote: "Solution: increase the share of local raw materials (localization).",
    exporterNote:
      "Exporters and IT outsourcing companies earning revenue in dollars benefit from the UZS depreciating.",
    currency: "UZS",
  },
};

export function FxStressTest() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [companyType, setCompanyType] = useState<CompanyType>("importer");
  const [fxChange, setFxChange] = useState(10);

  const sensitivity = companyType === "importer" ? -5.6 : 5.6;
  const profitChangePct = fxChange * sensitivity;
  const newProfit = Math.max(0, BASE_PROFIT * (1 + profitChangePct / 100));

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex gap-2">
        <button
          onClick={() => setCompanyType("importer")}
          className={`flex-1 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
            companyType === "importer"
              ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
              : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
          }`}
        >
          {c.importer}
        </button>
        <button
          onClick={() => setCompanyType("exporter")}
          className={`flex-1 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
            companyType === "exporter"
              ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
              : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
          }`}
        >
          {c.exporter}
        </button>
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label className="text-sm font-medium text-(--color-slate)/80">{c.fxChange}</label>
          <span className="font-numeric text-sm font-bold text-(--color-teal)">
            {fxChange > 0 ? "+" : ""}
            {fxChange}%
          </span>
        </div>
        <input
          type="range"
          min={-10}
          max={25}
          step={1}
          value={fxChange}
          onChange={(e) => setFxChange(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
        />
      </div>

      <div
        className={`rounded-xl p-4 ${newProfit >= BASE_PROFIT ? "bg-(--color-teal)/10" : "bg-red-50"}`}
      >
        <p
          className={`text-xs font-semibold ${newProfit >= BASE_PROFIT ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {c.newProfit}
        </p>
        <p
          className={`font-numeric text-xl font-bold ${newProfit >= BASE_PROFIT ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {formatUzs(newProfit)} {c.currency}
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/60">
          {c.base(formatUzs(BASE_PROFIT), `${profitChangePct >= 0 ? "+" : ""}${profitChangePct.toFixed(0)}`)}
        </p>
      </div>

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
        {companyType === "importer" ? c.importerNote : c.exporterNote}
      </p>
    </div>
  );
}
