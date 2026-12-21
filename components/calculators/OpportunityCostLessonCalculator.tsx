"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { BarChart } from "@/components/charts/BarChart";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    investment: "Investitsiya summasi",
    ventureProfit: "Yangi biznesdan kutilayotgan yillik sof foyda",
    benchmarkRate: "Muqobil sarmoya daromadliligi (ijara / savdo)",
    benchmarkProfit: "Muqobil sarmoyadan daromad",
    newBusinessProfit: "Yangi biznesdan daromad",
    benchmarkBar: "Muqobil sarmoya",
    newBusinessBar: "Yangi biznes",
    worse: (gap: string) =>
      `Diqqat! Yangi biznes g‘oyangiz muqobil sarmoyadan ${gap} so‘m kam daromad keltirmoqda. Yo foyda marjasini oshiring, yo sarmoyani kuchliroq variantga yo‘naltiring!`,
    better: (gap: string) =>
      `Yangi biznes muqobil sarmoyadan ${gap} so‘m ko‘proq daromad keltiradi — sarmoya oqlanadi!`,
  },
  ru: {
    investment: "Сумма инвестиций",
    ventureProfit: "Ожидаемая годовая чистая прибыль нового бизнеса",
    benchmarkRate: "Доходность альтернативной инвестиции (аренда / торговля)",
    benchmarkProfit: "Доход от альтернативной инвестиции",
    newBusinessProfit: "Доход от нового бизнеса",
    benchmarkBar: "Альтернативная инвестиция",
    newBusinessBar: "Новый бизнес",
    worse: (gap: string) =>
      `Внимание! Ваша идея нового бизнеса приносит на ${gap} сум меньше, чем альтернативная инвестиция. Либо повысьте маржу, либо направьте капитал в более выгодный вариант!`,
    better: (gap: string) =>
      `Новый бизнес приносит на ${gap} сум больше, чем альтернативная инвестиция — вложение оправдано!`,
  },
  en: {
    investment: "Investment amount",
    ventureProfit: "Expected annual net profit from the new venture",
    benchmarkRate: "Alternative investment return (rent / trading)",
    benchmarkProfit: "Return from the alternative investment",
    newBusinessProfit: "Return from the new venture",
    benchmarkBar: "Alternative investment",
    newBusinessBar: "New venture",
    worse: (gap: string) =>
      `Warning! Your new business idea earns ${gap} UZS less than the alternative investment. Either raise your margin or redirect the capital to a stronger option!`,
    better: (gap: string) =>
      `The new business earns ${gap} UZS more than the alternative investment — the investment pays off!`,
  },
};

export function OpportunityCostLessonCalculator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [investment, setInvestment] = useState(200000000);
  const [ventureProfit, setVentureProfit] = useState(25000000);
  const [benchmarkRate, setBenchmarkRate] = useState(15);

  const benchmarkProfit = Math.round((investment * benchmarkRate) / 100);
  const gap = benchmarkProfit - ventureProfit;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label={c.investment}
          value={investment}
          min={50000000}
          max={1000000000}
          step={10000000}
          onChange={setInvestment}
        />
        <MoneySlider
          label={c.ventureProfit}
          value={ventureProfit}
          min={10000000}
          max={500000000}
          step={5000000}
          onChange={setVentureProfit}
        />
        <MoneySlider
          label={c.benchmarkRate}
          value={benchmarkRate}
          min={8}
          max={25}
          step={1}
          onChange={setBenchmarkRate}
          suffix="%"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-(--color-amber)/10 p-3">
            <p className="text-xs font-semibold text-(--color-amber)">{c.benchmarkProfit}</p>
            <p className="font-numeric text-lg font-bold text-(--color-amber)">
              {formatUzs(benchmarkProfit)}
            </p>
          </div>
          <div className="rounded-xl bg-(--color-teal)/10 p-3">
            <p className="text-xs font-semibold text-(--color-teal)">{c.newBusinessProfit}</p>
            <p className="font-numeric text-lg font-bold text-(--color-teal)">
              {formatUzs(ventureProfit)}
            </p>
          </div>
        </div>

        <BarChart
          data={[
            { label: c.benchmarkBar, value: benchmarkProfit, color: "#D97706" },
            { label: c.newBusinessBar, value: ventureProfit, color: "#0E7490" },
          ]}
        />

        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {gap > 0 ? c.worse(formatUzs(gap)) : c.better(formatUzs(Math.abs(gap)))}
        </p>
      </div>
    </div>
  );
}
