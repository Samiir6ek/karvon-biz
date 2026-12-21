"use client";

import { useState } from "react";
import { useLanguage, type Language } from "@/lib/i18n";

type IssueKey = "lowPay" | "boredom" | "noKpi";

const ISSUES: Record<Language, Record<IssueKey, { label: string; diagnosis: string; fix: string }>> = {
  uz: {
    lowPay: {
      label: "Xodim oyligi bozor narxidan 30% past",
      diagnosis: "Gigiyena omili buzilgan!",
      fix: "Avval oylikni bozor darajasiga olib chiqing — maqtov bilan qorin to‘ymaydi.",
    },
    boredom: {
      label: "Oylik zo‘r, lekin xodim 2 yildan beri bir xil zerikarli ishni qilmoqda",
      diagnosis: "Motivator yetishmayapti!",
      fix: "Oylik oshirish 2 oydan keyin ta’sirini yo‘qotadi — unga yangi loyiha (Job Enrichment) yoki kichik jamoaga rahbarlik bering.",
    },
    noKpi: {
      label: "Sotuv bo‘limi rejani bajarmayapti",
      diagnosis: "Natija va daromad bog‘lanmagan!",
      fix: "Qat’iy oylikning bir qismini sotuvdan tushadigan KPI bonusiga o‘tkazing.",
    },
  },
  ru: {
    lowPay: {
      label: "Зарплата сотрудника на 30% ниже рыночной",
      diagnosis: "Нарушен гигиенический фактор!",
      fix: "Сначала доведите зарплату до рыночного уровня — похвалой сыт не будешь.",
    },
    boredom: {
      label: "Зарплата отличная, но сотрудник 2 года делает одну и ту же скучную работу",
      diagnosis: "Не хватает мотиватора!",
      fix: "Повышение зарплаты теряет эффект уже через 2 месяца — дайте ему новый проект (обогащение труда) или руководство небольшой командой.",
    },
    noKpi: {
      label: "Отдел продаж не выполняет план",
      diagnosis: "Результат не связан с доходом!",
      fix: "Переведите часть фиксированной зарплаты в KPI-бонус, зависящий от продаж.",
    },
  },
  en: {
    lowPay: {
      label: "An employee's salary is 30% below market rate",
      diagnosis: "A hygiene factor is broken!",
      fix: "Bring the salary up to market rate first — praise alone doesn't fill a stomach.",
    },
    boredom: {
      label: "Pay is great, but the employee has done the same boring job for 2 years",
      diagnosis: "A motivator is missing!",
      fix: "A pay rise loses its effect after 2 months — give them a new project (job enrichment) or let them lead a small team.",
    },
    noKpi: {
      label: "The sales team isn't hitting its targets",
      diagnosis: "Results and pay aren't linked!",
      fix: "Shift part of the fixed salary into a KPI bonus tied to sales.",
    },
  },
};

const PROMPT = {
  uz: "Xodimingiz nima uchun sust ishlamoqda? Sababini toping:",
  ru: "Почему ваш сотрудник работает вяло? Найдите причину:",
  en: "Why is your employee underperforming? Find the cause:",
};

const DIAGNOSIS_LABEL = { uz: "Tashxis", ru: "Диагноз", en: "Diagnosis" };

export function MotivationDiagnosisSimulator() {
  const { language } = useLanguage();
  const [issue, setIssue] = useState<IssueKey>("boredom");
  const issues = ISSUES[language];
  const i = issues[issue];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">{PROMPT[language]}</p>
      <div className="flex flex-col gap-2">
        {(Object.keys(issues) as IssueKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setIssue(key)}
            className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
              issue === key
                ? "border-(--color-teal) bg-(--color-teal)/10 text-(--color-teal)"
                : "border-(--color-hairline) bg-white text-(--color-slate)/70 hover:border-(--color-teal)/30"
            }`}
          >
            {issues[key].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-(--color-amber)/10 p-4">
        <p className="text-xs font-semibold text-(--color-amber)">{DIAGNOSIS_LABEL[language]}</p>
        <p className="font-numeric text-lg font-bold text-(--color-amber)">{i.diagnosis}</p>
        <p className="mt-1 text-xs text-(--color-slate)/70">{i.fix}</p>
      </div>
    </div>
  );
}
