"use client";

import { Card } from "@/components/ui/Card";
import { ZanjiraDivider } from "@/components/UzbekPatterns";
import { AddedValueCalculator } from "@/components/calculators/AddedValueCalculator";
import { BreakEvenCalculator } from "@/components/calculators/BreakEvenCalculator";
import { OpportunityCostCalculator } from "@/components/calculators/OpportunityCostCalculator";
import { CalculatorTracker } from "@/components/analytics/CalculatorTracker";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    heading: "Biznes Kalkulyatorlari",
    subheading:
      "UZS’da ishlaydigan jonli kalkulyatorlar — har bir qiymatni sirpantirib real vaqtda natijani ko‘ring.",
    s1Title: "1. Qo‘shilgan Qiymat & Qandolatxona Simulyatori",
    s1Subtitle: "Added Value",
    s2Title: "2. Zararsizlik Nuqtasi Kalkulyatori",
    s2Subtitle: "Break-Even Point",
    s3Title: "3. Loyiha vs. Muqobil Sarmoya Kalkulyatori",
    s3Subtitle:
      "Opportunity Cost — faqat aktivga asoslangan muqobil variantlar (asset-backed benchmarks) bilan solishtiriladi, foizli bank depozitlari hisobga olinmaydi",
  },
  ru: {
    heading: "Бизнес-калькуляторы",
    subheading:
      "Живые калькуляторы, работающие в сумах — двигайте значения и смотрите результат в реальном времени.",
    s1Title: "1. Добавленная стоимость и симулятор кондитерской",
    s1Subtitle: "Added Value",
    s2Title: "2. Калькулятор точки безубыточности",
    s2Subtitle: "Break-Even Point",
    s3Title: "3. Калькулятор проекта и альтернативных вложений",
    s3Subtitle:
      "Opportunity Cost — сравнивается только с альтернативами, основанными на активах (asset-backed benchmarks), процентные банковские депозиты не учитываются",
  },
  en: {
    heading: "Business Calculators",
    subheading:
      "Live calculators that work in UZS — drag each value and see the result in real time.",
    s1Title: "1. Added Value & Bakery Simulator",
    s1Subtitle: "Added Value",
    s2Title: "2. Break-Even Point Calculator",
    s2Subtitle: "Break-Even Point",
    s3Title: "3. Project vs. Alternative Investment Calculator",
    s3Subtitle:
      "Opportunity Cost — compared only against asset-backed benchmarks; interest-bearing bank deposits aren't included",
  },
};

export function ToolsPageContent() {
  const { language } = useLanguage();
  const c = TEXT[language];

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="mb-10 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-(--color-slate)">
          {c.heading}
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-(--color-slate)/60">{c.subheading}</p>
      </div>

      <div className="mb-10">
        <ZanjiraDivider />
      </div>

      <div className="flex flex-col gap-10">
        <section>
          <h2 className="mb-1 font-heading text-xl font-bold text-(--color-slate)">
            {c.s1Title}
          </h2>
          <p className="mb-5 text-sm text-(--color-slate)/60">{c.s1Subtitle}</p>
          <Card>
            <CalculatorTracker calculator="added_value">
              <AddedValueCalculator />
            </CalculatorTracker>
          </Card>
        </section>

        <section>
          <h2 className="mb-1 font-heading text-xl font-bold text-(--color-slate)">
            {c.s2Title}
          </h2>
          <p className="mb-5 text-sm text-(--color-slate)/60">{c.s2Subtitle}</p>
          <Card>
            <CalculatorTracker calculator="break_even">
              <BreakEvenCalculator />
            </CalculatorTracker>
          </Card>
        </section>

        <section>
          <h2 className="mb-1 font-heading text-xl font-bold text-(--color-slate)">
            {c.s3Title}
          </h2>
          <p className="mb-5 text-sm text-(--color-slate)/60">{c.s3Subtitle}</p>
          <Card>
            <CalculatorTracker calculator="opportunity_cost">
              <OpportunityCostCalculator />
            </CalculatorTracker>
          </Card>
        </section>
      </div>
    </div>
  );
}
