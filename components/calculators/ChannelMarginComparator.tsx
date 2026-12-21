"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    prompt: "Qaysi kanal ko‘proq sof foyda qoldiradi: Telegrammi yoki Marketpleys?",
    sellingPrice: "Mahsulot sotuv narxi",
    costPrice: "Mahsulot tannarxi",
    telegramTitle: "Shaxsiy Telegram Kanal + Kuryer",
    telegramCost: (ad: string, courier: string) => `Reklama ${ad} + Kuryer ${courier} so‘m`,
    marketplaceTitle: "Uzum Market (Tayyor Trafik)",
    marketplaceCost: (pct: string, amount: string) =>
      `Komissiya va logistika (${pct}%): ${amount} so‘m`,
    perSale: "sof foyda / sotuv",
    currency: "so‘m",
    note: "Telegram bitta sotuvdan ko‘proq foyda qoldirishi mumkin, lekin kuniga atigi 5-10 ta buyurtma beradi. Marketpleys komissiya oladi, lekin kuniga 50-100 ta buyurtma olish imkoniyatini beradi.",
  },
  ru: {
    prompt: "Какой канал оставляет больше чистой прибыли: Telegram или маркетплейс?",
    sellingPrice: "Цена продажи товара",
    costPrice: "Себестоимость товара",
    telegramTitle: "Собственный Telegram-канал + курьер",
    telegramCost: (ad: string, courier: string) => `Реклама ${ad} + курьер ${courier} сум`,
    marketplaceTitle: "Uzum Market (готовый трафик)",
    marketplaceCost: (pct: string, amount: string) =>
      `Комиссия и логистика (${pct}%): ${amount} сум`,
    perSale: "чистая прибыль / продажа",
    currency: "сум",
    note: "Telegram может оставлять больше прибыли с одной продажи, но даёт всего 5-10 заказов в день. Маркетплейс берёт комиссию, но даёт возможность получать 50-100 заказов в день.",
  },
  en: {
    prompt: "Which channel leaves more net profit: Telegram or a marketplace?",
    sellingPrice: "Product selling price",
    costPrice: "Product cost price",
    telegramTitle: "Your own Telegram channel + courier",
    telegramCost: (ad: string, courier: string) => `Ads ${ad} + courier ${courier} UZS`,
    marketplaceTitle: "Uzum Market (ready-made traffic)",
    marketplaceCost: (pct: string, amount: string) =>
      `Commission & logistics (${pct}%): ${amount} UZS`,
    perSale: "net profit / sale",
    currency: "UZS",
    note: "Telegram can leave more profit per sale, but only brings in 5-10 orders a day. A marketplace takes a commission, but can bring 50-100 orders a day.",
  },
};

export function ChannelMarginComparator() {
  const { language } = useLanguage();
  const c = TEXT[language];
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
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="grid gap-6 sm:grid-cols-2">
        <MoneySlider
          label={c.sellingPrice}
          value={sellingPrice}
          min={30000}
          max={500000}
          step={5000}
          onChange={setSellingPrice}
        />
        <MoneySlider
          label={c.costPrice}
          value={costPrice}
          min={10000}
          max={400000}
          step={5000}
          onChange={setCostPrice}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">{c.telegramTitle}</p>
          <p className="mt-1 text-[11px] text-(--color-slate)/50">
            {c.telegramCost(formatUzs(telegramAdCost), formatUzs(telegramCourier))}
          </p>
          <p
            className={`font-numeric mt-2 text-lg font-bold ${telegramProfit >= 0 ? "text-(--color-teal)" : "text-red-600"}`}
          >
            {formatUzs(telegramProfit)} {c.currency}
          </p>
          <p className="text-[11px] text-(--color-slate)/50">{c.perSale}</p>
        </div>

        <div className="rounded-xl border border-(--color-hairline) bg-white p-4">
          <p className="text-xs font-semibold text-(--color-slate)/60">{c.marketplaceTitle}</p>
          <p className="mt-1 text-[11px] text-(--color-slate)/50">
            {c.marketplaceCost((marketplaceCommissionRate * 100).toFixed(0), formatUzs(marketplaceCommission))}
          </p>
          <p
            className={`font-numeric mt-2 text-lg font-bold ${marketplaceProfit >= 0 ? "text-(--color-teal)" : "text-red-600"}`}
          >
            {formatUzs(marketplaceProfit)} {c.currency}
          </p>
          <p className="text-[11px] text-(--color-slate)/50">{c.perSale}</p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">{c.note}</p>
    </div>
  );
}
