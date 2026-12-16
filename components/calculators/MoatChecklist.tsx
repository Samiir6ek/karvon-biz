"use client";

import { useState } from "react";

const QUESTIONS = [
  { key: "switching", label: "Mijozlar boshqa kompaniyaga o‘tsa, ma'lumotlari yoki qulayligini yo‘qotadimi?" },
  { key: "network", label: "Foydalanuvchilar ko‘paygani sari mahsulotingiz avtomatik yaxshilanadimi?" },
  { key: "scale", label: "Hajmingiz kattaligi sababli xomashyoni raqobatchilardan arzonroq olasizmi?" },
  { key: "branding", label: "Mijozlar sizning brendingiz uchun xuddi shunday tovarga 20% qimmatroq to‘lashga tayyormi?" },
];

export function MoatChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const count = Object.values(checked).filter(Boolean).length;
  const strong = count >= 2;

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Raqobatchi ertaga narxni 20% tushirsa, mijozlaringiz ketib qoladimi?
      </p>

      <div className="flex flex-col gap-2">
        {QUESTIONS.map((q) => (
          <label
            key={q.key}
            className="flex items-start gap-3 rounded-xl border border-(--color-hairline) bg-white p-3 text-sm text-(--color-slate)/80"
          >
            <input
              type="checkbox"
              checked={!!checked[q.key]}
              onChange={(e) =>
                setChecked((prev) => ({ ...prev, [q.key]: e.target.checked }))
              }
              className="mt-0.5 h-4 w-4 accent-(--color-teal)"
            />
            {q.label}
          </label>
        ))}
      </div>

      <div
        className={`rounded-xl p-4 ${strong ? "bg-(--color-teal)/10" : "bg-red-50"}`}
      >
        <p className={`text-xs font-semibold ${strong ? "text-(--color-teal)" : "text-red-600"}`}>
          {count} ta belgi
        </p>
        <p
          className={`font-numeric text-lg font-bold ${strong ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {strong ? "Kuchli Moat" : "Himoyasiz biznes"}
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/70">
          {strong
            ? "Kompaniyangiz uzoq muddatli raqobatga tayyor."
            : "Darhol Switching Costs (masalan, sodiqlik tizimi, obuna yoki ma'lumotlar bazasi) qurishni boshlang!"}
        </p>
      </div>
    </div>
  );
}
