"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { BarChart } from "@/components/charts/BarChart";
import { formatUzs } from "@/lib/format";

type ModelKey = "retail" | "subscription" | "marketplace";

const MODELS: Record<
  ModelKey,
  {
    label: string;
    unitLabel: string;
    unitMin: number;
    unitMax: number;
    unitStep: number;
    unitDefault: number;
    unitSuffix: string;
    costRatio: number;
    describe: (customers: number, unit: number, revenue: number) => string;
  }
> = {
  retail: {
    label: "Do‘kon (Retail)",
    unitLabel: "O‘rtacha chek",
    unitMin: 10000,
    unitMax: 300000,
    unitStep: 5000,
    unitDefault: 100000,
    unitSuffix: "so‘m",
    costRatio: 0.75,
    describe: (customers, unit) =>
      `${formatUzs(customers)} mijoz × ${formatUzs(unit)} so‘m — tovar sotib olishga daromadning 75% ketadi.`,
  },
  subscription: {
    label: "Obuna (Subscription)",
    unitLabel: "Oylik obuna narxi",
    unitMin: 10000,
    unitMax: 200000,
    unitStep: 5000,
    unitDefault: 50000,
    unitSuffix: "so‘m/oy",
    costRatio: 0.15,
    describe: (customers, unit) =>
      `${formatUzs(customers)} obunachi × ${formatUzs(unit)} so‘m/oy — har bir yangi obunachi uchun xarajat deyarli 0.`,
  },
  marketplace: {
    label: "Platforma (Marketplace)",
    unitLabel: "Buyurtma qiymati",
    unitMin: 20000,
    unitMax: 300000,
    unitStep: 10000,
    unitDefault: 100000,
    unitSuffix: "so‘m",
    costRatio: 0.9,
    describe: (customers, unit) =>
      `${formatUzs(customers)} buyurtma × ${formatUzs(unit)} so‘m × 10% komissiya — sof komissiya tushumi.`,
  },
};

export function BusinessModelSimulator() {
  const [model, setModel] = useState<ModelKey>("retail");
  const [customers, setCustomers] = useState(1000);
  const [unit, setUnit] = useState(MODELS.retail.unitDefault);

  const config = MODELS[model];
  const revenue = model === "marketplace" ? customers * unit * 0.1 : customers * unit;
  const profit = model === "marketplace" ? revenue : revenue * (1 - config.costRatio);

  function selectModel(key: ModelKey) {
    setModel(key);
    setUnit(MODELS[key].unitDefault);
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MODELS) as ModelKey[]).map((key) => (
            <button
              key={key}
              onClick={() => selectModel(key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                model === key
                  ? "bg-(--color-teal) text-white"
                  : "bg-(--color-slate)/8 text-(--color-slate)/70 hover:bg-(--color-slate)/15"
              }`}
            >
              {MODELS[key].label}
            </button>
          ))}
        </div>

        <MoneySlider
          label="Mijozlar soni"
          value={customers}
          min={100}
          max={10000}
          step={100}
          onChange={setCustomers}
          suffix="kishi"
        />
        <MoneySlider
          label={config.unitLabel}
          value={unit}
          min={config.unitMin}
          max={config.unitMax}
          step={config.unitStep}
          onChange={setUnit}
          suffix={config.unitSuffix}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-(--color-teal)/10 p-3">
            <p className="text-xs font-semibold text-(--color-teal)">Tushum</p>
            <p className="font-numeric text-lg font-bold text-(--color-teal)">
              {formatUzs(revenue)}
            </p>
          </div>
          <div className="rounded-xl bg-(--color-amber)/10 p-3">
            <p className="text-xs font-semibold text-(--color-amber)">Foyda</p>
            <p className="font-numeric text-lg font-bold text-(--color-amber)">
              {formatUzs(profit)}
            </p>
          </div>
        </div>

        <BarChart
          data={[
            { label: "Tushum", value: revenue, color: "#0E7490" },
            { label: "Foyda", value: profit, color: "#D97706" },
          ]}
        />

        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {config.describe(customers, unit, revenue)}
        </p>
      </div>
    </div>
  );
}
