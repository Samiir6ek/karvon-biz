"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { AlertTriangle } from "lucide-react";

export function BreakEvenPointCalculator() {
  const [fixedCosts, setFixedCosts] = useState(15000000);
  const [sellingPrice, setSellingPrice] = useState(220000);
  const [variableCost, setVariableCost] = useState(120000);
  const [expectedSales, setExpectedSales] = useState(200);

  const contribution = sellingPrice - variableCost;
  const breakEven = contribution > 0 ? Math.ceil(fixedCosts / contribution) : 0;
  const breakEvenDaily = Math.ceil(breakEven / 30);
  const marginOfSafety = expectedSales - breakEven;
  const expectedProfit = marginOfSafety * contribution;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label="Oylik doimiy xarajatlar (ijara + oylik)"
          value={fixedCosts}
          min={2000000}
          max={50000000}
          step={500000}
          onChange={setFixedCosts}
        />
        <MoneySlider
          label="Bitta mahsulot sotuv narxi"
          value={sellingPrice}
          min={10000}
          max={500000}
          step={5000}
          onChange={setSellingPrice}
        />
        <MoneySlider
          label="Bitta mahsulot tannarxi (o‘zgaruvchan)"
          value={variableCost}
          min={5000}
          max={400000}
          step={5000}
          onChange={setVariableCost}
        />
        <MoneySlider
          label="Kutilayotgan oylik sotuv soni"
          value={expectedSales}
          min={10}
          max={1000}
          step={10}
          onChange={setExpectedSales}
          suffix="dona"
        />
      </div>

      <div className="flex flex-col gap-4">
        {contribution <= 0 ? (
          <p className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            Xato! Sotuv narxi tannarxdan past yoki teng — har bir sotuvdan
            zarar ko‘ryapsiz, zararsizlik nuqtasiga hech qachon chiqa
            olmaysiz!
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-(--color-teal)/10 p-3">
                <p className="text-xs font-semibold text-(--color-teal)">
                  Zararsizlik nuqtasi
                </p>
                <p className="font-numeric text-lg font-bold text-(--color-teal)">
                  {formatUzs(breakEven)} dona
                </p>
                <p className="text-[11px] text-(--color-slate)/50">
                  Kuniga {formatUzs(breakEvenDaily)} dona
                </p>
              </div>
              <div
                className={`rounded-xl p-3 ${marginOfSafety >= 0 ? "bg-(--color-amber)/10" : "bg-red-50"}`}
              >
                <p
                  className={`text-xs font-semibold ${marginOfSafety >= 0 ? "text-(--color-amber)" : "text-red-600"}`}
                >
                  Xavfsizlik zaxirasi
                </p>
                <p
                  className={`font-numeric text-lg font-bold ${marginOfSafety >= 0 ? "text-(--color-amber)" : "text-red-600"}`}
                >
                  {marginOfSafety >= 0 ? "+" : ""}
                  {formatUzs(marginOfSafety)} dona
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-(--color-sand) p-3">
              <p className="text-xs font-semibold text-(--color-slate)/60">
                Kutilayotgan sof foyda
              </p>
              <p className="font-numeric text-xl font-bold text-(--color-slate)">
                {expectedProfit >= 0 ? "+" : ""}
                {formatUzs(expectedProfit)} so‘m
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
