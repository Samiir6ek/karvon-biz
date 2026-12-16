"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";

type ProductType = "elastic" | "inelastic";

const PRODUCTS: Record<
  ProductType,
  { label: string; sensitivity: number }
> = {
  elastic: { label: "Oddiy Kofe / Fast-Food (Elastic)", sensitivity: 1.75 },
  inelastic: { label: "Kundalik Oziq-ovqat / Dori (Inelastic)", sensitivity: 0.25 },
};

const BASE_CUSTOMERS = 1000;
const BASE_PRICE = 25000;

export function PedSimulator() {
  const [product, setProduct] = useState<ProductType>("elastic");
  const [priceChange, setPriceChange] = useState(20);

  const sensitivity = PRODUCTS[product].sensitivity;
  const newPrice = BASE_PRICE * (1 + priceChange / 100);
  const demandChangePct = -priceChange * sensitivity;
  const newCustomers = Math.max(0, Math.round(BASE_CUSTOMERS * (1 + demandChangePct / 100)));
  const baseRevenue = BASE_CUSTOMERS * BASE_PRICE;
  const newRevenue = newCustomers * newPrice;
  const revenueDelta = newRevenue - baseRevenue;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Narxni o‘zgartirsangiz, tushumingiz ko‘payadimi yoki kamayadimi?
      </p>

      <div className="flex gap-2">
        {(Object.keys(PRODUCTS) as ProductType[]).map((key) => (
          <button
            key={key}
            onClick={() => setProduct(key)}
            className={`flex-1 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
              product === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {PRODUCTS[key].label}
          </button>
        ))}
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label className="text-sm font-medium text-(--color-slate)/80">
            Narx o‘zgarishi
          </label>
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
          <p className="text-xs font-semibold text-(--color-slate)/50">Yangi narx</p>
          <p className="font-numeric text-sm font-bold text-(--color-slate)">
            {formatUzs(newPrice)} so‘m
          </p>
        </div>
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">Mijozlar soni</p>
          <p className="font-numeric text-sm font-bold text-(--color-slate)">
            {formatUzs(newCustomers)} kishi
          </p>
        </div>
      </div>

      <div
        className={`rounded-xl p-4 ${revenueDelta >= 0 ? "bg-(--color-teal)/10" : "bg-red-50"}`}
      >
        <p
          className={`text-xs font-semibold ${revenueDelta >= 0 ? "text-(--color-teal)" : "text-red-600"}`}
        >
          Yangi tushum
        </p>
        <p
          className={`font-numeric text-xl font-bold ${revenueDelta >= 0 ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {formatUzs(newRevenue)} so‘m
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/60">
          {revenueDelta >= 0 ? "+" : ""}
          {formatUzs(revenueDelta)} so‘m (boshlang‘ich {formatUzs(baseRevenue)} so‘mga nisbatan)
        </p>
      </div>
    </div>
  );
}
