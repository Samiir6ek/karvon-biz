"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function LegalStructureWizard() {
  const [hasPartners, setHasPartners] = useState(false);
  const [hasDebt, setHasDebt] = useState(false);
  const [highTurnover, setHighTurnover] = useState(false);

  const recommendMchj = hasPartners || hasDebt || highTurnover;

  const questions: { label: string; value: boolean; onChange: (v: boolean) => void }[] = [
    { label: "Sheriklaringiz bormi?", value: hasPartners, onChange: setHasPartners },
    {
      label: "Katta qarz yoki qimmat uskuna olasizmi?",
      value: hasDebt,
      onChange: setHasDebt,
    },
    {
      label: "Yillik aylanmangiz 100 mln so‘mdan oshishi kutilmoqdami?",
      value: highTurnover,
      onChange: setHighTurnover,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">
        3 ta savolga javob bering va o‘zingizga mos yuridik shaklni biling:
      </p>

      <div className="flex flex-col gap-3">
        {questions.map((q) => (
          <div
            key={q.label}
            className="flex items-center justify-between gap-4 rounded-xl border border-(--color-hairline) bg-white p-4"
          >
            <span className="text-sm text-(--color-slate)/80">{q.label}</span>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => q.onChange(false)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  !q.value
                    ? "bg-(--color-slate)/10 text-(--color-slate)"
                    : "bg-(--color-slate)/5 text-(--color-slate)/40"
                }`}
              >
                Yo‘q
              </button>
              <button
                onClick={() => q.onChange(true)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  q.value
                    ? "bg-(--color-teal) text-white"
                    : "bg-(--color-slate)/5 text-(--color-slate)/40"
                }`}
              >
                Ha
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        className={`flex items-center gap-3 rounded-xl p-4 ${
          recommendMchj ? "bg-(--color-teal)/10" : "bg-(--color-amber)/10"
        }`}
      >
        <CheckCircle2
          size={20}
          className={recommendMchj ? "text-(--color-teal)" : "text-(--color-amber)"}
        />
        <div>
          <p
            className={`font-numeric font-bold ${
              recommendMchj ? "text-(--color-teal)" : "text-(--color-amber)"
            }`}
          >
            {recommendMchj ? "MChJ (Limited Liability Company)" : "YaTT (Sole Trader)"}
          </p>
          <p className="text-xs text-(--color-slate)/60">
            {recommendMchj
              ? "Sheriklar o‘rtasidagi ulushni qonuniy belgilash va shaxsiy mulkingizni himoyalash uchun shart!"
              : "Tez, arzon va byurokratiyasiz boshlash uchun ideal."}
          </p>
        </div>
      </div>
    </div>
  );
}
