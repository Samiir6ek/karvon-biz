"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";

type Choice = "good" | "bad";

function ToggleRow({
  label,
  goodLabel,
  badLabel,
  value,
  onChange,
}: {
  label: string;
  goodLabel: string;
  badLabel: string;
  value: Choice;
  onChange: (c: Choice) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-(--color-slate)/80">{label}</p>
      <div className="flex gap-2">
        <button
          onClick={() => onChange("good")}
          className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
            value === "good"
              ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
              : "border-(--color-hairline) bg-white text-(--color-slate)/70"
          }`}
        >
          {goodLabel}
        </button>
        <button
          onClick={() => onChange("bad")}
          className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
            value === "bad"
              ? "border-red-400 bg-red-50 text-red-600"
              : "border-(--color-hairline) bg-white text-(--color-slate)/70"
          }`}
        >
          {badLabel}
        </button>
      </div>
    </div>
  );
}

export function CeoTurnaroundSimulator() {
  const [inventory, setInventory] = useState<Choice>("good");
  const [adSpend, setAdSpend] = useState<Choice>("good");
  const [marketFocus, setMarketFocus] = useState<Choice>("good");

  const goodCount = [inventory, adSpend, marketFocus].filter((c) => c === "good").length;
  const allGood = goodCount === 3;

  const cashBalance = allGood ? 240000000 : -45000000 + goodCount * 60000000;
  const netMargin = allGood ? 22 : 4 + goodCount * 4;

  const brokenRule =
    inventory === "bad"
      ? "2-Bekat: Kassa — ombordagi tovarni naqd pulga aylantirmadingiz."
      : adSpend === "bad"
        ? "3-Bekat: LTV > CAC — sifatsiz mahsulotga reklamani ko‘paytirdingiz."
        : "5-Bekat: Porter Focus — narx urushidan chiqmadingiz.";

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        3 ta qarorni tanlang va &quot;SilkRoad Wear&quot; kompaniyasini bankrotlikdan qutqaring!
      </p>

      <div className="flex flex-col gap-5">
        <ToggleRow
          label="Ombordagi 350 mln so‘mlik tovar"
          goodLabel="Chegirma bilan naqd pulga sotish"
          badLabel="Kelasi qishgacha kutish"
          value={inventory}
          onChange={setInventory}
        />
        <ToggleRow
          label="Reklama byudjeti (20 mln/oy)"
          goodLabel="To‘xtatib, sifatni tuzatish"
          badLabel="Reklamani 2x oshirish"
          value={adSpend}
          onChange={setAdSpend}
        />
        <ToggleRow
          label="Bozor yo‘nalishi"
          goodLabel="Korporativ/Niche buyurtmalar"
          badLabel="Arzon futbolka narxini tushirish"
          value={marketFocus}
          onChange={setMarketFocus}
        />
      </div>

      <div
        className={`rounded-xl p-4 ${allGood ? "bg-(--color-teal)/10" : "bg-red-50"}`}
      >
        <p className={`text-xs font-semibold ${allGood ? "text-(--color-teal)" : "text-red-600"}`}>
          Kassa qoldig‘i
        </p>
        <p
          className={`font-numeric text-xl font-bold ${allGood ? "text-(--color-teal)" : "text-red-600"}`}
        >
          {cashBalance >= 0 ? "+" : ""}
          {formatUzs(cashBalance)} so‘m
        </p>
        <p className="mt-1 text-xs text-(--color-slate)/60">Sof marja: {netMargin}%</p>
        {allGood ? (
          <p className="mt-2 text-xs font-medium text-(--color-teal)">
            Tabriklaymiz, kompaniya qutqarildi!
          </p>
        ) : (
          <p className="mt-2 text-xs font-medium text-red-600">Buzilgan qoida: {brokenRule}</p>
        )}
      </div>
    </div>
  );
}
