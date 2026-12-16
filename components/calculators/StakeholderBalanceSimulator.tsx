"use client";

import { useState } from "react";
import { BarChart } from "@/components/charts/BarChart";

type DecisionKey = "price" | "salary" | "suppliers";

const DECISIONS: Record<
  DecisionKey,
  {
    label: string;
    explanation: string;
    bars: { label: string; value: number; color: string }[];
  }
> = {
  price: {
    label: "Narxlarni 10% tushirish",
    explanation: "Bozor ulushi oshadi, lekin foyda marjasi qisqaradi.",
    bars: [
      { label: "Mijozlar", value: 95, color: "#0E7490" },
      { label: "Egalar foydasi", value: 40, color: "#D97706" },
    ],
  },
  salary: {
    label: "Oyliklarni 15% oshirish",
    explanation: "Ishchilar ketib qolmaydi va xizmat sifati oshadi, lekin xarajat ko‘payadi.",
    bars: [
      { label: "Xodimlar", value: 92, color: "#0E7490" },
      { label: "Mijozlar", value: 70, color: "#D97706" },
    ],
  },
  suppliers: {
    label: "Yetkazib beruvchilarga to‘lovni 45 kunga cho‘zish",
    explanation: "Kassada naqd pul qoladi, lekin eng yaxshi hamkorlar raqobatchiga o‘tib ketishi mumkin.",
    bars: [
      { label: "Kompaniya kassasi", value: 90, color: "#0E7490" },
      { label: "Yetkazib beruvchilar", value: 35, color: "#D97706" },
    ],
  },
};

export function StakeholderBalanceSimulator() {
  const [decision, setDecision] = useState<DecisionKey>("price");
  const current = DECISIONS[decision];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Siz Bosh Direktorsiz: qaysi qarorni tanlaysiz?
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        {(Object.keys(DECISIONS) as DecisionKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setDecision(key)}
            className={`flex-1 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
              decision === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {DECISIONS[key].label}
          </button>
        ))}
      </div>

      <BarChart data={current.bars} />

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
        {current.explanation}
      </p>
    </div>
  );
}
