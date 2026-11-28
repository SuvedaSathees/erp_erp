import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "pricing-strategy";

const DEFAULT_RECORD: any = {
  pricingId: "",
  formCode: "",
  pricingProject: "",
  pricingNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  productService: "",
  productVersion: "",
  businessUnit: "",
  pricingManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  pricingObjective: "",
  productCategory: "",
  marketSegment: [],
  geographicMarket: [],
  pricingStrategyType: "",
  lifecycleStage: "",
  priority: "Medium",
  materialCost: 0,
  manufacturingCost: 0,
  logisticsCost: 0,
  marketingCost: 0,
  salesCost: 0,
  overheadCost: 0,
  totalCost: 0,
  targetMargin: 0,
  breakevenPrice: 0,
  costCompetitivenessScore: 0,
  marketAveragePrice: 0,
  lowestCompetitorPrice: 0,
  highestCompetitorPrice: 0,
  competitorPricingMatrixFile: "",
  customerWillingnessToPay: 0,
  priceElasticity: "",
  competitivePricingScore: 0,
  revenueModel: "",
  pricingMethod: "",
  sellingPrice: 0,
  discountPolicy: "",
  promotionalPricing: "",
  channelPricing: "",
  franchiseDealerPricing: "",
  pricingReadinessScore: 0,
  revenueForecast: 0,
  grossMargin: 0,
  netMargin: 0,
  roi: 0,
  contributionMargin: 0,
  paybackPeriod: 0,
  financialScore: 0,
  pricingRisks: "",
  competitiveRisks: "",
  regulatoryRisks: "",
  customerAcceptanceRisk: "",
  mitigationPlan: "",
  riskScore: 0,
  aiPriceOptimization: "",
  aiDemandForecast: "",
  aiElasticityAnalysis: "",
  aiRevenuePrediction: "",
  aiDiscountRecommendation: "",
  aiCompetitiveInsights: "",
  aiPricingScore: 0,
  recommendation: "",
  approvals: [{ role: "Pricing Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Sales Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Marketing Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Product Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "BD Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
  userDecision: "",
  userReviewComments: "",
  userApprovalDate: "",
  attachments: [],
  activityHistory: [],
};

async function getOrDefault(): Promise<any> {
  const result = await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } });
  return (withDefaults(DEFAULT_RECORD, result) as any) ?? DEFAULT_RECORD;
}

async function saveRecord(record: any): Promise<any> {
  const r = {
    ...record,
    projectName: record.pricingProject ?? "",
    ownerName: record.pricingManager ?? "",
    recordCode: record.id ?? record.pricingId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getPricingStrategyFn = createServerFn({ method: "GET" }).handler(async () => {
  return await getOrDefault();
});

export const savePricingStrategyDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    return await saveRecord({ ...current, ...data.input });
  });

export const submitPricingStrategyFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const current = await getOrDefault();
    current.workflowStatus = "Under Review";
    return await saveRecord(current);
  });

export const reviewPricingStrategyFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    current.approvalDecision = data.decision;
    current.reviewComments = data.comments ?? "";
    current.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : current.workflowStatus;
    return await saveRecord(current);
  });
