"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    intro: "3 ta savolga javob bering va o‘zingizga mos yuridik shaklni biling:",
    q1: "Sheriklaringiz bormi?",
    q2: "Katta qarz yoki qimmat uskuna olasizmi?",
    q3: "Yillik aylanmangiz 100 mln so‘mdan oshishi kutilmoqdami?",
    no: "Yo‘q",
    yes: "Ha",
    mchj: "MChJ (Limited Liability Company)",
    yatt: "YaTT (Sole Trader)",
    mchjNote: "Sheriklar o‘rtasidagi ulushni qonuniy belgilash va shaxsiy mulkingizni himoyalash uchun shart!",
    yattNote: "Tez, arzon va byurokratiyasiz boshlash uchun ideal.",
  },
  ru: {
    intro: "Ответьте на 3 вопроса и узнайте подходящую вам правовую форму:",
    q1: "У вас есть партнёры?",
    q2: "Планируете брать крупный кредит или дорогое оборудование?",
    q3: "Ожидаете ли годовой оборот свыше 100 млн сум?",
    no: "Нет",
    yes: "Да",
    mchj: "ООО (общество с ограниченной ответственностью)",
    yatt: "ИП (индивидуальный предприниматель)",
    mchjNote: "Необходимо, чтобы юридически закрепить доли между партнёрами и защитить личное имущество!",
    yattNote: "Идеально для быстрого, дешёвого старта без бюрократии.",
  },
  en: {
    intro: "Answer 3 questions to find the legal structure that fits you:",
    q1: "Do you have business partners?",
    q2: "Will you take on a large loan or expensive equipment?",
    q3: "Do you expect annual turnover above 100M UZS?",
    no: "No",
    yes: "Yes",
    mchj: "LLC (Limited Liability Company)",
    yatt: "Sole Trader",
    mchjNote: "Necessary to legally formalize partner stakes and protect your personal assets!",
    yattNote: "Ideal for a fast, cheap start with no red tape.",
  },
};

export function LegalStructureWizard() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [hasPartners, setHasPartners] = useState(false);
  const [hasDebt, setHasDebt] = useState(false);
  const [highTurnover, setHighTurnover] = useState(false);

  const recommendMchj = hasPartners || hasDebt || highTurnover;

  const questions: { label: string; value: boolean; onChange: (v: boolean) => void }[] = [
    { label: c.q1, value: hasPartners, onChange: setHasPartners },
    { label: c.q2, value: hasDebt, onChange: setHasDebt },
    { label: c.q3, value: highTurnover, onChange: setHighTurnover },
  ];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm font-medium text-(--color-slate)/70">{c.intro}</p>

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
                {c.no}
              </button>
              <button
                onClick={() => q.onChange(true)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  q.value
                    ? "bg-(--color-teal) text-white"
                    : "bg-(--color-slate)/5 text-(--color-slate)/40"
                }`}
              >
                {c.yes}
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
            {recommendMchj ? c.mchj : c.yatt}
          </p>
          <p className="text-xs text-(--color-slate)/60">
            {recommendMchj ? c.mchjNote : c.yattNote}
          </p>
        </div>
      </div>
    </div>
  );
}
