"use client";

import { useState } from "react";
import { useLanguage, type Language } from "@/lib/i18n";

const QUESTIONS: Record<Language, { key: string; label: string }[]> = {
  uz: [
    { key: "switching", label: "Mijozlar boshqa kompaniyaga o‘tsa, ma’lumotlari yoki qulayligini yo‘qotadimi?" },
    { key: "network", label: "Foydalanuvchilar ko‘paygani sari mahsulotingiz avtomatik yaxshilanadimi?" },
    { key: "scale", label: "Hajmingiz kattaligi sababli xomashyoni raqobatchilardan arzonroq olasizmi?" },
    { key: "branding", label: "Mijozlar sizning brendingiz uchun xuddi shunday tovarga 20% qimmatroq to‘lashga tayyormi?" },
  ],
  ru: [
    { key: "switching", label: "Теряют ли клиенты свои данные или удобство, если переходят к другой компании?" },
    { key: "network", label: "Становится ли ваш продукт автоматически лучше с ростом числа пользователей?" },
    { key: "scale", label: "Получаете ли вы сырьё дешевле конкурентов благодаря своему масштабу?" },
    { key: "branding", label: "Готовы ли клиенты платить на 20% больше за такой же товар ради вашего бренда?" },
  ],
  en: [
    { key: "switching", label: "If customers switch to another company, do they lose data or convenience?" },
    { key: "network", label: "Does your product automatically improve as more users join?" },
    { key: "scale", label: "Do you get raw materials cheaper than competitors because of your scale?" },
    { key: "branding", label: "Are customers willing to pay 20% more for the same item because of your brand?" },
  ],
};

const TEXT = {
  uz: {
    prompt: "Raqobatchi ertaga narxni 20% tushirsa, mijozlaringiz ketib qoladimi?",
    marks: (n: number) => `${n} ta belgi`,
    strong: "Kuchli Moat",
    weak: "Himoyasiz biznes",
    strongNote: "Kompaniyangiz uzoq muddatli raqobatga tayyor.",
    weakNote:
      "Darhol Switching Costs (masalan, sodiqlik tizimi, obuna yoki ma’lumotlar bazasi) qurishni boshlang!",
  },
  ru: {
    prompt: "Если завтра конкурент снизит цену на 20%, уйдут ли ваши клиенты?",
    marks: (n: number) => `Отмечено: ${n}`,
    strong: "Сильный Moat",
    weak: "Незащищённый бизнес",
    strongNote: "Ваша компания готова к долгосрочной конкуренции.",
    weakNote:
      "Немедленно начните создавать издержки переключения (Switching Costs) — например, систему лояльности, подписку или базу данных!",
  },
  en: {
    prompt: "If a competitor cuts prices 20% tomorrow, will your customers leave?",
    marks: (n: number) => `${n} checked`,
    strong: "Strong Moat",
    weak: "Unprotected business",
    strongNote: "Your company is ready for long-term competition.",
    weakNote:
      "Start building switching costs immediately — e.g. a loyalty system, a subscription, or a database!",
  },
};

export function MoatChecklist() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const questions = QUESTIONS[language];
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const count = Object.values(checked).filter(Boolean).length;
  const strong = count >= 2;

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex flex-col gap-2">
        {questions.map((q) => (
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

      <div className={`rounded-xl p-4 ${strong ? "bg-(--color-teal)/10" : "bg-red-50"}`}>
        <p className={`text-xs font-semibold ${strong ? "text-(--color-teal)" : "text-red-600"}`}>
          {c.marks(count)}
        </p>
        <p
          className={`font-numeric text-lg font-bold ${strong ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {strong ? c.strong : c.weak}
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/70">
          {strong ? c.strongNote : c.weakNote}
        </p>
      </div>
    </div>
  );
}
