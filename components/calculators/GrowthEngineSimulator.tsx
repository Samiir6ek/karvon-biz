"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";

export function GrowthEngineSimulator() {
  const [newCustomers, setNewCustomers] = useState(500);
  const [churnRate, setChurnRate] = useState(10);

  let base = 0;
  for (let month = 0; month < 12; month++) {
    base = base * (1 - churnRate / 100) + newCustomers;
  }
  const finalBase = Math.round(base);
  const isGrowing = finalBase > newCustomers * 4;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label="Har oy qo‘shilayotgan yangi mijozlar"
          value={newCustomers}
          min={100}
          max={2000}
          step={50}
          onChange={setNewCustomers}
          suffix="kishi"
        />
        <MoneySlider
          label="Oylik mijoz yo‘qotish darajasi (Churn Rate)"
          value={churnRate}
          min={1}
          max={30}
          step={1}
          onChange={setChurnRate}
          suffix="%"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div
          className={`rounded-xl p-4 ${isGrowing ? "bg-(--color-teal)/10" : "bg-(--color-amber)/10"}`}
        >
          <p
            className={`text-xs font-semibold ${isGrowing ? "text-(--color-teal)" : "text-(--color-amber)"}`}
          >
            12 oydan keyingi faol mijozlar bazasi
          </p>
          <p
            className={`font-numeric text-2xl font-bold ${isGrowing ? "text-(--color-teal)" : "text-(--color-amber)"}`}
          >
            {formatUzs(finalBase)}
          </p>
        </div>
        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {isGrowing
            ? "Barqaror o‘sish! Yangi kelganlar ketganlardan ko‘p bo‘lib, baza doimiy kengaymoqda."
            : "\"Teshik chelak\" effekti — mijozlar tez ketib qolmoqda, baza kattalasha olmayapti. Avval teshikni yoping, keyin reklamaga pul sarflang."}
        </p>
      </div>
    </div>
  );
}
