"use client";

import { useState } from "react";

type ScenarioKey = "competitive" | "unique" | "b2b";

const SCENARIOS: Record<
  ScenarioKey,
  { label: string; strategy: string; explanation: string }
> = {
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
};

export function PricingStrategySelector() {
  const [scenario, setScenario] = useState<ScenarioKey>("competitive");
  const s = SCENARIOS[scenario];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Sizning mahsulotingizga qaysi narx strategiyasi mos?
      </p>
      <div className="flex flex-col gap-2">
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setScenario(key)}
            className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
              scenario === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {SCENARIOS[key].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-(--color-amber)/10 p-4">
        <p className="text-xs font-semibold text-(--color-amber)">Tavsiya</p>
        <p className="font-numeric text-lg font-bold text-(--color-amber)">{s.strategy}</p>
        <p className="mt-1 text-xs text-(--color-slate)/70">{s.explanation}</p>
      </div>
    </div>
  );
}
