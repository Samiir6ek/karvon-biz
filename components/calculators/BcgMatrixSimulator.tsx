"use client";

import { useState } from "react";
import { useLanguage, type Language } from "@/lib/i18n";

type ProductKey = "cashCow" | "star" | "dog";

const NUMBERS: Record<ProductKey, { growth: number; share: number }> = {
  cashCow: { growth: 3, share: 45 },
  star: { growth: 35, share: 30 },
  dog: { growth: 1, share: 4 },
};

const PRODUCT_TEXT: Record<Language, Record<ProductKey, { label: string; recommendation: string }>> = {
  uz: {
    cashCow: {
      label: "Mahsulot A (Cash Cow)",
      recommendation: "Ko‘p reklama shart emas, undan kelgan foydani Mahsulot B ga yo‘naltiring!",
    },
    star: {
      label: "Mahsulot B (Star)",
      recommendation:
        "Asosiy investitsiyani shu yerga tiking — bu kompaniyaning ertangi asosiy daromad manbai!",
    },
    dog: { label: "Mahsulot C (Dog)", recommendation: "Pul tikmang, omborni bo‘shating." },
  },
  ru: {
    cashCow: {
      label: "Продукт A (Cash Cow)",
      recommendation: "Много рекламы не нужно, направьте прибыль от него в Продукт B!",
    },
    star: {
      label: "Продукт B (Star)",
      recommendation: "Вкладывайте основные инвестиции сюда — это будущий главный источник дохода компании!",
    },
    dog: { label: "Продукт C (Dog)", recommendation: "Не вкладывайте деньги, освобождайте склад." },
  },
  en: {
    cashCow: {
      label: "Product A (Cash Cow)",
      recommendation: "No need for heavy advertising — redirect its profit into Product B!",
    },
    star: {
      label: "Product B (Star)",
      recommendation: "Put your main investment here — this is the company's main revenue source of tomorrow!",
    },
    dog: { label: "Product C (Dog)", recommendation: "Don't invest — clear the inventory out." },
  },
};

const PROMPT = {
  uz: "Kompaniya egasi sifatida qaysi mahsulotga pul tikasiz?",
  ru: "Как владелец компании, в какой продукт вы вложите деньги?",
  en: "As the company owner, which product do you invest in?",
};

const LABELS = {
  uz: { growth: "Bozor o‘sishi", share: "Bozor ulushi" },
  ru: { growth: "Рост рынка", share: "Доля рынка" },
  en: { growth: "Market growth", share: "Market share" },
};

export function BcgMatrixSimulator() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState<ProductKey>("star");
  const products = PRODUCT_TEXT[language];
  const labels = LABELS[language];
  const n = NUMBERS[selected];
  const p = products[selected];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">{PROMPT[language]}</p>

      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(NUMBERS) as ProductKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setSelected(key)}
            className={`rounded-xl border px-3 py-3 text-xs font-semibold transition-colors ${
              selected === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {products[key].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{labels.growth}</p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">{n.growth}%</p>
        </div>
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{labels.share}</p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">{n.share}%</p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-amber)/10 p-4 text-sm font-medium text-(--color-amber)">
        {p.recommendation}
      </p>
    </div>
  );
}
