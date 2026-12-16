"use client";

import { useState } from "react";

export function HierarchySpeedSimulator() {
  const [levels, setLevels] = useState(5);

  const approvalDays = Math.round(levels * 2.4 * 10) / 10;
  const messageIntegrity = Math.max(10, 100 - (levels - 1) * 10.5);

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-(--color-slate)/70">
        Boshqaruv pog‘onalari ko‘payganda kompaniya qancha vaqt yo‘qotadi?
      </p>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label className="text-sm font-medium text-(--color-slate)/80">
            Boshqaruv pog‘onalari soni
          </label>
          <span className="font-numeric text-sm font-bold text-(--color-teal)">
            {levels} pog‘ona
          </span>
        </div>
        <input
          type="range"
          min={2}
          max={7}
          step={1}
          value={levels}
          onChange={(e) => setLevels(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-(--color-hairline) accent-(--color-teal)"
        />
        <div className="mt-1 flex justify-between text-[11px] text-(--color-slate)/40">
          <span>2 (Flat)</span>
          <span>7 (Tall)</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-(--color-sand) p-3">
          <p className="text-xs font-semibold text-(--color-slate)/50">
            Tasdiqlash vaqti
          </p>
          <p className="font-numeric text-lg font-bold text-(--color-slate)">
            {approvalDays} ish kuni
          </p>
        </div>
        <div className="rounded-xl bg-(--color-amber)/10 p-3">
          <p className="text-xs font-semibold text-(--color-amber)">
            Xabar mazmuni saqlanishi
          </p>
          <p className="font-numeric text-lg font-bold text-(--color-amber)">
            {messageIntegrity.toFixed(0)}%
          </p>
        </div>
      </div>

      <p className="rounded-xl bg-(--color-teal)/10 p-3 text-xs text-(--color-teal)">
        Pog‘onalarni {levels} tadan {Math.max(2, levels - 2)} taga qisqartiring
        (Delayering) — qaror tezligi oshadi va ortiqcha menejerlar oyligi tejaladi!
      </p>
    </div>
  );
}
