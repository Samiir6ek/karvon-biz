"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";

export function DefectCostCalculator() {
  const [monthlyOutput, setMonthlyOutput] = useState(5000);
  const [unitCost, setUnitCost] = useState(40000);
  const [defectRate, setDefectRate] = useState(8);

  const monthlyDefects = Math.round(monthlyOutput * (defectRate / 100));
  const annualLoss = monthlyDefects * unitCost * 12;
  const improvedRate = 1;
  const improvedMonthlyDefects = Math.round(monthlyOutput * (improvedRate / 100));
  const improvedAnnualLoss = improvedMonthlyDefects * unitCost * 12;
  const savings = annualLoss - improvedAnnualLoss;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Sifatsiz mahsulot kompaniyaga qanchaga tushadi?
      </p>

      <div className="flex flex-col gap-6">
        <MoneySlider
          label="Oylik ishlab chiqarish hajmi"
          value={monthlyOutput}
          min={500}
          max={20000}
          step={500}
          onChange={setMonthlyOutput}
          suffix="dona"
        />
        <MoneySlider
          label="Bitta mahsulot tannarxi"
          value={unitCost}
          min={10000}
          max={200000}
          step={5000}
          onChange={setUnitCost}
        />
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label className="text-sm font-medium text-(--color-slate)/80">
              Yaroqsiz mahsulot ulushi (Defect Rate)
            </label>
            <span className="font-numeric text-sm font-bold text-(--color-teal)">
              {defectRate}%
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={defectRate}
            onChange={(e) => setDefectRate(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">
            Oyiga tashlanayotgan brak
          </p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">
            {formatUzs(monthlyDefects)} dona
          </p>
        </div>
        <div className="rounded-xl bg-red-50 p-3">
          <p className="text-xs font-semibold text-red-600">Yillik sof yo‘qotish</p>
          <p className="font-numeric text-lg font-bold text-red-600">
            {formatUzs(annualLoss)} so‘m
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-teal)/10 p-3 text-xs text-(--color-teal)">
        Agar jarayon standartlari (QA) orqali brakni {defectRate}% dan {improvedRate}% ga
        tushirsangiz, yiliga {formatUzs(savings)} so‘m sof foyda saqlab qolasiz!
      </p>
    </div>
  );
}
