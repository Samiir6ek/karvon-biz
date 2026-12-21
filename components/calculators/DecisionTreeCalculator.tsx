"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    prompt: "Qaysi loyiha matematik jihatdan foydaliroq? (Expected Monetary Value — EMV)",
    variantA: "A-Variant: Yangi mahsulot (Product Development)",
    variantB: "B-Variant: Yangi sohaga kirish (Diversification)",
    costReward: (cost: string, reward: string) => `Xarajat ${cost} | Foyda ${reward}`,
    successProb: "Muvaffaqiyat ehtimoli",
    emv: "EMV",
    currency: "so‘m",
    betterA:
      "A-variantning kutilayotgan qiymati yuqoriroq — ehtimollik hisobga olinganda u foydaliroq.",
    betterB:
      "B-variantning kutilayotgan qiymati yuqoriroq — mukofot katta bo‘lsa ham, ehtimollik buni oqlaydi.",
  },
  ru: {
    prompt: "Какой проект математически выгоднее? (Ожидаемая денежная стоимость — EMV)",
    variantA: "Вариант A: Новый продукт (Product Development)",
    variantB: "Вариант B: Выход в новую отрасль (Diversification)",
    costReward: (cost: string, reward: string) => `Затраты ${cost} | Выигрыш ${reward}`,
    successProb: "Вероятность успеха",
    emv: "EMV",
    currency: "сум",
    betterA:
      "У варианта A выше ожидаемая стоимость — с учётом вероятности он выгоднее.",
    betterB:
      "У варианта B выше ожидаемая стоимость — хотя выигрыш больше по риску, вероятность это оправдывает.",
  },
  en: {
    prompt: "Which project is mathematically more profitable? (Expected Monetary Value — EMV)",
    variantA: "Option A: New product (Product Development)",
    variantB: "Option B: Entering a new industry (Diversification)",
    costReward: (cost: string, reward: string) => `Cost ${cost} | Reward ${reward}`,
    successProb: "Probability of success",
    emv: "EMV",
    currency: "UZS",
    betterA: "Option A has the higher expected value — factoring in probability, it's more profitable.",
    betterB: "Option B has the higher expected value — even with a bigger payoff at stake, the odds justify it.",
  },
};

export function DecisionTreeCalculator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [probA, setProbA] = useState(70);
  const [probB, setProbB] = useState(30);

  const cost = 100000000;
  const rewardA = 300000000;
  const rewardB = 500000000;

  const emvA = (probA / 100) * rewardA - cost;
  const emvB = (probB / 100) * rewardB - cost;
  const better = emvA >= emvB ? "A" : "B";

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">{c.variantA}</p>
          <p className="mt-1 text-[11px] text-(--color-slate)/50">
            {c.costReward(formatUzs(cost), formatUzs(rewardA))}
          </p>
          <div className="mt-3">
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-xs text-(--color-slate)/60">{c.successProb}</span>
              <span className="font-numeric text-sm font-bold text-(--color-teal)">{probA}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={probA}
              onChange={(e) => setProbA(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
            />
          </div>
          <p className="font-numeric mt-3 text-lg font-bold text-(--color-slate)">
            {c.emv}: {emvA >= 0 ? "+" : ""}
            {formatUzs(emvA)} {c.currency}
          </p>
        </div>

        <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">{c.variantB}</p>
          <p className="mt-1 text-[11px] text-(--color-slate)/50">
            {c.costReward(formatUzs(cost), formatUzs(rewardB))}
          </p>
          <div className="mt-3">
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-xs text-(--color-slate)/60">{c.successProb}</span>
              <span className="font-numeric text-sm font-bold text-(--color-teal)">{probB}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={probB}
              onChange={(e) => setProbB(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
            />
          </div>
          <p className="font-numeric mt-3 text-lg font-bold text-(--color-slate)">
            {c.emv}: {emvB >= 0 ? "+" : ""}
            {formatUzs(emvB)} {c.currency}
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-amber)/10 p-3 text-xs text-(--color-amber)">
        {better === "A" ? c.betterA : c.betterB}
      </p>
    </div>
  );
}
