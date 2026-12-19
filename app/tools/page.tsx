import { Card } from "@/components/ui/Card";
import { ZanjiraDivider } from "@/components/UzbekPatterns";
import { AddedValueCalculator } from "@/components/calculators/AddedValueCalculator";
import { BreakEvenCalculator } from "@/components/calculators/BreakEvenCalculator";
import { OpportunityCostCalculator } from "@/components/calculators/OpportunityCostCalculator";
import { CalculatorTracker } from "@/components/analytics/CalculatorTracker";

export const metadata = {
  title: "Kalkulyatorlar | Karvon",
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="mb-10 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-(--color-slate)">
          Biznes Kalkulyatorlari
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-(--color-slate)/60">
          UZS&apos;da ishlaydigan jonli kalkulyatorlar — har bir qiymatni
          sirpantirib real vaqtda natijani ko&apos;ring.
        </p>
      </div>

      <div className="mb-10">
        <ZanjiraDivider />
      </div>

      <div className="flex flex-col gap-10">
        <section>
          <h2 className="mb-1 font-heading text-xl font-bold text-(--color-slate)">
            1. Qo‘shilgan Qiymat &amp; Qandolatxona Simulyatori
          </h2>
          <p className="mb-5 text-sm text-(--color-slate)/60">Added Value</p>
          <Card>
            <CalculatorTracker calculator="added_value">
              <AddedValueCalculator />
            </CalculatorTracker>
          </Card>
        </section>

        <section>
          <h2 className="mb-1 font-heading text-xl font-bold text-(--color-slate)">
            2. Zararsizlik Nuqtasi Kalkulyatori
          </h2>
          <p className="mb-5 text-sm text-(--color-slate)/60">Break-Even Point</p>
          <Card>
            <CalculatorTracker calculator="break_even">
              <BreakEvenCalculator />
            </CalculatorTracker>
          </Card>
        </section>

        <section>
          <h2 className="mb-1 font-heading text-xl font-bold text-(--color-slate)">
            3. Loyiha vs. Muqobil Sarmoya Kalkulyatori
          </h2>
          <p className="mb-5 text-sm text-(--color-slate)/60">
            Opportunity Cost — faqat aktivga asoslangan muqobil variantlar
            (asset-backed benchmarks) bilan solishtiriladi, foizli bank
            depozitlari hisobga olinmaydi
          </p>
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
