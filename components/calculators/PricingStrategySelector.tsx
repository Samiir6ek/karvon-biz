"use client";

import { useState } from "react";
import { useLanguage, type Language } from "@/lib/i18n";

type ScenarioKey = "competitive" | "unique" | "b2b";

const SCENARIOS: Record<Language, Record<ScenarioKey, { label: string; strategy: string; explanation: string }>> = {
  uz: {
    competitive: {
      label: "Yangi onlayn kurs yoki IT-xizmat (raqobatchilar ko‘p)",
      strategy: "Penetration Pricing",
      explanation:
        "Birinchi 100 ta mijozga 50% chegirma berib, sharh va natija yig‘ing, keyin narxni oshiring.",
    },
    unique: {
      label: "O‘zbekistonda hali hech kim qilmagan noyob gadjet",
      strategy: "Price Skimming",
      explanation: "Avval yangilikka o‘ch mijozlarga yuqori marjada soting.",
    },
    b2b: {
      label: "Mijozning 10 million so‘m pulini tejab beradigan B2B dastur",
      strategy: "Value-Based Pricing",
      explanation:
        "Dastur tannarxi 100 ming so‘m bo‘lsa ham, uni 2 million so‘mga sota olasiz — chunki mijoz baribir 8 million foyda qiladi!",
    },
  },
  ru: {
    competitive: {
      label: "Новый онлайн-курс или IT-услуга (много конкурентов)",
      strategy: "Penetration Pricing",
      explanation:
        "Дайте первым 100 клиентам скидку 50%, соберите отзывы и результаты, затем поднимите цену.",
    },
    unique: {
      label: "Уникальный гаджет, которого ещё нет в Узбекистане",
      strategy: "Price Skimming",
      explanation: "Сначала продавайте с высокой маржой клиентам, жаждущим новинок.",
    },
    b2b: {
      label: "B2B-программа, экономящая клиенту 10 млн сум",
      strategy: "Value-Based Pricing",
      explanation:
        "Даже если себестоимость программы 100 тыс. сум, вы можете продать её за 2 млн сум — ведь клиент всё равно получит 8 млн прибыли!",
    },
  },
  en: {
    competitive: {
      label: "A new online course or IT service (lots of competitors)",
      strategy: "Penetration Pricing",
      explanation:
        "Give the first 100 customers a 50% discount, collect reviews and results, then raise the price.",
    },
    unique: {
      label: "A unique gadget nobody in Uzbekistan has made yet",
      strategy: "Price Skimming",
      explanation: "Sell at a high margin first to early-adopter customers hungry for novelty.",
    },
    b2b: {
      label: "A B2B app that saves the client 10M UZS",
      strategy: "Value-Based Pricing",
      explanation:
        "Even if the app costs 100,000 UZS to build, you can sell it for 2M UZS — the client still nets 8M in savings!",
    },
  },
};

const PROMPT = {
  uz: "Sizning mahsulotingizga qaysi narx strategiyasi mos?",
  ru: "Какая ценовая стратегия подходит вашему продукту?",
  en: "Which pricing strategy fits your product?",
};

const RECOMMENDATION = { uz: "Tavsiya", ru: "Рекомендация", en: "Recommendation" };

export function PricingStrategySelector() {
  const { language } = useLanguage();
  const [scenario, setScenario] = useState<ScenarioKey>("competitive");
  const scenarios = SCENARIOS[language];
  const s = scenarios[scenario];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">{PROMPT[language]}</p>
      <div className="flex flex-col gap-2">
        {(Object.keys(scenarios) as ScenarioKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setScenario(key)}
            className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
              scenario === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {scenarios[key].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-(--color-amber)/10 p-4">
        <p className="text-xs font-semibold text-(--color-amber)">{RECOMMENDATION[language]}</p>
        <p className="font-numeric text-lg font-bold text-(--color-amber)">{s.strategy}</p>
        <p className="mt-1 text-xs text-(--color-slate)/70">{s.explanation}</p>
      </div>
    </div>
  );
}
