"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { BarChart } from "@/components/charts/BarChart";
import { formatUzs } from "@/lib/format";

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
    feedback = "Diqqat: xarajatlar sotish narxidan oshib ketdi — zarar ko‘rmoqdasiz.";
  } else if (grossProfit / sellingPrice < 0.3) {
    feedback = "Marjangiz past — brending yoki tezlik orqali qo‘shilgan qiymatni oshirishga harakat qiling.";
  } else if (grossProfit / sellingPrice < 0.6) {
    feedback = "Yaxshi balans — qo‘shilgan qiymatingiz sog‘lom darajada.";
  } else {
    feedback = "Ajoyib! Siz xomashyoni juda yuqori qiymatga aylantirdingiz — Apple darajasidagi marja.";
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label="Xomashyo narxi (Input Cost)"
          value={inputCost}
          min={r.inputCost.min}
          max={r.inputCost.max}
          step={r.inputCost.step}
          onChange={setInputCost}
        />
        <MoneySlider
          label="Qadoqlash (Packaging)"
          value={packaging}
          min={r.packaging.min}
          max={r.packaging.max}
          step={r.packaging.step}
          onChange={setPackaging}
        />
        <MoneySlider
          label="Sotish narxi (Selling Price)"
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
            <p className="text-xs font-semibold text-(--color-teal)">Added Value</p>
            <p className="font-numeric text-lg font-bold text-(--color-teal)">
              {formatUzs(addedValue)}
            </p>
          </div>
          <div className="rounded-xl bg-(--color-amber)/10 p-3">
            <p className="text-xs font-semibold text-(--color-amber)">Gross Profit</p>
            <p className="font-numeric text-lg font-bold text-(--color-amber)">
              {formatUzs(grossProfit)}
            </p>
          </div>
        </div>

        <BarChart
          data={[
            { label: "Daromad", value: sellingPrice, color: "#0E7490" },
            { label: "Xarajat", value: inputCost + packaging, color: "#D97706" },
            { label: "Sof foyda", value: grossProfit, color: "#1E293B" },
          ]}
        />

        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {feedback}
        </p>
      </div>
    </div>
  );
}
