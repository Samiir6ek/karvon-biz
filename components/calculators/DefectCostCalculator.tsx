"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    prompt: "Sifatsiz mahsulot kompaniyaga qanchaga tushadi?",
    monthlyOutput: "Oylik ishlab chiqarish hajmi",
    units: "dona",
    unitCost: "Bitta mahsulot tannarxi",
    defectRateLabel: "Yaroqsiz mahsulot ulushi (Defect Rate)",
    monthlyDefects: "Oyiga tashlanayotgan brak",
    annualLoss: "Yillik sof yo‘qotish",
    note: (from: number, to: number, savings: string) =>
      `Agar jarayon standartlari (QA) orqali brakni ${from}% dan ${to}% ga tushirsangiz, yiliga ${savings} so‘m sof foyda saqlab qolasiz!`,
    currency: "so‘m",
  },
  ru: {
    prompt: "Во что обходится компании некачественная продукция?",
    monthlyOutput: "Месячный объём производства",
    units: "шт.",
    unitCost: "Себестоимость одной единицы",
    defectRateLabel: "Доля бракованной продукции (Defect Rate)",
    monthlyDefects: "Брак, отправляемый в отходы за месяц",
    annualLoss: "Годовые чистые потери",
    note: (from: number, to: number, savings: string) =>
      `Если снизить брак с ${from}% до ${to}% через стандарты контроля качества (QA), вы сохраните ${savings} сум чистой прибыли в год!`,
    currency: "сум",
  },
  en: {
    prompt: "How much does poor quality cost a company?",
    monthlyOutput: "Monthly production volume",
    units: "units",
    unitCost: "Cost per unit",
    defectRateLabel: "Defect rate",
    monthlyDefects: "Units scrapped per month",
    annualLoss: "Annual net loss",
    note: (from: number, to: number, savings: string) =>
      `If quality standards (QA) cut the defect rate from ${from}% to ${to}%, you'll keep ${savings} UZS more net profit per year!`,
    currency: "UZS",
  },
};

export function DefectCostCalculator() {
  const { language } = useLanguage();
  const c = TEXT[language];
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
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex flex-col gap-6">
        <MoneySlider
          label={c.monthlyOutput}
          value={monthlyOutput}
          min={500}
          max={20000}
          step={500}
          onChange={setMonthlyOutput}
          suffix={c.units}
        />
        <MoneySlider
          label={c.unitCost}
          value={unitCost}
          min={10000}
          max={200000}
          step={5000}
          onChange={setUnitCost}
        />
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label className="text-sm font-medium text-(--color-slate)/80">
              {c.defectRateLabel}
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
          <p className="text-xs font-semibold text-(--color-slate)/50">{c.monthlyDefects}</p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">
            {formatUzs(monthlyDefects)} {c.units}
          </p>
        </div>
        <div className="rounded-xl bg-red-50 p-3">
          <p className="text-xs font-semibold text-red-600">{c.annualLoss}</p>
          <p className="font-numeric text-lg font-bold text-red-600">
            {formatUzs(annualLoss)} {c.currency}
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-teal)/10 p-3 text-xs text-(--color-teal)">
        {c.note(defectRate, improvedRate, formatUzs(savings))}
      </p>
    </div>
  );
}
