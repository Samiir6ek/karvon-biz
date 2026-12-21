import { GlossaryExplorer } from "@/components/GlossaryExplorer";
import { ZanjiraDivider } from "@/components/UzbekPatterns";

export const metadata = {
  title: "Lug‘at | Karvon",
};

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <GlossaryExplorer headerDivider={<ZanjiraDivider />} />
    </div>
  );
}
