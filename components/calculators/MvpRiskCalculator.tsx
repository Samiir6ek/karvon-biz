"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    budget: "Boshlang‘ich byudjet",
    mvpCost: "1 ta MVP sinovi narxi",
    allInTitle: "Hamma pulni bitta g‘oyaga tiksangiz",
    oneChance: "1 ta imkoniyat",
    allInNote: (n: string) => `Xato chiqsa, ${n} so‘m kuyadi.`,
    mvpTitle: "MVP usulida sinasangiz",
    attempts: (n: string) => `${n} ta mustaqil tajriba`,
    mvpNote: "Har bir xato arzon va tez — o‘rganib, keyingisiga o‘tasiz.",
  },
  ru: {
    budget: "Начальный бюджет",
    mvpCost: "Стоимость одного MVP-теста",
    allInTitle: "Если вложить все деньги в одну идею",
    oneChance: "1 попытка",
    allInNote: (n: string) => `Если ошибётесь — потеряете ${n} сум.`,
    mvpTitle: "Если тестировать через MVP",
    attempts: (n: string) => `${n} независимых попыток`,
    mvpNote: "Каждая ошибка дёшева и быстра — вы учитесь и переходите к следующей попытке.",
  },
  en: {
    budget: "Starting budget",
    mvpCost: "Cost of one MVP test",
    allInTitle: "If you put all the money into one idea",
    oneChance: "1 chance",
    allInNote: (n: string) => `If it fails, you lose ${n} UZS.`,
    mvpTitle: "If you test it as an MVP",
    attempts: (n: string) => `${n} independent attempts`,
    mvpNote: "Each failure is cheap and fast — you learn and move on to the next one.",
  },
};

export function MvpRiskCalculator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [budget, setBudget] = useState(20000000);
  const [mvpCost, setMvpCost] = useState(500000);

  const attempts = Math.max(1, Math.floor(budget / mvpCost));

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label={c.budget}
          value={budget}
          min={1000000}
          max={50000000}
          step={1000000}
          onChange={setBudget}
        />
        <MoneySlider
          label={c.mvpCost}
          value={mvpCost}
          min={100000}
          max={5000000}
          step={100000}
          onChange={setMvpCost}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-(--color-hairline) bg-(--color-sand) p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">{c.allInTitle}</p>
          <p className="font-numeric text-xl font-bold text-(--color-slate)">{c.oneChance}</p>
          <p className="mt-1 text-xs text-(--color-slate)/60">{c.allInNote(formatUzs(budget))}</p>
        </div>
        <div className="rounded-xl border border-(--color-teal)/30 bg-(--color-teal)/10 p-4">
          <p className="text-xs font-semibold text-(--color-teal)">{c.mvpTitle}</p>
          <p className="font-numeric text-xl font-bold text-(--color-teal)">
            {c.attempts(formatUzs(attempts))}
          </p>
          <p className="mt-1 text-xs text-(--color-slate)/60">{c.mvpNote}</p>
        </div>
      </div>
    </div>
  );
}
