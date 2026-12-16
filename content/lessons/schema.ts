export type LessonTable = {
  headers: string[];
  rows: string[][];
};

export type LessonSection = {
  heading: string;
  paragraphs?: string[];
  table?: LessonTable;
  note?: string;
};

export type SandboxConfig =
  | {
      type: "added-value";
      defaults?: { inputCost: number; packaging: number; sellingPrice: number };
      ranges?: {
        inputCost: { min: number; max: number; step: number };
        packaging: { min: number; max: number; step: number };
        sellingPrice: { min: number; max: number; step: number };
      };
    }
  | { type: "business-model" }
  | { type: "mvp-risk" }
  | { type: "stakeholder-balance" }
  | { type: "legal-structure" }
  | { type: "cash-survival" }
  | { type: "break-even-point" }
  | { type: "company-xray" }
  | { type: "growth-engine" }
  | { type: "opportunity-cost" }
  | { type: "ped-simulator" }
  | { type: "pricing-strategy" }
  | { type: "channel-margin" }
  | { type: "ltv-cac" }
  | { type: "bcg-matrix" }
  | { type: "bottleneck" }
  | { type: "inventory-cash" }
  | { type: "defect-cost" }
  | { type: "hierarchy-speed" }
  | { type: "motivation-diagnosis" }
  | { type: "five-forces" }
  | { type: "moat-checklist" }
  | { type: "decision-tree" }
  | { type: "fx-stress-test" }
  | { type: "ceo-turnaround" };

export type LessonContent = {
  lessonId: string;
  hook: string[];
  sections: LessonSection[];
  sandbox: SandboxConfig;
  takeaways: string[];
  proBox: {
    heading: string;
    bullets: { term: string; body: string }[];
  };
};
