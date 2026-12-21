"use client";

import { useState } from "react";
import { useLanguage, type Language } from "@/lib/i18n";

const FORCE_LABELS: Record<Language, string[]> = {
  uz: [
    "Mavjud raqobatchilar soni",
    "Yangi raqobatchi ochish osonligi",
    "Xaridorlarning narx tushirish talabi",
    "Yetkazib beruvchilar bosimi",
    "O‘rnini bosuvchi tovarlar ko‘pligi",
  ],
  ru: [
    "Число существующих конкурентов",
    "Лёгкость появления новых конкурентов",
    "Давление покупателей на цену",
    "Давление поставщиков",
    "Обилие товаров-заменителей",
  ],
  en: [
    "Number of existing competitors",
    "Ease of new competitors entering",
    "Buyers' pressure to lower prices",
    "Supplier bargaining power",
    "Abundance of substitute products",
  ],
};

const TEXT = {
  uz: {
    prompt:
      "Tanlagan sohangizda foyda qoladimi? (5 ta kuchni baholang: 1 = past bosim, 5 = kuchli bosim)",
    index: "Bozor bosimi indeksi",
    redOcean: "(Qizil okean)",
    blueOcean: "(Ko‘k okean)",
    redNote:
      "Bu umumiy bozorda narx urushi foydani yeb qo‘yadi. Darhol Focus (Niche) strategiyasiga o‘ting — tor va aniq mijoz guruhini tanlang!",
    blueNote:
      "Bu sohada nisbatan erkin harakat qilish imkoniyati bor — Differentiation yoki Cost Leadership strategiyasini ko‘rib chiqing.",
  },
  ru: {
    prompt:
      "Останется ли прибыль в выбранной вами отрасли? (Оцените 5 сил: 1 = слабое давление, 5 = сильное давление)",
    index: "Индекс давления рынка",
    redOcean: "(Алый океан)",
    blueOcean: "(Голубой океан)",
    redNote:
      "На этом перенасыщенном рынке ценовая война съест всю прибыль. Немедленно переходите к стратегии фокусирования (Focus/Niche) — выберите узкую, чёткую группу клиентов!",
    blueNote:
      "В этой отрасли есть относительная свобода действий — рассмотрите стратегию дифференциации или лидерства по издержкам.",
  },
  en: {
    prompt:
      "Will there be any profit left in your chosen industry? (Rate the 5 forces: 1 = low pressure, 5 = high pressure)",
    index: "Market pressure index",
    redOcean: "(Red Ocean)",
    blueOcean: "(Blue Ocean)",
    redNote:
      "In this crowded market, a price war will eat up all the profit. Switch to a Focus (Niche) strategy immediately — pick a narrow, specific customer group!",
    blueNote:
      "There's relatively open room to maneuver in this industry — consider a Differentiation or Cost Leadership strategy.",
  },
};

const DEFAULTS = [5, 4, 4, 3, 4];

export function FiveForcesScorer() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const labels = FORCE_LABELS[language];
  const [scores, setScores] = useState<number[]>(DEFAULTS);

  const total = scores.reduce((sum, v) => sum + v, 0);
  const maxTotal = scores.length * 5;
  const isRedOcean = total >= maxTotal * 0.6;

  function updateScore(index: number, value: number) {
    setScores((prev) => prev.map((v, i) => (i === index ? value : v)));
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex flex-col gap-5">
        {labels.map((label, index) => (
          <div key={label}>
            <div className="mb-2 flex items-baseline justify-between">
              <label className="text-sm font-medium text-(--color-slate)/80">{label}</label>
              <span className="font-numeric text-sm font-bold text-(--color-teal)">
                {scores[index]}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={scores[index]}
              onChange={(e) => updateScore(index, Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
            />
          </div>
        ))}
      </div>

      <div className={`rounded-xl p-4 ${isRedOcean ? "bg-red-50" : "bg-(--color-teal)/10"}`}>
        <p className={`text-xs font-semibold ${isRedOcean ? "text-red-600" : "text-(--color-teal)"}`}>
          {c.index}
        </p>
        <p
          className={`font-numeric text-lg font-bold ${isRedOcean ? "text-red-600" : "text-(--color-teal)"}`}
        >
          {total} / {maxTotal} {isRedOcean ? c.redOcean : c.blueOcean}
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/70">
          {isRedOcean ? c.redNote : c.blueNote}
        </p>
      </div>
    </div>
  );
}
