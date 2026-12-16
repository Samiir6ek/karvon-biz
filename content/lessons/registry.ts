import addedValue from "./1-bekat/added-value.json";
import businessModels from "./1-bekat/business-models.json";
import customerDiscovery from "./1-bekat/customer-discovery.json";
import stakeholdersObjectives from "./1-bekat/stakeholders-objectives.json";
import legalStructures from "./1-bekat/legal-structures.json";
import cashFlowVsProfit from "./2-bekat/cash-flow-vs-profit.json";
import breakEvenPoint from "./2-bekat/break-even-point.json";
import readingFinancialStatements from "./2-bekat/reading-financial-statements.json";
import vanityVsActionableMetrics from "./2-bekat/vanity-vs-actionable-metrics.json";
import sourcesOfFinance from "./2-bekat/sources-of-finance.json";
import marketResearchPed from "./3-bekat/market-research-ped.json";
import pricingStrategy from "./3-bekat/pricing-strategy.json";
import distributionChannels from "./3-bekat/distribution-channels.json";
import productMarketFit from "./3-bekat/product-market-fit.json";
import productLifeCycle from "./3-bekat/product-life-cycle.json";
import operationsBottlenecks from "./4-bekat/operations-bottlenecks.json";
import inventoryJit from "./4-bekat/inventory-jit.json";
import qualityManagement from "./4-bekat/quality-management.json";
import organisationalStructure from "./4-bekat/organisational-structure.json";
import motivationTheory from "./4-bekat/motivation-theory.json";
import fiveForcesSwot from "./5-bekat/five-forces-swot.json";
import competitiveMoats from "./5-bekat/competitive-moats.json";
import ansoffMatrix from "./5-bekat/ansoff-matrix.json";
import pestleAnalysis from "./5-bekat/pestle-analysis.json";
import ceoCapstone from "./5-bekat/ceo-capstone.json";
import type { LessonContent } from "./schema";

export type { LessonContent } from "./schema";

const registry: Record<string, LessonContent> = {
  "1.1": addedValue as LessonContent,
  "1.2": businessModels as LessonContent,
  "1.3": customerDiscovery as LessonContent,
  "1.4": stakeholdersObjectives as LessonContent,
  "1.5": legalStructures as LessonContent,
  "2.1": cashFlowVsProfit as LessonContent,
  "2.2": breakEvenPoint as LessonContent,
  "2.3": readingFinancialStatements as LessonContent,
  "2.4": vanityVsActionableMetrics as LessonContent,
  "2.5": sourcesOfFinance as LessonContent,
  "3.1": marketResearchPed as LessonContent,
  "3.2": pricingStrategy as LessonContent,
  "3.3": distributionChannels as LessonContent,
  "3.4": productMarketFit as LessonContent,
  "3.5": productLifeCycle as LessonContent,
  "4.1": operationsBottlenecks as LessonContent,
  "4.2": inventoryJit as LessonContent,
  "4.3": qualityManagement as LessonContent,
  "4.4": organisationalStructure as LessonContent,
  "4.5": motivationTheory as LessonContent,
  "5.1": fiveForcesSwot as LessonContent,
  "5.2": competitiveMoats as LessonContent,
  "5.3": ansoffMatrix as LessonContent,
  "5.4": pestleAnalysis as LessonContent,
  "5.5": ceoCapstone as LessonContent,
};

export function getLessonContent(lessonId: string): LessonContent | undefined {
  return registry[lessonId];
}
