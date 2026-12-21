"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

type Choice = "good" | "bad";

function ToggleRow({
  label,
  goodLabel,
  badLabel,
  value,
  onChange,
}: {
  label: string;
  goodLabel: string;
  badLabel: string;
  value: Choice;
  onChange: (c: Choice) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-(--color-slate)/80">{label}</p>
      <div className="flex gap-2">
        <button
          onClick={() => onChange("good")}
          className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
            value === "good"
              ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
              : "border-(--color-hairline) bg-white text-(--color-slate)/70"
          }`}
        >
          {goodLabel}
        </button>
        <button
          onClick={() => onChange("bad")}
          className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
            value === "bad"
              ? "border-red-400 bg-red-50 text-red-600"
              : "border-(--color-hairline) bg-white text-(--color-slate)/70"
          }`}
        >
          {badLabel}
        </button>
      </div>
    </div>
  );
}

const TEXT = {
  uz: {
    prompt: "3 ta qarorni tanlang va “SilkRoad Wear” kompaniyasini bankrotlikdan qutqaring!",
    inventoryLabel: "Ombordagi 350 mln so‘mlik tovar",
    inventoryGood: "Chegirma bilan naqd pulga sotish",
    inventoryBad: "Kelasi qishgacha kutish",
    adSpendLabel: "Reklama byudjeti (20 mln/oy)",
    adSpendGood: "To‘xtatib, sifatni tuzatish",
    adSpendBad: "Reklamani 2x oshirish",
    marketLabel: "Bozor yo‘nalishi",
    marketGood: "Korporativ/Niche buyurtmalar",
    marketBad: "Arzon futbolka narxini tushirish",
    cashBalance: "Kassa qoldig‘i",
    netMargin: (n: number) => `Sof marja: ${n}%`,
    saved: "Tabriklaymiz, kompaniya qutqarildi!",
    broken: (rule: string) => `Buzilgan qoida: ${rule}`,
    ruleInventory: "2-Bekat: Kassa — ombordagi tovarni naqd pulga aylantirmadingiz.",
    ruleAdSpend: "3-Bekat: LTV > CAC — sifatsiz mahsulotga reklamani ko‘paytirdingiz.",
    ruleMarket: "5-Bekat: Porter Focus — narx urushidan chiqmadingiz.",
    currency: "so‘m",
  },
  ru: {
    prompt: "Выберите 3 решения и спасите компанию “SilkRoad Wear” от банкротства!",
    inventoryLabel: "Товар на складе на 350 млн сум",
    inventoryGood: "Продать со скидкой за наличные",
    inventoryBad: "Ждать до следующей зимы",
    adSpendLabel: "Рекламный бюджет (20 млн/мес)",
    adSpendGood: "Остановить и улучшить качество",
    adSpendBad: "Удвоить рекламу",
    marketLabel: "Рыночный фокус",
    marketGood: "Корпоративные/нишевые заказы",
    marketBad: "Снизить цену на дешёвые футболки",
    cashBalance: "Остаток кассы",
    netMargin: (n: number) => `Чистая маржа: ${n}%`,
    saved: "Поздравляем, компания спасена!",
    broken: (rule: string) => `Нарушенное правило: ${rule}`,
    ruleInventory: "Бекат 2: Касса — вы не превратили складской товар в наличные.",
    ruleAdSpend: "Бекат 3: LTV > CAC — вы увеличили рекламу некачественного продукта.",
    ruleMarket: "Бекат 5: Porter Focus — вы не вышли из ценовой войны.",
    currency: "сум",
  },
  en: {
    prompt: "Pick 3 decisions and save “SilkRoad Wear” from bankruptcy!",
    inventoryLabel: "350M UZS worth of warehouse stock",
    inventoryGood: "Sell for cash at a discount",
    inventoryBad: "Wait until next winter",
    adSpendLabel: "Ad budget (20M/month)",
    adSpendGood: "Pause it and fix quality",
    adSpendBad: "Double the ad spend",
    marketLabel: "Market focus",
    marketGood: "Corporate / niche orders",
    marketBad: "Cut the price of cheap T-shirts",
    cashBalance: "Cash balance",
    netMargin: (n: number) => `Net margin: ${n}%`,
    saved: "Congratulations, the company is saved!",
    broken: (rule: string) => `Broken rule: ${rule}`,
    ruleInventory: "Bekat 2: Cash — you didn't turn warehouse stock into cash.",
    ruleAdSpend: "Bekat 3: LTV > CAC — you increased ad spend on a weak product.",
    ruleMarket: "Bekat 5: Porter Focus — you didn't exit the price war.",
    currency: "UZS",
  },
};

export function CeoTurnaroundSimulator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [inventory, setInventory] = useState<Choice>("good");
  const [adSpend, setAdSpend] = useState<Choice>("good");
  const [marketFocus, setMarketFocus] = useState<Choice>("good");

  const goodCount = [inventory, adSpend, marketFocus].filter((v) => v === "good").length;
  const allGood = goodCount === 3;

  const cashBalance = allGood ? 240000000 : -45000000 + goodCount * 60000000;
  const netMargin = allGood ? 22 : 4 + goodCount * 4;

  const brokenRule =
    inventory === "bad" ? c.ruleInventory : adSpend === "bad" ? c.ruleAdSpend : c.ruleMarket;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex flex-col gap-5">
        <ToggleRow
          label={c.inventoryLabel}
          goodLabel={c.inventoryGood}
          badLabel={c.inventoryBad}
          value={inventory}
          onChange={setInventory}
        />
        <ToggleRow
          label={c.adSpendLabel}
          goodLabel={c.adSpendGood}
          badLabel={c.adSpendBad}
          value={adSpend}
          onChange={setAdSpend}
        />
        <ToggleRow
          label={c.marketLabel}
          goodLabel={c.marketGood}
          badLabel={c.marketBad}
          value={marketFocus}
          onChange={setMarketFocus}
        />
      </div>

      <div className={`rounded-xl p-4 ${allGood ? "bg-(--color-teal)/10" : "bg-red-50"}`}>
        <p className={`text-xs font-semibold ${allGood ? "text-(--color-teal)" : "text-red-600"}`}>
          {c.cashBalance}
        </p>
        <p
          className={`font-numeric text-xl font-bold ${allGood ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {cashBalance >= 0 ? "+" : ""}
          {formatUzs(cashBalance)} {c.currency}
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/60">{c.netMargin(netMargin)}</p>
        {allGood ? (
          <p className="mt-2 text-xs font-medium text-(--color-teal)">{c.saved}</p>
        ) : (
          <p className="mt-2 text-xs font-medium text-red-600">{c.broken(brokenRule)}</p>
        )}
      </div>
    </div>
  );
}
