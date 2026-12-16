"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";

export function ChannelMarginComparator() {
  const [sellingPrice, setSellingPrice] = useState(150000);
  const [costPrice, setCostPrice] = useState(70000);

  const telegramAdCost = 25000;
  const telegramCourier = 15000;
  const telegramProfit = sellingPrice - costPrice - telegramAdCost - telegramCourier;

  const marketplaceCommissionRate = 0.2;
  const marketplaceCommission = sellingPrice * marketplaceCommissionRate;
  const marketplaceProfit = sellingPrice - costPrice - marketplaceCommission;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Qaysi kanal ko‘proq sof foyda qoldiradi: Telegrammi yoki Marketpleys?
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <MoneySlider
          label="Mahsulot sotuv narxi"
          value={sellingPrice}
          min={30000}
          max={500000}
          step={5000}
          onChange={setSellingPrice}
        />
        <MoneySlider
          label="Mahsulot tannarxi"
          value={costPrice}
          min={10000}
          max={400000}
          step={5000}
          onChange={setCostPrice}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">
            Shaxsiy Telegram Kanal + Kuryer
          </p>
          <p className="mt-1 text-[11px] text-(--color-slate)/50">
            Reklama {formatUzs(telegramAdCost)} + Kuryer {formatUzs(telegramCourier)} so‘m
          </p>
          <p
            className={`font-numeric mt-2 text-lg font-bold ${telegramProfit >= 0 ? "text-(--color-teal)" : "text-red-600"}`}
          >
            {formatUzs(telegramProfit)} so‘m
          </p>
          <p className="text-[11px] text-(--color-slate)/50">sof foyda / sotuv</p>
        </div>

        <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">
            Uzum Market (Tayyor Trafik)
          </p>
          <p className="mt-1 text-[11px] text-(--color-slate)/50">
            Komissiya va logistika ({(marketplaceCommissionRate * 100).toFixed(0)}%): {formatUzs(marketplaceCommission)} so‘m
          </p>
          <p
            className={`font-numeric mt-2 text-lg font-bold ${marketplaceProfit >= 0 ? "text-(--color-teal)" : "text-red-600"}`}
          >
            {formatUzs(marketplaceProfit)} so‘m
          </p>
          <p className="text-[11px] text-(--color-slate)/50">sof foyda / sotuv</p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
        Telegram bitta sotuvdan ko‘proq foyda qoldirishi mumkin, lekin kuniga atigi 5-10 ta
        buyurtma beradi. Marketpleys komissiya oladi, lekin kuniga 50-100 ta buyurtma olish
        imkoniyatini beradi.
      </p>
    </div>
  );
}
