import { GlossaryExplorer } from "@/components/GlossaryExplorer";
import { ZanjiraDivider } from "@/components/UzbekPatterns";

export const metadata = {
  title: "Lug‘at | Karvon",
};

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <div className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-(--color-slate)">
          Biznes Lug‘ati
        </h1>
        <p className="mx-auto mt-2 max-w-md text-(--color-slate)/60">
          Ingliz tilidagi Cambridge/IB atamalari — o‘zbek tilidagi tushuntirish
          va rasmiy ta&apos;rif bilan.
        </p>
      </div>
      <div className="mb-8">
        <ZanjiraDivider />
      </div>
      <GlossaryExplorer />
    </div>
  );
}
