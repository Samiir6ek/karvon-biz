"use client";

import { useState } from "react";
import { MoneySlider } from "@/components/ui/MoneySlider";
import { DonutChart } from "@/components/charts/DonutChart";
import { formatUzs } from "@/lib/format";

export function BreakEvenCalculator() {
  const [rent, setRent] = useState(6000000);
  const [salaries, setSalaries] = useState(9000000);
  const [sellingPrice, setSellingPrice] = useState(35000);
  const [variableCost, setVariableCost] = useState(15000);

  const fixedCosts = rent + salaries;
  const contribution = sellingPrice - variableCost;
  const breakEvenUnitsMonth = contribution > 0 ? Math.ceil(fixedCosts / contribution) : 0;
  const breakEvenUnitsDay = Math.ceil(breakEvenUnitsMonth / 30);
  const breakEvenRevenue = breakEvenUnitsMonth * sellingPrice;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        <MoneySlider
          label="Oylik ijara (Rent)"
          value={rent}
          min={0}
          max={30000000}
          step={500000}
          onChange={setRent}
        />
        <MoneySlider
          label="Oylik maoshlar (Fixed Salaries)"
          value={salaries}
          min={0}
          max={50000000}
          step={500000}
          onChange={setSalaries}
        />
        <MoneySlider
          label="Sotish narxi (birlik uchun)"
          value={sellingPrice}
          min={5000}
          max={150000}
          step={1000}
          onChange={setSellingPrice}
        />
        <MoneySlider
          label="O‘zgaruvchan xarajat (birlik uchun)"
          value={variableCost}
          min={1000}
          max={100000}
          step={1000}
          onChange={setVariableCost}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-(--color-teal)/10 p-3">
            <p className="text-xs font-semibold text-(--color-teal)">Oylik zararsizlik</p>
            <p className="font-numeric text-lg font-bold text-(--color-teal)">
              {formatUzs(breakEvenUnitsMonth)} dona
            </p>
          </div>
          <div className="rounded-xl bg-(--color-amber)/10 p-3">
            <p className="text-xs font-semibold text-(--color-amber)">Kunlik zararsizlik</p>
            <p className="font-numeric text-lg font-bold text-(--color-amber)">
              {formatUzs(breakEvenUnitsDay)} dona
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center rounded-xl border border-(--color-hairline) p-4">
          <DonutChart
            centerLabel={`${formatUzs(contribution || 0)} so‘m`}
            data={[
              { label: "Doimiy xarajat (Fixed)", value: fixedCosts, color: "#D97706" },
              {
                label: "Zararsizlik daromadi",
                value: Math.max(breakEvenRevenue - fixedCosts, 0),
                color: "#0E7490",
              },
            ]}
          />
        </div>

        <p className="rounded-xl bg-(--color-sand) p-3 text-xs text-(--color-slate)/70">
          {contribution <= 0
            ? "Diqqat: sotish narxi o‘zgaruvchan xarajatdan past — hech qachon zararsizlikka chiqa olmaysiz."
            : `Har bir dona sotilganda ${formatUzs(contribution)} so‘m contribution to‘planadi. Doimiy xarajatlarni qoplash uchun oyiga kamida ${formatUzs(breakEvenUnitsMonth)} dona sotishingiz kerak.`}
        </p>
      </div>
    </div>
  );
}
