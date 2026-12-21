"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    prompt: "Ombordagi ortiqcha tovar qancha naqd pulingizni muzlatib qo‘ygan?",
    monthlySales: "O‘rtacha oylik sotuv (tannarx bo‘yicha)",
    stockDaysLabel: "Omborda necha kunlik zaxira ushlaysiz?",
    days: (n: number) => `${n} kun`,
    frozenCash: "Omborda muzlab yotgan pul",
    holdingCost: "Yillik saqlash xarajati (~15%)",
    freed: (from: number, cash: string) =>
      `Agar zaxirani ${from} kundan 15 kunga (JIT) tushirsangiz, kassangizda ${cash} so‘m erkin naqd pul bo‘shaydi!`,
    currency: "so‘m",
  },
  ru: {
    prompt: "Сколько ваших наличных денег заморожено в излишках товара на складе?",
    monthlySales: "Средние месячные продажи (по себестоимости)",
    stockDaysLabel: "На сколько дней вы держите запас на складе?",
    days: (n: number) => `${n} дней`,
    frozenCash: "Деньги, замороженные на складе",
    holdingCost: "Годовые расходы на хранение (~15%)",
    freed: (from: number, cash: string) =>
      `Если снизить запас с ${from} дней до 15 (JIT), в кассе освободится ${cash} сум свободных наличных!`,
    currency: "сум",
  },
  en: {
    prompt: "How much of your cash is frozen in excess warehouse stock?",
    monthlySales: "Average monthly sales (at cost)",
    stockDaysLabel: "How many days of stock do you hold?",
    days: (n: number) => `${n} days`,
    frozenCash: "Cash frozen in inventory",
    holdingCost: "Annual holding cost (~15%)",
    freed: (from: number, cash: string) =>
      `If you cut stock from ${from} days down to 15 (JIT), you'll free up ${cash} UZS of cash!`,
    currency: "UZS",
  },
};

export function InventoryCashCalculator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [monthlySales, setMonthlySales] = useState(100000000);
  const [stockDays, setStockDays] = useState(60);

  const frozenCash = (monthlySales / 30) * stockDays;
  const annualHoldingCost = frozenCash * 0.15;
  const jitFrozenCash = (monthlySales / 30) * 15;
  const freedCash = frozenCash - jitFrozenCash;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex flex-col gap-6">
        <MoneySlider
          label={c.monthlySales}
          value={monthlySales}
          min={20000000}
          max={500000000}
          step={10000000}
          onChange={setMonthlySales}
        />
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label className="text-sm font-medium text-(--color-slate)/80">
              {c.stockDaysLabel}
            </label>
            <span className="font-numeric text-sm font-bold text-(--color-teal)">
              {c.days(stockDays)}
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={90}
            step={5}
            value={stockDays}
            onChange={(e) => setStockDays(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-amber)/10 p-3">
          <p className="text-xs font-semibold text-(--color-amber)">{c.frozenCash}</p>
          <p className="font-numeric text-lg font-bold text-(--color-amber)">
            {formatUzs(frozenCash)} {c.currency}
          </p>
        </div>
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{c.holdingCost}</p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">
            {formatUzs(annualHoldingCost)} {c.currency}
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-teal)/10 p-3 text-xs text-(--color-teal)">
        {c.freed(stockDays, formatUzs(Math.max(freedCash, 0)))}
      </p>
    </div>
  );
}
