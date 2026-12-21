"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { BarChart } from "@/components/charts/BarChart";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

export function OpportunityCostCalculator() {
  const { t } = useLanguage();
  const c = t.calculators.opportunityCost;
  const [investment, setInvestment] = useState(50000000);
  const [ventureReturn, setVentureReturn] = useState(18);
  const [benchmarkRate, setBenchmarkRate] = useState(15);

  const ventureProfit = Math.round((investment * ventureReturn) / 100);
  const benchmarkProfit = Math.round((investment * benchmarkRate) / 100);
  const opportunityCost = benchmarkProfit - ventureProfit;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label={c.investment}
          value={investment}
          min={5000000}
          max={500000000}
          step={5000000}
          onChange={setInvestment}
        />
        <MoneySlider
          label={c.ventureReturn}
          value={ventureReturn}
          min={0}
          max={60}
          step={1}
          onChange={setVentureReturn}
          suffix="%"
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
          <div className="rounded-xl bg-(--color-teal)/10 p-3">
            <p className="text-xs font-semibold text-(--color-teal)">{c.ventureProfit}</p>
            <p className="font-numeric text-lg font-bold text-(--color-teal)">
              {formatUzs(ventureProfit)}
            </p>
          </div>
          <div className="rounded-xl bg-(--color-amber)/10 p-3">
            <p className="text-xs font-semibold text-(--color-amber)">{c.benchmarkProfit}</p>
            <p className="font-numeric text-lg font-bold text-(--color-amber)">
              {formatUzs(benchmarkProfit)}
            </p>
          </div>
        </div>

        <BarChart
          data={[
            { label: c.newVenture, value: ventureProfit, color: "#0E7490" },
            { label: c.benchmark, value: benchmarkProfit, color: "#D97706" },
          ]}
        />

        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {opportunityCost > 0
            ? c.feedbackBenchmarkBetter(formatUzs(opportunityCost))
            : c.feedbackVentureBetter(formatUzs(Math.abs(opportunityCost)))}
        </p>
      </div>
    </div>
  );
}
