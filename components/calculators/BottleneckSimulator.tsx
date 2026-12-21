"use client";

import { useState } from "react";
import { formatUzs } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    prompt: "Tizimdagi tiqinni (Bottleneck) toping va soatlik tushumni oshiring!",
    cashier: "Kassa",
    cooks: "Oshpazlar",
    grill: "Gril & Qadoqlash",
    cashierSlider: "Kassa / Terminal quvvati",
    cooksSlider: "Oshpazlar tezligi",
    grillSlider: "Gril va qadoqlash",
    perHour: "/soat",
    throughput: "Haqiqiy o‘tkazuvchanlik",
    bottleneck: (label: string) => `Bottleneck: ${label}`,
    utilisation: "Quvvatdan foydalanish",
    note: "Bottleneck bo‘lmagan bosqichni tezlashtirish pulni havoga sovurishdir — avval eng sekin bo‘g‘inni kengaytiring.",
  },
  ru: {
    prompt: "Найдите узкое место (Bottleneck) в системе и увеличьте почасовую выручку!",
    cashier: "Касса",
    cooks: "Повара",
    grill: "Гриль и упаковка",
    cashierSlider: "Пропускная способность кассы/терминала",
    cooksSlider: "Скорость поваров",
    grillSlider: "Гриль и упаковка",
    perHour: "/час",
    throughput: "Реальная пропускная способность",
    bottleneck: (label: string) => `Узкое место: ${label}`,
    utilisation: "Использование мощности",
    note: "Ускорять этап, который не является узким местом, — это выбрасывать деньги на ветер: сначала расширьте самое медленное звено.",
  },
  en: {
    prompt: "Find the bottleneck in the system and increase hourly revenue!",
    cashier: "Checkout",
    cooks: "Cooks",
    grill: "Grill & Packing",
    cashierSlider: "Checkout/terminal capacity",
    cooksSlider: "Cook speed",
    grillSlider: "Grill and packing",
    perHour: "/hour",
    throughput: "Actual throughput",
    bottleneck: (label: string) => `Bottleneck: ${label}`,
    utilisation: "Capacity utilisation",
    note: "Speeding up a stage that isn't the bottleneck is throwing money away — expand the slowest link first.",
  },
};

export function BottleneckSimulator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [cashier, setCashier] = useState(60);
  const [cooks, setCooks] = useState(180);
  const [grill, setGrill] = useState(150);

  const throughput = Math.min(cashier, cooks, grill);
  const stages: { label: string; value: number }[] = [
    { label: c.cashier, value: cashier },
    { label: c.cooks, value: cooks },
    { label: c.grill, value: grill },
  ];
  const bottleneckLabel = stages.find((s) => s.value === throughput)?.label ?? "";
  const maxCapacity = Math.max(cashier, cooks, grill);
  const utilisation = maxCapacity > 0 ? (throughput / maxCapacity) * 100 : 0;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.prompt}</p>

      <div className="flex flex-col gap-6">
        {[
          { label: c.cashierSlider, value: cashier, onChange: setCashier },
          { label: c.cooksSlider, value: cooks, onChange: setCooks },
          { label: c.grillSlider, value: grill, onChange: setGrill },
        ].map((slider) => (
          <div key={slider.label}>
            <div className="mb-2 flex items-baseline justify-between">
              <label className="text-sm font-medium text-(--color-slate)/80">
                {slider.label}
              </label>
              <span className="font-numeric text-sm font-bold text-(--color-teal)">
                {formatUzs(slider.value)} {c.perHour}
              </span>
            </div>
            <input
              type="range"
              min={30}
              max={300}
              step={10}
              value={slider.value}
              onChange={(e) => slider.onChange(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-teal)/10 p-3">
          <p className="text-xs font-semibold text-(--color-teal)">{c.throughput}</p>
          <p className="font-numeric text-lg font-bold text-(--color-teal)">
            {formatUzs(throughput)} {c.perHour}
          </p>
          <p className="text-[11px] text-(--color-slate)/50">{c.bottleneck(bottleneckLabel)}</p>
        </div>
        <div className="rounded-xl bg-(--color-amber)/10 p-3">
          <p className="text-xs font-semibold text-(--color-amber)">{c.utilisation}</p>
          <p className="font-numeric text-lg font-bold text-(--color-amber)">
            {utilisation.toFixed(0)}%
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">{c.note}</p>
    </div>
  );
}
