"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";

type CompanyType = "importer" | "exporter";

const BASE_PROFIT = 50000000;

export function FxStressTest() {
  const [companyType, setCompanyType] = useState<CompanyType>("importer");
  const [fxChange, setFxChange] = useState(10);

  const sensitivity = companyType === "importer" ? -5.6 : 5.6;
  const profitChangePct = fxChange * sensitivity;
  const newProfit = Math.max(0, BASE_PROFIT * (1 + profitChangePct / 100));

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Dollar kursi o‘zgarsa, kompaniyangiz foydasi nima bo‘ladi?
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => setCompanyType("importer")}
          className={`flex-1 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
            companyType === "importer"
              ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
              : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
          }`}
        >
          Importyor (tovar chetdan, sotuv so‘mda)
        </button>
        <button
          onClick={() => setCompanyType("exporter")}
          className={`flex-1 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
            companyType === "exporter"
              ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
              : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
          }`}
        >
          Eksportyor / IT (xarajat so‘mda, tushum dollarda)
        </button>
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label className="text-sm font-medium text-(--color-slate)/80">
            Valyuta kursi o‘zgarishi
          </label>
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
          Yangi oylik sof foyda
        </p>
        <p
          className={`font-numeric text-xl font-bold ${newProfit >= BASE_PROFIT ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {formatUzs(newProfit)} so‘m
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/60">
          Boshlang‘ich: {formatUzs(BASE_PROFIT)} so‘m ({profitChangePct >= 0 ? "+" : ""}
          {profitChangePct.toFixed(0)}%)
        </p>
      </div>

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
        {companyType === "importer"
          ? "Yechim: mahalliy xomashyo ulushini oshirish (Localization)."
          : "Dollarda tushum oladigan eksportyor va IT-autsorsing kompaniyalari so‘m qadrsizlanishidan foyda ko‘radi."}
      </p>
    </div>
  );
}
