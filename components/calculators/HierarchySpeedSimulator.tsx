"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    prompt: "Boshqaruv pog‘onalari ko‘payganda kompaniya qancha vaqt yo‘qotadi?",
    levelsLabel: "Boshqaruv pog‘onalari soni",
    levels: (n: number) => `${n} pog‘ona`,
    flat: "2 (Flat)",
    tall: "7 (Tall)",
    approvalTime: "Tasdiqlash vaqti",
    workDays: (n: number) => `${n} ish kuni`,
    integrity: "Xabar mazmuni saqlanishi",
    note: (from: number, to: number) =>
      `Pog‘onalarni ${from} tadan ${to} taga qisqartiring (Delayering) — qaror tezligi oshadi va ortiqcha menejerlar oyligi tejaladi!`,
  },
  ru: {
    prompt: "Сколько времени теряет компания при увеличении управленческих уровней?",
    levelsLabel: "Количество уровней управления",
    levels: (n: number) => `${n} уровней`,
    flat: "2 (Flat)",
    tall: "7 (Tall)",
    approvalTime: "Время согласования",
    workDays: (n: number) => `${n} рабочих дней`,
    integrity: "Сохранность содержания сообщения",
    note: (from: number, to: number) =>
      `Сократите уровни с ${from} до ${to} (Delayering) — скорость принятия решений вырастет, а зарплаты лишних менеджеров будут сэкономлены!`,
  },
  en: {
    prompt: "How much time does a company lose as management levels increase?",
    levelsLabel: "Number of management levels",
    levels: (n: number) => `${n} levels`,
    flat: "2 (Flat)",
    tall: "7 (Tall)",
    approvalTime: "Approval time",
    workDays: (n: number) => `${n} working days`,
    integrity: "Message content retained",
    note: (from: number, to: number) =>
      `Cut the levels from ${from} down to ${to} (Delayering) — decisions speed up, and you save on excess manager salaries!`,
  },
};

export function HierarchySpeedSimulator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [levels, setLevels] = useState(5);

  const approvalDays = Math.round(levels * 2.4 * 10) / 10;
  const messageIntegrity = Math.max(10, 100 - (levels - 1) * 10.5);

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label className="text-sm font-medium text-(--color-slate)/80">{c.levelsLabel}</label>
          <span className="font-numeric text-sm font-bold text-(--color-teal)">
            {c.levels(levels)}
          </span>
        </div>
        <input
          type="range"
          min={2}
          max={7}
          step={1}
          value={levels}
          onChange={(e) => setLevels(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
        />
        <div className="mt-1 flex justify-between text-[11px] text-(--color-slate)/40">
          <span>{c.flat}</span>
          <span>{c.tall}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{c.approvalTime}</p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">
            {c.workDays(approvalDays)}
          </p>
        </div>
        <div className="rounded-xl bg-(--color-amber)/10 p-3">
          <p className="text-xs font-semibold text-(--color-amber)">{c.integrity}</p>
          <p className="font-numeric text-lg font-bold text-(--color-amber)">
            {messageIntegrity.toFixed(0)}%
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-teal)/10 p-3 text-xs text-(--color-teal)">
        {c.note(levels, Math.max(2, levels - 2))}
      </p>
    </div>
  );
}
