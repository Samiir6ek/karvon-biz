"use client";

import { useState } from "react";
import { BarChart } from "@/components/charts/BarChart";
import { useLanguage, type Language } from "@/lib/i18n";

type DecisionKey = "price" | "salary" | "suppliers";

const DECISIONS: Record<
  Language,
  Record<
    DecisionKey,
    {
      label: string;
      explanation: string;
      bars: { label: string; value: number; color: string }[];
    }
  >
> = {
  uz: {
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
  },
  ru: {
    price: {
      label: "Снизить цены на 10%",
      explanation: "Доля рынка растёт, но маржа прибыли сокращается.",
      bars: [
        { label: "Клиенты", value: 95, color: "#0E7490" },
        { label: "Прибыль владельцев", value: 40, color: "#D97706" },
      ],
    },
    salary: {
      label: "Повысить зарплаты на 15%",
      explanation: "Сотрудники не увольняются, качество сервиса растёт, но расходы увеличиваются.",
      bars: [
        { label: "Сотрудники", value: 92, color: "#0E7490" },
        { label: "Клиенты", value: 70, color: "#D97706" },
      ],
    },
    suppliers: {
      label: "Растянуть оплату поставщикам до 45 дней",
      explanation: "В кассе остаются наличные, но лучшие партнёры могут уйти к конкуренту.",
      bars: [
        { label: "Касса компании", value: 90, color: "#0E7490" },
        { label: "Поставщики", value: 35, color: "#D97706" },
      ],
    },
  },
  en: {
    price: {
      label: "Cut prices by 10%",
      explanation: "Market share grows, but the profit margin shrinks.",
      bars: [
        { label: "Customers", value: 95, color: "#0E7490" },
        { label: "Owners' profit", value: 40, color: "#D97706" },
      ],
    },
    salary: {
      label: "Raise salaries by 15%",
      explanation: "Staff stay and service quality improves, but costs rise.",
      bars: [
        { label: "Employees", value: 92, color: "#0E7490" },
        { label: "Customers", value: 70, color: "#D97706" },
      ],
    },
    suppliers: {
      label: "Stretch supplier payments out to 45 days",
      explanation: "Cash stays in the till, but your best partners may move to a competitor.",
      bars: [
        { label: "Company cash", value: 90, color: "#0E7490" },
        { label: "Suppliers", value: 35, color: "#D97706" },
      ],
    },
  },
};

const PROMPT = {
  uz: "Siz Bosh Direktorsiz: qaysi qarorni tanlaysiz?",
  ru: "Вы генеральный директор: какое решение вы примете?",
  en: "You're the CEO: which decision do you make?",
};

export function StakeholderBalanceSimulator() {
  const { language } = useLanguage();
  const [decision, setDecision] = useState<DecisionKey>("price");
  const decisions = DECISIONS[language];
  const current = decisions[decision];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">{PROMPT[language]}</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        {(Object.keys(decisions) as DecisionKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setDecision(key)}
            className={`flex-1 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
              decision === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {decisions[key].label}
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
