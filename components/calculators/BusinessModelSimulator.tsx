"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { BarChart } from "@/components/charts/BarChart";
import { formatUzs } from "@/lib/format";
import { useLanguage, type Language } from "@/lib/i18n";

type ModelKey = "retail" | "subscription" | "marketplace";

const MODEL_NUMBERS: Record<
  ModelKey,
  {
    unitMin: number;
    unitMax: number;
    unitStep: number;
    unitDefault: number;
    costRatio: number;
  }
> = {
  retail: { unitMin: 10000, unitMax: 300000, unitStep: 5000, unitDefault: 100000, costRatio: 0.75 },
  subscription: { unitMin: 10000, unitMax: 200000, unitStep: 5000, unitDefault: 50000, costRatio: 0.15 },
  marketplace: { unitMin: 20000, unitMax: 300000, unitStep: 10000, unitDefault: 100000, costRatio: 0.9 },
};

const MODEL_TEXT: Record<
  Language,
  Record<ModelKey, { label: string; unitLabel: string; unitSuffix: string; describe: (customers: string, unit: string) => string }>
> = {
  uz: {
    retail: {
      label: "Do‘kon (Retail)",
      unitLabel: "O‘rtacha chek",
      unitSuffix: "so‘m",
      describe: (customers, unit) =>
        `${customers} mijoz × ${unit} so‘m — tovar sotib olishga daromadning 75% ketadi.`,
    },
    subscription: {
      label: "Obuna (Subscription)",
      unitLabel: "Oylik obuna narxi",
      unitSuffix: "so‘m/oy",
      describe: (customers, unit) =>
        `${customers} obunachi × ${unit} so‘m/oy — har bir yangi obunachi uchun xarajat deyarli 0.`,
    },
    marketplace: {
      label: "Platforma (Marketplace)",
      unitLabel: "Buyurtma qiymati",
      unitSuffix: "so‘m",
      describe: (customers, unit) =>
        `${customers} buyurtma × ${unit} so‘m × 10% komissiya — sof komissiya tushumi.`,
    },
  },
  ru: {
    retail: {
      label: "Магазин (Retail)",
      unitLabel: "Средний чек",
      unitSuffix: "сум",
      describe: (customers, unit) =>
        `${customers} клиентов × ${unit} сум — 75% выручки уходит на закупку товара.`,
    },
    subscription: {
      label: "Подписка (Subscription)",
      unitLabel: "Цена месячной подписки",
      unitSuffix: "сум/мес",
      describe: (customers, unit) =>
        `${customers} подписчиков × ${unit} сум/мес — расходы на каждого нового подписчика почти нулевые.`,
    },
    marketplace: {
      label: "Платформа (Marketplace)",
      unitLabel: "Стоимость заказа",
      unitSuffix: "сум",
      describe: (customers, unit) =>
        `${customers} заказов × ${unit} сум × 10% комиссии — чистый доход от комиссии.`,
    },
  },
  en: {
    retail: {
      label: "Retail shop",
      unitLabel: "Average receipt",
      unitSuffix: "UZS",
      describe: (customers, unit) =>
        `${customers} customers × ${unit} UZS — 75% of revenue goes toward buying stock.`,
    },
    subscription: {
      label: "Subscription",
      unitLabel: "Monthly subscription price",
      unitSuffix: "UZS/mo",
      describe: (customers, unit) =>
        `${customers} subscribers × ${unit} UZS/mo — the cost of each new subscriber is nearly 0.`,
    },
    marketplace: {
      label: "Marketplace platform",
      unitLabel: "Order value",
      unitSuffix: "UZS",
      describe: (customers, unit) =>
        `${customers} orders × ${unit} UZS × 10% commission — net commission revenue.`,
    },
  },
};

const UI_TEXT = {
  uz: { customers: "Mijozlar soni", peopleSuffix: "kishi", revenue: "Tushum", profit: "Foyda" },
  ru: { customers: "Число клиентов", peopleSuffix: "чел.", revenue: "Выручка", profit: "Прибыль" },
  en: { customers: "Number of customers", peopleSuffix: "people", revenue: "Revenue", profit: "Profit" },
};

export function BusinessModelSimulator() {
  const { language } = useLanguage();
  const models = MODEL_TEXT[language];
  const ui = UI_TEXT[language];
  const [model, setModel] = useState<ModelKey>("retail");
  const [customers, setCustomers] = useState(1000);
  const [unit, setUnit] = useState(MODEL_NUMBERS.retail.unitDefault);

  const numbers = MODEL_NUMBERS[model];
  const revenue = model === "marketplace" ? customers * unit * 0.1 : customers * unit;
  const profit = model === "marketplace" ? revenue : revenue * (1 - numbers.costRatio);

  function selectModel(key: ModelKey) {
    setModel(key);
    setUnit(MODEL_NUMBERS[key].unitDefault);
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MODEL_NUMBERS) as ModelKey[]).map((key) => (
            <button
              key={key}
              onClick={() => selectModel(key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                model === key
                  ? "bg-(--color-teal) text-white"
                  : "bg-(--color-slate)/8 text-(--color-slate)/70 hover:bg-(--color-slate)/15"
              }`}
            >
              {models[key].label}
            </button>
          ))}
        </div>

        <MoneySlider
          label={ui.customers}
          value={customers}
          min={100}
          max={10000}
          step={100}
          onChange={setCustomers}
          suffix={ui.peopleSuffix}
        />
        <MoneySlider
          label={models[model].unitLabel}
          value={unit}
          min={numbers.unitMin}
          max={numbers.unitMax}
          step={numbers.unitStep}
          onChange={setUnit}
          suffix={models[model].unitSuffix}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-(--color-teal)/10 p-3">
            <p className="text-xs font-semibold text-(--color-teal)">{ui.revenue}</p>
            <p className="font-numeric text-lg font-bold text-(--color-teal)">
              {formatUzs(revenue)}
            </p>
          </div>
          <div className="rounded-xl bg-(--color-amber)/10 p-3">
            <p className="text-xs font-semibold text-(--color-amber)">{ui.profit}</p>
            <p className="font-numeric text-lg font-bold text-(--color-amber)">
              {formatUzs(profit)}
            </p>
          </div>
        </div>

        <BarChart
          data={[
            { label: ui.revenue, value: revenue, color: "#0E7490" },
            { label: ui.profit, value: profit, color: "#D97706" },
          ]}
        />

        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {models[model].describe(formatUzs(customers), formatUzs(unit))}
        </p>
      </div>
    </div>
  );
}
