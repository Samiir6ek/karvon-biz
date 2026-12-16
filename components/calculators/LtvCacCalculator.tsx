"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function LtvCacCalculator() {
  const [cac, setCac] = useState(50000);
  const [profitPerPurchase, setProfitPerPurchase] = useState(35000);
  const [repeatPurchases, setRepeatPurchases] = useState(5);

  const ltv = profitPerPurchase * repeatPurchases;
  const ratio = cac > 0 ? ltv / cac : 0;
  const healthy = ratio >= 3;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Reklamaga pul tikishga tayyormisiz? LTV / CAC nisbatini tekshiring.
      </p>

      <div className="flex flex-col gap-6">
        <MoneySlider
          label="1 ta mijozni jalb qilish narxi (CAC)"
          value={cac}
          min={10000}
          max={200000}
          step={5000}
          onChange={setCac}
        />
        <MoneySlider
          label="Bitta xariddan qoladigan sof foyda"
          value={profitPerPurchase}
          min={10000}
          max={100000}
          step={5000}
          onChange={setProfitPerPurchase}
        />
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label className="text-sm font-medium text-(--color-slate)/80">
              Mijoz necha marta qaytib sotib oladi?
            </label>
            <span className="font-numeric text-sm font-bold text-(--color-teal)">
              {repeatPurchases} marta
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={repeatPurchases}
            onChange={(e) => setRepeatPurchases(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">
            Mijozning umrboqiy foydasi (LTV)
          </p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">
            {formatUzs(ltv)} so‘m
          </p>
        </div>
        <div
          className={`rounded-xl p-3 ${healthy ? "bg-(--color-teal)/10" : "bg-red-50"}`}
        >
          <p className={`text-xs font-semibold ${healthy ? "text-(--color-teal)" : "text-red-600"}`}>
            LTV / CAC nisbati
          </p>
          <p
            className={`font-numeric text-lg font-bold ${healthy ? "text-(--color-teal)" : "text-red-600"}`}
          >
            {ratio.toFixed(1)}x
          </p>
        </div>
      </div>

      <p
        className={`flex items-start gap-2 rounded-xl p-3 text-xs ${healthy ? "bg-(--color-teal)/10 text-(--color-teal)" : "bg-red-50 text-red-700"}`}
      >
        {healthy ? (
          <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
        ) : (
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
        )}
        {healthy
          ? "Ajoyib! Nisbat 3.0 dan yuqori — endi reklamani bemalol kengaytirishingiz mumkin!"
          : "Reklamani to‘xtating! Har bir mijozdan zarar ko‘ryapsiz yoki foyda juda past."}
      </p>
    </div>
  );
}
