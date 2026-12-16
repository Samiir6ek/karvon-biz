"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { BarChart } from "@/components/charts/BarChart";
import { formatUzs } from "@/lib/format";

export function OpportunityCostLessonCalculator() {
  const [investment, setInvestment] = useState(200000000);
  const [ventureProfit, setVentureProfit] = useState(25000000);
  const [benchmarkRate, setBenchmarkRate] = useState(15);

  const benchmarkProfit = Math.round((investment * benchmarkRate) / 100);
  const gap = benchmarkProfit - ventureProfit;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label="Investitsiya summasi"
          value={investment}
          min={50000000}
          max={1000000000}
          step={10000000}
          onChange={setInvestment}
        />
        <MoneySlider
          label="Yangi biznesdan kutilayotgan yillik sof foyda"
          value={ventureProfit}
          min={10000000}
          max={500000000}
          step={5000000}
          onChange={setVentureProfit}
        />
        <MoneySlider
          label="Muqobil sarmoya daromadliligi (ijara / savdo)"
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
            <p className="text-xs font-semibold text-(--color-amber)">
              Muqobil sarmoyadan daromad
            </p>
            <p className="font-numeric text-lg font-bold text-(--color-amber)">
              {formatUzs(benchmarkProfit)}
            </p>
          </div>
          <div className="rounded-xl bg-(--color-teal)/10 p-3">
            <p className="text-xs font-semibold text-(--color-teal)">
              Yangi biznesdan daromad
            </p>
            <p className="font-numeric text-lg font-bold text-(--color-teal)">
              {formatUzs(ventureProfit)}
            </p>
          </div>
        </div>

        <BarChart
          data={[
            { label: "Muqobil sarmoya", value: benchmarkProfit, color: "#D97706" },
            { label: "Yangi biznes", value: ventureProfit, color: "#0E7490" },
          ]}
        />

        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {gap > 0
            ? `Diqqat! Yangi biznes g‘oyangiz muqobil sarmoyadan ${formatUzs(gap)} so‘m kam daromad keltirmoqda. Yo foyda marjasini oshiring, yo sarmoyani kuchliroq variantga yo‘naltiring!`
            : `Yangi biznes muqobil sarmoyadan ${formatUzs(Math.abs(gap))} so‘m ko‘proq daromad keltiradi — sarmoya oqlanadi!`}
        </p>
      </div>
    </div>
  );
}
