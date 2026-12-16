"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";

export function DecisionTreeCalculator() {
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
      <p className="text-sm font-medium text-(--color-slate)/70">
        Qaysi loyiha matematik jihatdan foydaliroq? (Expected Monetary Value — EMV)
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">
            A-Variant: Yangi mahsulot (Product Development)
          </p>
          <p className="mt-1 text-[11px] text-(--color-slate)/50">
            Xarajat {formatUzs(cost)} | Foyda {formatUzs(rewardA)}
          </p>
          <div className="mt-3">
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-xs text-(--color-slate)/60">Muvaffaqiyat ehtimoli</span>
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
            EMV: {emvA >= 0 ? "+" : ""}
            {formatUzs(emvA)} so‘m
          </p>
        </div>

        <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">
            B-Variant: Yangi sohaga kirish (Diversification)
          </p>
          <p className="mt-1 text-[11px] text-(--color-slate)/50">
            Xarajat {formatUzs(cost)} | Foyda {formatUzs(rewardB)}
          </p>
          <div className="mt-3">
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-xs text-(--color-slate)/60">Muvaffaqiyat ehtimoli</span>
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
            EMV: {emvB >= 0 ? "+" : ""}
            {formatUzs(emvB)} so‘m
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-amber)/10 p-3 text-xs text-(--color-amber)">
        {better === "A"
          ? "A-variantning kutilayotgan qiymati yuqoriroq — ehtimollik hisobga olinganda u foydaliroq."
          : "B-variantning kutilayotgan qiymati yuqoriroq — mukofot katta bo‘lsa ham, ehtimollik buni oqlaydi."}
      </p>
    </div>
  );
}
