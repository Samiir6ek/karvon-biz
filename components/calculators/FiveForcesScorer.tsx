"use client";

import { useState } from "react";

const FORCE_LABELS = [
  "Mavjud raqobatchilar soni",
  "Yangi raqobatchi ochish osonligi",
  "Xaridorlarning narx tushirish talabi",
  "Yetkazib beruvchilar bosimi",
  "O‘rnini bosuvchi tovarlar ko‘pligi",
];

const DEFAULTS = [5, 4, 4, 3, 4];

export function FiveForcesScorer() {
  const [scores, setScores] = useState<number[]>(DEFAULTS);

  const total = scores.reduce((sum, v) => sum + v, 0);
  const maxTotal = scores.length * 5;
  const isRedOcean = total >= maxTotal * 0.6;

  function updateScore(index: number, value: number) {
    setScores((prev) => prev.map((v, i) => (i === index ? value : v)));
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Tanlagan sohangizda foyda qoladimi? (5 ta kuchni baholang: 1 = past bosim, 5 = kuchli bosim)
      </p>

      <div className="flex flex-col gap-5">
        {FORCE_LABELS.map((label, index) => (
          <div key={label}>
            <div className="mb-2 flex items-baseline justify-between">
              <label className="text-sm font-medium text-(--color-slate)/80">{label}</label>
              <span className="font-numeric text-sm font-bold text-(--color-teal)">
                {scores[index]}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={scores[index]}
              onChange={(e) => updateScore(index, Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
            />
          </div>
        ))}
      </div>

      <div
        className={`rounded-xl p-4 ${isRedOcean ? "bg-red-50" : "bg-(--color-teal)/10"}`}
      >
        <p className={`text-xs font-semibold ${isRedOcean ? "text-red-600" : "text-(--color-teal)"}`}>
          Bozor bosimi indeksi
        </p>
        <p
          className={`font-numeric text-lg font-bold ${isRedOcean ? "text-red-600" : "text-(--color-teal)"}`}
        >
          {total} / {maxTotal} {isRedOcean ? "(Qizil okean)" : "(Ko‘k okean)"}
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/70">
          {isRedOcean
            ? "Bu umumiy bozorda narx urushi foydani yeb qo‘yadi. Darhol Focus (Niche) strategiyasiga o‘ting — tor va aniq mijoz guruhini tanlang!"
            : "Bu sohada nisbatan erkin harakat qilish imkoniyati bor — Differentiation yoki Cost Leadership strategiyasini ko‘rib chiqing."}
        </p>
      </div>
    </div>
  );
}
