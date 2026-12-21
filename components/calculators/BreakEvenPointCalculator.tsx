"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { AlertTriangle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    fixedCosts: "Oylik doimiy xarajatlar (ijara + oylik)",
    sellingPrice: "Bitta mahsulot sotuv narxi",
    variableCost: "Bitta mahsulot tannarxi (o‘zgaruvchan)",
    expectedSales: "Kutilayotgan oylik sotuv soni",
    units: "dona",
    error:
      "Xato! Sotuv narxi tannarxdan past yoki teng — har bir sotuvdan zarar ko‘ryapsiz, zararsizlik nuqtasiga hech qachon chiqa olmaysiz!",
    breakEvenPoint: "Zararsizlik nuqtasi",
    perDay: (n: string) => `Kuniga ${n} dona`,
    marginOfSafety: "Xavfsizlik zaxirasi",
    expectedProfit: "Kutilayotgan sof foyda",
    currency: "so‘m",
  },
  ru: {
    fixedCosts: "Ежемесячные постоянные затраты (аренда + оклад)",
    sellingPrice: "Цена продажи одной единицы",
    variableCost: "Себестоимость одной единицы (переменная)",
    expectedSales: "Ожидаемый объём продаж в месяц",
    units: "шт.",
    error:
      "Ошибка! Цена продажи ниже или равна себестоимости — вы теряете деньги на каждой продаже и никогда не достигнете точки безубыточности!",
    breakEvenPoint: "Точка безубыточности",
    perDay: (n: string) => `В день: ${n} шт.`,
    marginOfSafety: "Запас прочности",
    expectedProfit: "Ожидаемая чистая прибыль",
    currency: "сум",
  },
  en: {
    fixedCosts: "Monthly fixed costs (rent + salary)",
    sellingPrice: "Selling price per unit",
    variableCost: "Variable cost per unit",
    expectedSales: "Expected monthly sales",
    units: "units",
    error:
      "Error! The selling price is below or equal to the variable cost — you lose money on every sale and can never reach break-even!",
    breakEvenPoint: "Break-even point",
    perDay: (n: string) => `${n} units per day`,
    marginOfSafety: "Margin of safety",
    expectedProfit: "Expected net profit",
    currency: "UZS",
  },
};

export function BreakEvenPointCalculator() {
  const { language } = useLanguage();
  const c = TEXT[language];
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
          label={c.fixedCosts}
          value={fixedCosts}
          min={2000000}
          max={50000000}
          step={500000}
          onChange={setFixedCosts}
        />
        <MoneySlider
          label={c.sellingPrice}
          value={sellingPrice}
          min={10000}
          max={500000}
          step={5000}
          onChange={setSellingPrice}
        />
        <MoneySlider
          label={c.variableCost}
          value={variableCost}
          min={5000}
          max={400000}
          step={5000}
          onChange={setVariableCost}
        />
        <MoneySlider
          label={c.expectedSales}
          value={expectedSales}
          min={10}
          max={1000}
          step={10}
          onChange={setExpectedSales}
          suffix={c.units}
        />
      </div>

      <div className="flex flex-col gap-4">
        {contribution <= 0 ? (
          <p className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            {c.error}
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-(--color-teal)/10 p-3">
                <p className="text-xs font-semibold text-(--color-teal)">
                  {c.breakEvenPoint}
                </p>
                <p className="font-numeric text-lg font-bold text-(--color-teal)">
                  {formatUzs(breakEven)} {c.units}
                </p>
                <p className="text-[11px] text-(--color-slate)/50">
                  {c.perDay(formatUzs(breakEvenDaily))}
                </p>
              </div>
              <div
                className={`rounded-xl p-3 ${marginOfSafety >= 0 ? "bg-(--color-amber)/10" : "bg-red-50"}`}
              >
                <p
                  className={`text-xs font-semibold ${marginOfSafety >= 0 ? "text-(--color-amber)" : "text-red-600"}`}
                >
                  {c.marginOfSafety}
                </p>
                <p
                  className={`font-numeric text-lg font-bold ${marginOfSafety >= 0 ? "text-(--color-amber)" : "text-red-600"}`}
                >
                  {marginOfSafety >= 0 ? "+" : ""}
                  {formatUzs(marginOfSafety)} {c.units}
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-(--color-sand) p-3">
              <p className="text-xs font-semibold text-(--color-slate)/60">
                {c.expectedProfit}
              </p>
              <p className="font-numeric text-xl font-bold text-(--color-slate)">
                {expectedProfit >= 0 ? "+" : ""}
                {formatUzs(expectedProfit)} {c.currency}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
