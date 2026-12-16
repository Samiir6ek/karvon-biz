import { AddedValueCalculator } from "@/components/calculators/AddedValueCalculator";
import { BusinessModelSimulator } from "@/components/calculators/BusinessModelSimulator";
import { MvpRiskCalculator } from "@/components/calculators/MvpRiskCalculator";
import { StakeholderBalanceSimulator } from "@/components/calculators/StakeholderBalanceSimulator";
import { LegalStructureWizard } from "@/components/calculators/LegalStructureWizard";
import { CashSurvivalSimulator } from "@/components/calculators/CashSurvivalSimulator";
import { BreakEvenPointCalculator } from "@/components/calculators/BreakEvenPointCalculator";
import { CompanyXraySimulator } from "@/components/calculators/CompanyXraySimulator";
import { GrowthEngineSimulator } from "@/components/calculators/GrowthEngineSimulator";
import { OpportunityCostLessonCalculator } from "@/components/calculators/OpportunityCostLessonCalculator";
import { PedSimulator } from "@/components/calculators/PedSimulator";
import { PricingStrategySelector } from "@/components/calculators/PricingStrategySelector";
import { ChannelMarginComparator } from "@/components/calculators/ChannelMarginComparator";
import { LtvCacCalculator } from "@/components/calculators/LtvCacCalculator";
import { BcgMatrixSimulator } from "@/components/calculators/BcgMatrixSimulator";
import { BottleneckSimulator } from "@/components/calculators/BottleneckSimulator";
import { InventoryCashCalculator } from "@/components/calculators/InventoryCashCalculator";
import { DefectCostCalculator } from "@/components/calculators/DefectCostCalculator";
import { HierarchySpeedSimulator } from "@/components/calculators/HierarchySpeedSimulator";
import { MotivationDiagnosisSimulator } from "@/components/calculators/MotivationDiagnosisSimulator";
import { FiveForcesScorer } from "@/components/calculators/FiveForcesScorer";
import { MoatChecklist } from "@/components/calculators/MoatChecklist";
import { DecisionTreeCalculator } from "@/components/calculators/DecisionTreeCalculator";
import { FxStressTest } from "@/components/calculators/FxStressTest";
import { CeoTurnaroundSimulator } from "@/components/calculators/CeoTurnaroundSimulator";
import type { SandboxConfig } from "@/content/lessons/schema";

export function LessonSandbox({ sandbox }: { sandbox: SandboxConfig }) {
  switch (sandbox.type) {
    case "added-value":
      return (
        <AddedValueCalculator defaults={sandbox.defaults} ranges={sandbox.ranges} />
      );
    case "business-model":
      return <BusinessModelSimulator />;
    case "mvp-risk":
      return <MvpRiskCalculator />;
    case "stakeholder-balance":
      return <StakeholderBalanceSimulator />;
    case "legal-structure":
      return <LegalStructureWizard />;
    case "cash-survival":
      return <CashSurvivalSimulator />;
    case "break-even-point":
      return <BreakEvenPointCalculator />;
    case "company-xray":
      return <CompanyXraySimulator />;
    case "growth-engine":
      return <GrowthEngineSimulator />;
    case "opportunity-cost":
      return <OpportunityCostLessonCalculator />;
    case "ped-simulator":
      return <PedSimulator />;
    case "pricing-strategy":
      return <PricingStrategySelector />;
    case "channel-margin":
      return <ChannelMarginComparator />;
    case "ltv-cac":
      return <LtvCacCalculator />;
    case "bcg-matrix":
      return <BcgMatrixSimulator />;
    case "bottleneck":
      return <BottleneckSimulator />;
    case "inventory-cash":
      return <InventoryCashCalculator />;
    case "defect-cost":
      return <DefectCostCalculator />;
    case "hierarchy-speed":
      return <HierarchySpeedSimulator />;
    case "motivation-diagnosis":
      return <MotivationDiagnosisSimulator />;
    case "five-forces":
      return <FiveForcesScorer />;
    case "moat-checklist":
      return <MoatChecklist />;
    case "decision-tree":
      return <DecisionTreeCalculator />;
    case "fx-stress-test":
      return <FxStressTest />;
    case "ceo-turnaround":
      return <CeoTurnaroundSimulator />;
    default:
      return null;
  }
}
