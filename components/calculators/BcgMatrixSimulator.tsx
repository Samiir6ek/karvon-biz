"use client";

import { useState } from "react";

type ProductKey = "cashCow" | "star" | "dog";

const PRODUCTS: Record<
  ProductKey,
  { label: string; growth: number; share: number; recommendation: string }
> = {
  cashCow: {
    label: "Mahsulot A (Cash Cow)",
    growth: 3,
    share: 45,
    recommendation:
      "Ko‘p reklama shart emas, undan kelgan foydani Mahsulot B ga yo‘naltiring!",
  },
  star: {
    label: "Mahsulot B (Star)",
    growth: 35,
    share: 30,
    recommendation:
      "Asosiy investitsiyani shu yerga tiking — bu kompaniyaning ertangi asosiy daromad manbai!",
  },
  dog: {
    label: "Mahsulot C (Dog)",
    growth: 1,
    share: 4,
    recommendation: "Pul tikmang, omborni bo‘shating.",
  },
};

export function BcgMatrixSimulator() {
  const [selected, setSelected] = useState<ProductKey>("star");
  const p = PRODUCTS[selected];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Kompaniya egasi sifatida qaysi mahsulotga pul tikasiz?
      </p>

      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(PRODUCTS) as ProductKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setSelected(key)}
            className={`rounded-xl border px-3 py-3 text-xs font-semibold transition-colors ${
              selected === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {PRODUCTS[key].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">Bozor o‘sishi</p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">{p.growth}%</p>
        </div>
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">Bozor ulushi</p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">{p.share}%</p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-amber)/10 p-4 text-sm font-medium text-(--color-amber)">
        {p.recommendation}
      </p>
    </div>
  );
}
