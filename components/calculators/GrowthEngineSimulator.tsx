"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    newCustomers: "Har oy qo‘shilayotgan yangi mijozlar",
    peopleSuffix: "kishi",
    churnRate: "Oylik mijoz yo‘qotish darajasi (Churn Rate)",
    baseLabel: "12 oydan keyingi faol mijozlar bazasi",
    growing:
      "Barqaror o‘sish! Yangi kelganlar ketganlardan ko‘p bo‘lib, baza doimiy kengaymoqda.",
    leaking:
      "\"Teshik chelak\" effekti — mijozlar tez ketib qolmoqda, baza kattalasha olmayapti. Avval teshikni yoping, keyin reklamaga pul sarflang.",
  },
  ru: {
    newCustomers: "Новые клиенты, приходящие каждый месяц",
    peopleSuffix: "чел.",
    churnRate: "Ежемесячный отток клиентов (Churn Rate)",
    baseLabel: "Активная база клиентов через 12 месяцев",
    growing:
      "Устойчивый рост! Новых клиентов приходит больше, чем уходит, база постоянно расширяется.",
    leaking:
      "Эффект \"дырявого ведра\" — клиенты быстро уходят, база не может расти. Сначала заделайте дыру, потом тратьте деньги на рекламу.",
  },
  en: {
    newCustomers: "New customers added each month",
    peopleSuffix: "people",
    churnRate: "Monthly customer churn rate",
    baseLabel: "Active customer base after 12 months",
    growing:
      "Steady growth! More customers are arriving than leaving, and the base keeps expanding.",
    leaking:
      "The \"leaky bucket\" effect — customers are leaving fast and the base can't grow. Patch the leak first, then spend money on ads.",
  },
};

export function GrowthEngineSimulator() {
  const { language } = useLanguage();
  const c = TEXT[language];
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
          label={c.newCustomers}
          value={newCustomers}
          min={100}
          max={2000}
          step={50}
          onChange={setNewCustomers}
          suffix={c.peopleSuffix}
        />
        <MoneySlider
          label={c.churnRate}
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
            {c.baseLabel}
          </p>
          <p
            className={`font-numeric text-2xl font-bold ${isGrowing ? "text-(--color-teal)" : "text-(--color-amber)"}`}
          >
            {formatUzs(finalBase)}
          </p>
        </div>
        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {isGrowing ? c.growing : c.leaking}
        </p>
      </div>
    </div>
  );
}
