"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { BarChart } from "@/components/charts/BarChart";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

export function AddedValueCalculator({
  defaults,
  ranges,
}: {
  defaults?: { inputCost: number; packaging: number; sellingPrice: number };
  ranges?: {
    inputCost: { min: number; max: number; step: number };
    packaging: { min: number; max: number; step: number };
    sellingPrice: { min: number; max: number; step: number };
  };
}) {
  const { t } = useLanguage();
  const c = t.calculators.addedValue;
  const d = defaults ?? { inputCost: 8000, packaging: 2000, sellingPrice: 30000 };
  const r = ranges ?? {
    inputCost: { min: 5000, max: 20000, step: 500 },
    packaging: { min: 0, max: 10000, step: 500 },
    sellingPrice: { min: 10000, max: 60000, step: 500 },
  };

  const [inputCost, setInputCost] = useState(d.inputCost);
  const [packaging, setPackaging] = useState(d.packaging);
  const [sellingPrice, setSellingPrice] = useState(d.sellingPrice);

  const addedValue = sellingPrice - inputCost;
  const grossProfit = sellingPrice - inputCost - packaging;

  let feedback: string;
  if (grossProfit < 0) {
    feedback = c.feedbackLoss;
  } else if (grossProfit / sellingPrice < 0.3) {
    feedback = c.feedbackLowMargin;
  } else if (grossProfit / sellingPrice < 0.6) {
    feedback = c.feedbackGoodBalance;
  } else {
    feedback = c.feedbackExcellent;
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label={c.inputCost}
          value={inputCost}
          min={r.inputCost.min}
          max={r.inputCost.max}
          step={r.inputCost.step}
          onChange={setInputCost}
        />
        <MoneySlider
          label={c.packaging}
          value={packaging}
          min={r.packaging.min}
          max={r.packaging.max}
          step={r.packaging.step}
          onChange={setPackaging}
        />
        <MoneySlider
          label={c.sellingPrice}
          value={sellingPrice}
          min={r.sellingPrice.min}
          max={r.sellingPrice.max}
          step={r.sellingPrice.step}
          onChange={setSellingPrice}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-(--color-teal)/10 p-3">
            <p className="text-xs font-semibold text-(--color-teal)">{c.addedValue}</p>
            <p className="font-numeric text-lg font-bold text-(--color-teal)">
              {formatUzs(addedValue)}
            </p>
          </div>
          <div className="rounded-xl bg-(--color-amber)/10 p-3">
            <p className="text-xs font-semibold text-(--color-amber)">{c.grossProfit}</p>
            <p className="font-numeric text-lg font-bold text-(--color-amber)">
              {formatUzs(grossProfit)}
            </p>
          </div>
        </div>

        <BarChart
          data={[
            { label: c.revenue, value: sellingPrice, color: "#0E7490" },
            { label: c.cost, value: inputCost + packaging, color: "#D97706" },
            { label: c.netProfit, value: grossProfit, color: "#1E293B" },
          ]}
        />

        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {feedback}
        </p>
      </div>
    </div>
  );
}
