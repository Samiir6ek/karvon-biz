"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";

export function BottleneckSimulator() {
  const [cashier, setCashier] = useState(60);
  const [cooks, setCooks] = useState(180);
  const [grill, setGrill] = useState(150);

  const throughput = Math.min(cashier, cooks, grill);
  const stages: { label: string; value: number }[] = [
    { label: "Kassa", value: cashier },
    { label: "Oshpazlar", value: cooks },
    { label: "Gril & Qadoqlash", value: grill },
  ];
  const bottleneckLabel = stages.find((s) => s.value === throughput)?.label ?? "";
  const maxCapacity = Math.max(cashier, cooks, grill);
  const utilisation = maxCapacity > 0 ? (throughput / maxCapacity) * 100 : 0;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Tizimdagi tiqinni (Bottleneck) toping va soatlik tushumni oshiring!
      </p>

      <div className="flex flex-col gap-6">
        {[
          { label: "Kassa / Terminal quvvati", value: cashier, onChange: setCashier },
          { label: "Oshpazlar tezligi", value: cooks, onChange: setCooks },
          { label: "Gril va qadoqlash", value: grill, onChange: setGrill },
        ].map((slider) => (
          <div key={slider.label}>
            <div className="mb-2 flex items-baseline justify-between">
              <label className="text-sm font-medium text-(--color-slate)/80">
                {slider.label}
              </label>
              <span className="font-numeric text-sm font-bold text-(--color-teal)">
                {formatUzs(slider.value)} /soat
              </span>
            </div>
            <input
              type="range"
              min={30}
              max={300}
              step={10}
              value={slider.value}
              onChange={(e) => slider.onChange(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-teal)/10 p-3">
          <p className="text-xs font-semibold text-(--color-teal)">
            Haqiqiy o‘tkazuvchanlik
          </p>
          <p className="font-numeric text-lg font-bold text-(--color-teal)">
            {formatUzs(throughput)} /soat
          </p>
          <p className="text-[11px] text-(--color-slate)/50">Bottleneck: {bottleneckLabel}</p>
        </div>
        <div className="rounded-xl bg-(--color-amber)/10 p-3">
          <p className="text-xs font-semibold text-(--color-amber)">
            Quvvatdan foydalanish
          </p>
          <p className="font-numeric text-lg font-bold text-(--color-amber)">
            {utilisation.toFixed(0)}%
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
        Bottleneck bo‘lmagan bosqichni tezlashtirish pulni havoga sovurishdir — avval eng
        sekin bo‘g‘inni kengaytiring.
      </p>
    </div>
  );
}
