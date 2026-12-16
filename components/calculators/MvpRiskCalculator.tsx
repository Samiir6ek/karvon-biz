"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";

export function MvpRiskCalculator() {
  const [budget, setBudget] = useState(20000000);
  const [mvpCost, setMvpCost] = useState(500000);

  const attempts = Math.max(1, Math.floor(budget / mvpCost));

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label="Boshlang‘ich byudjet"
          value={budget}
          min={1000000}
          max={50000000}
          step={1000000}
          onChange={setBudget}
        />
        <MoneySlider
          label="1 ta MVP sinovi narxi"
          value={mvpCost}
          min={100000}
          max={5000000}
          step={100000}
          onChange={setMvpCost}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-(--color-hairline) bg-(--color-sand) p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">
            Hamma pulni bitta g‘oyaga tiksangiz
          </p>
          <p className="font-numeric text-xl font-bold text-(--color-slate)">
            1 ta imkoniyat
          </p>
          <p className="mt-1 text-xs text-(--color-slate)/60">
            Xato chiqsa, {formatUzs(budget)} so‘m kuyadi.
          </p>
        </div>
        <div className="rounded-xl border border-(--color-teal)/30 bg-(--color-teal)/10 p-4">
          <p className="text-xs font-semibold text-(--color-teal)">
            MVP usulida sinasangiz
          </p>
          <p className="font-numeric text-xl font-bold text-(--color-teal)">
            {formatUzs(attempts)} ta mustaqil tajriba
          </p>
          <p className="mt-1 text-xs text-(--color-slate)/60">
            Har bir xato arzon va tez — o‘rganib, keyingisiga o‘tasiz.
          </p>
        </div>
      </div>
    </div>
  );
}
