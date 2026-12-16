"use client";

import { useState } from "react";

type IssueKey = "lowPay" | "boredom" | "noKpi";

const ISSUES: Record<IssueKey, { label: string; diagnosis: string; fix: string }> = {
  lowPay: {
    label: "Xodim oyligi bozor narxidan 30% past",
    diagnosis: "Gigiyena omili buzilgan!",
    fix: "Avval oylikni bozor darajasiga olib chiqing — maqtov bilan qorin to‘ymaydi.",
  },
  boredom: {
    label: "Oylik zo‘r, lekin xodim 2 yildan beri bir xil zerikarli ishni qilmoqda",
    diagnosis: "Motivator yetishmayapti!",
    fix: "Oylik oshirish 2 oydan keyin ta'sirini yo‘qotadi — unga yangi loyiha (Job Enrichment) yoki kichik jamoaga rahbarlik bering.",
  },
  noKpi: {
    label: "Sotuv bo‘limi rejani bajarmayapti",
    diagnosis: "Natija va daromad bog‘lanmagan!",
    fix: "Qat'iy oylikning bir qismini sotuvdan tushadigan KPI bonusiga o‘tkazing.",
  },
};

export function MotivationDiagnosisSimulator() {
  const [issue, setIssue] = useState<IssueKey>("boredom");
  const i = ISSUES[issue];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Xodimingiz nima uchun sust ishlamoqda? Sababini toping:
      </p>
      <div className="flex flex-col gap-2">
        {(Object.keys(ISSUES) as IssueKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setIssue(key)}
            className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
              issue === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {ISSUES[key].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-(--color-amber)/10 p-4">
        <p className="text-xs font-semibold text-(--color-amber)">Tashxis</p>
        <p className="font-numeric text-lg font-bold text-(--color-amber)">{i.diagnosis}</p>
        <p className="mt-1 text-xs text-(--color-slate)/70">{i.fix}</p>
      </div>
    </div>
  );
}
