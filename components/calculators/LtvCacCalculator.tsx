"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    prompt: "Reklamaga pul tikishga tayyormisiz? LTV / CAC nisbatini tekshiring.",
    cac: "1 ta mijozni jalb qilish narxi (CAC)",
    profitPerPurchase: "Bitta xariddan qoladigan sof foyda",
    repeatLabel: "Mijoz necha marta qaytib sotib oladi?",
    times: (n: number) => `${n} marta`,
    ltv: "Mijozning umrboqiy foydasi (LTV)",
    ratio: "LTV / CAC nisbati",
    healthy: "Ajoyib! Nisbat 3.0 dan yuqori — endi reklamani bemalol kengaytirishingiz mumkin!",
    unhealthy: "Reklamani to‘xtating! Har bir mijozdan zarar ko‘ryapsiz yoki foyda juda past.",
    currency: "so‘m",
  },
  ru: {
    prompt: "Готовы вкладывать деньги в рекламу? Проверьте соотношение LTV / CAC.",
    cac: "Стоимость привлечения одного клиента (CAC)",
    profitPerPurchase: "Чистая прибыль с одной покупки",
    repeatLabel: "Сколько раз клиент возвращается за покупкой?",
    times: (n: number) => `${n} раз`,
    ltv: "Пожизненная ценность клиента (LTV)",
    ratio: "Соотношение LTV / CAC",
    healthy: "Отлично! Соотношение выше 3.0 — можно смело расширять рекламу!",
    unhealthy: "Остановите рекламу! Вы теряете деньги на каждом клиенте, либо прибыль слишком низкая.",
    currency: "сум",
  },
  en: {
    prompt: "Ready to spend money on ads? Check your LTV / CAC ratio.",
    cac: "Cost to acquire one customer (CAC)",
    profitPerPurchase: "Net profit per purchase",
    repeatLabel: "How many times does a customer buy again?",
    times: (n: number) => `${n} times`,
    ltv: "Customer Lifetime Value (LTV)",
    ratio: "LTV / CAC ratio",
    healthy: "Excellent! The ratio is above 3.0 — you can safely scale up your advertising!",
    unhealthy: "Stop the ads! You're losing money on every customer, or profit is far too low.",
    currency: "UZS",
  },
};

export function LtvCacCalculator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [cac, setCac] = useState(50000);
  const [profitPerPurchase, setProfitPerPurchase] = useState(35000);
  const [repeatPurchases, setRepeatPurchases] = useState(5);

  const ltv = profitPerPurchase * repeatPurchases;
  const ratio = cac > 0 ? ltv / cac : 0;
  const healthy = ratio >= 3;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex flex-col gap-6">
        <MoneySlider
          label={c.cac}
          value={cac}
          min={10000}
          max={200000}
          step={5000}
          onChange={setCac}
        />
        <MoneySlider
          label={c.profitPerPurchase}
          value={profitPerPurchase}
          min={10000}
          max={100000}
          step={5000}
          onChange={setProfitPerPurchase}
        />
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label className="text-sm font-medium text-(--color-slate)/80">{c.repeatLabel}</label>
            <span className="font-numeric text-sm font-bold text-(--color-teal)">
              {c.times(repeatPurchases)}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={repeatPurchases}
            onChange={(e) => setRepeatPurchases(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">{c.ltv}</p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">
            {formatUzs(ltv)} {c.currency}
          </p>
        </div>
        <div className={`rounded-xl p-3 ${healthy ? "bg-(--color-teal)/10" : "bg-red-50"}`}>
          <p className={`text-xs font-semibold ${healthy ? "text-(--color-teal)" : "text-red-600"}`}>
            {c.ratio}
          </p>
          <p
            className={`font-numeric text-lg font-bold ${healthy ? "text-(--color-teal)" : "text-red-600"}`}
          >
            {ratio.toFixed(1)}x
          </p>
        </div>
      </div>

      <p
        className={`flex items-start gap-2 rounded-xl p-3 text-xs ${healthy ? "bg-(--color-teal)/10 text-(--color-teal)" : "bg-red-50 text-red-700"}`}
      >
        {healthy ? (
          <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
        ) : (
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
        )}
        {healthy ? c.healthy : c.unhealthy}
      </p>
    </div>
  );
}
