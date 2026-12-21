"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { formatUzs } from "@/lib/format";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    opening: "Boshlang‘ich kassa puli",
    inflow: "Oylik naqd tushum (Cash Inflow)",
    outflow: "Oylik majburiy to‘lovlar (Cash Outflow)",
    monthEnd: (n: number) => `${n}-oy oxiri`,
    danger:
      "Diqqat! Qog‘ozda buyurtmalaringiz ko‘p bo‘lsa ham, kassadagi naqd pul tugab, kompaniya to‘xtab qolish xavfi bor!",
    safe: "Kassa barqaror — 3 oy davomida naqd pul tugamaydi.",
  },
  ru: {
    opening: "Начальный остаток кассы",
    inflow: "Ежемесячные поступления (Cash Inflow)",
    outflow: "Ежемесячные обязательные платежи (Cash Outflow)",
    monthEnd: (n: number) => `Конец ${n}-го месяца`,
    danger:
      "Внимание! Даже если на бумаге заказов много, в кассе может закончиться наличность — риск остановки компании!",
    safe: "Касса стабильна — в течение 3 месяцев наличность не закончится.",
  },
  en: {
    opening: "Opening cash balance",
    inflow: "Monthly cash inflow",
    outflow: "Monthly required payments (cash outflow)",
    monthEnd: (n: number) => `End of month ${n}`,
    danger:
      "Warning! Even with plenty of orders on paper, the till can run out of cash — the company risks grinding to a halt!",
    safe: "Cash is stable — it won't run out over the next 3 months.",
  },
};

export function CashSurvivalSimulator() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [opening, setOpening] = useState(30000000);
  const [inflow, setInflow] = useState(50000000);
  const [outflow, setOutflow] = useState(65000000);

  const month1 = opening + inflow - outflow;
  const month2 = month1 + inflow - outflow;
  const month3 = month2 + inflow - outflow;
  const months = [month1, month2, month3];
  const goesNegative = months.some((m) => m < 0);

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label={c.opening}
          value={opening}
          min={10000000}
          max={100000000}
          step={1000000}
          onChange={setOpening}
        />
        <MoneySlider
          label={c.inflow}
          value={inflow}
          min={20000000}
          max={150000000}
          step={1000000}
          onChange={setInflow}
        />
        <MoneySlider
          label={c.outflow}
          value={outflow}
          min={20000000}
          max={150000000}
          step={1000000}
          onChange={setOutflow}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-2">
          {months.map((m, i) => (
            <div
              key={i}
              className={`rounded-xl p-3 ${m < 0 ? "bg-red-50" : "bg-(--color-teal)/10"}`}
            >
              <p className="text-xs font-semibold text-(--color-slate)/50">
                {c.monthEnd(i + 1)}
              </p>
              <p
                className={`font-numeric text-sm font-bold ${m < 0 ? "text-red-600" : "text-(--color-teal)"}`}
              >
                {formatUzs(m)}
              </p>
            </div>
          ))}
        </div>

        {goesNegative ? (
          <p className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            {c.danger}
          </p>
        ) : (
          <p className="flex items-start gap-2 rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-(--color-teal)" />
            {c.safe}
          </p>
        )}
      </div>
    </div>
  );
}
