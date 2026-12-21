"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";
import { useLanguage, type Language } from "@/lib/i18n";

type ProductType = "elastic" | "inelastic";

const SENSITIVITY: Record<ProductType, number> = { elastic: 1.75, inelastic: 0.25 };

const PRODUCT_LABELS: Record<Language, Record<ProductType, string>> = {
  uz: { elastic: "Oddiy Kofe / Fast-Food (Elastic)", inelastic: "Kundalik Oziq-ovqat / Dori (Inelastic)" },
  ru: { elastic: "Обычный кофе / Фастфуд (Elastic)", inelastic: "Товары первой необходимости / Лекарства (Inelastic)" },
  en: { elastic: "Regular Coffee / Fast Food (Elastic)", inelastic: "Daily Essentials / Medicine (Inelastic)" },
};

const TEXT = {
  uz: {
    prompt: "Narxni o‘zgartirsangiz, tushumingiz ko‘payadimi yoki kamayadimi?",
    priceChange: "Narx o‘zgarishi",
    newPrice: "Yangi narx",
    customers: "Mijozlar soni",
    peopleSuffix: "kishi",
    newRevenue: "Yangi tushum",
    vsBase: (base: string) => `(boshlang‘ich ${base} so‘mga nisbatan)`,
    currency: "so‘m",
  },
  ru: {
    prompt: "Если изменить цену, выручка вырастет или упадёт?",
    priceChange: "Изменение цены",
    newPrice: "Новая цена",
    customers: "Число клиентов",
    peopleSuffix: "чел.",
    newRevenue: "Новая выручка",
    vsBase: (base: string) => `(по сравнению с начальными ${base} сум)`,
    currency: "сум",
  },
  en: {
    prompt: "If you change the price, does your revenue go up or down?",
    priceChange: "Price change",
    newPrice: "New price",
    customers: "Number of customers",
    peopleSuffix: "people",
    newRevenue: "New revenue",
    vsBase: (base: string) => `(vs. the original ${base} UZS)`,
    currency: "UZS",
  },
};

const BASE_CUSTOMERS = 1000;
const BASE_PRICE = 25000;

export function PedSimulator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const labels = PRODUCT_LABELS[language];
  const [product, setProduct] = useState<ProductType>("elastic");
  const [priceChange, setPriceChange] = useState(20);

  const sensitivity = SENSITIVITY[product];
  const newPrice = BASE_PRICE * (1 + priceChange / 100);
  const demandChangePct = -priceChange * sensitivity;
  const newCustomers = Math.max(0, Math.round(BASE_CUSTOMERS * (1 + demandChangePct / 100)));
  const baseRevenue = BASE_CUSTOMERS * BASE_PRICE;
  const newRevenue = newCustomers * newPrice;
  const revenueDelta = newRevenue - baseRevenue;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex gap-2">
        {(Object.keys(SENSITIVITY) as ProductType[]).map((key) => (
          <button
            key={key}
            onClick={() => setProduct(key)}
            className={`flex-1 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
              product === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {labels[key]}
          </button>
        ))}
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label className="text-sm font-medium text-(--color-slate)/80">{c.priceChange}</label>
          <span className="font-numeric text-sm font-bold text-(--color-teal)">
            {priceChange > 0 ? "+" : ""}
            {priceChange}%
          </span>
        </div>
        <input
          type="range"
          min={-20}
          max={30}
          step={1}
          value={priceChange}
          onChange={(e) => setPriceChange(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{c.newPrice}</p>
          <p className="font-numeric text-sm font-bold text-(--color-slate)">
            {formatUzs(newPrice)} {c.currency}
          </p>
        </div>
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{c.customers}</p>
          <p className="font-numeric text-sm font-bold text-(--color-slate)">
            {formatUzs(newCustomers)} {c.peopleSuffix}
          </p>
        </div>
      </div>

      <div
        className={`rounded-xl p-4 ${revenueDelta >= 0 ? "bg-(--color-teal)/10" : "bg-red-50"}`}
      >
        <p
          className={`text-xs font-semibold ${revenueDelta >= 0 ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {c.newRevenue}
        </p>
        <p
          className={`font-numeric text-xl font-bold ${revenueDelta >= 0 ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {formatUzs(newRevenue)} {c.currency}
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/60">
          {revenueDelta >= 0 ? "+" : ""}
          {formatUzs(revenueDelta)} {c.currency} {c.vsBase(formatUzs(baseRevenue))}
        </p>
      </div>
    </div>
  );
}
