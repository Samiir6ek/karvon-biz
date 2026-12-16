"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";

export function InventoryCashCalculator() {
  const [monthlySales, setMonthlySales] = useState(100000000);
  const [stockDays, setStockDays] = useState(60);

  const frozenCash = (monthlySales / 30) * stockDays;
  const annualHoldingCost = frozenCash * 0.15;
  const jitFrozenCash = (monthlySales / 30) * 15;
  const freedCash = frozenCash - jitFrozenCash;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Ombordagi ortiqcha tovar qancha naqd pulingizni muzlatib qo‘ygan?
      </p>

      <div className="flex flex-col gap-6">
        <MoneySlider
          label="O‘rtacha oylik sotuv (tannarx bo‘yicha)"
          value={monthlySales}
          min={20000000}
          max={500000000}
          step={10000000}
          onChange={setMonthlySales}
        />
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label className="text-sm font-medium text-(--color-slate)/80">
              Omborda necha kunlik zaxira ushlaysiz?
            </label>
            <span className="font-numeric text-sm font-bold text-(--color-teal)">
              {stockDays} kun
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={90}
            step={5}
            value={stockDays}
            onChange={(e) => setStockDays(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-amber)/10 p-3">
          <p className="text-xs font-semibold text-(--color-amber)">
            Omborda muzlab yotgan pul
          </p>
          <p className="font-numeric text-lg font-bold text-(--color-amber)">
            {formatUzs(frozenCash)} so‘m
          </p>
        </div>
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">
            Yillik saqlash xarajati (~15%)
          </p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">
            {formatUzs(annualHoldingCost)} so‘m
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-teal)/10 p-3 text-xs text-(--color-teal)">
        Agar zaxirani {stockDays} kundan 15 kunga (JIT) tushirsangiz, kassangizda{" "}
        {formatUzs(Math.max(freedCash, 0))} so‘m erkin naqd pul bo‘shaydi!
      </p>
    </div>
  );
}
