import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "revenue-model";

const DEFAULT_RECORD: any = {
  revenueModelId: "",
  formCode: "",
  revenueModelName: "",
  revenueModelNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  productService: "",
  revenueManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  revenueObjective: "",
  businessModelRef: "",
  pricingStrategyRef: "",
  targetMarket: [],
  revenueModelType: "",
  lifecycleStage: "",
  priority: "Medium",
  primaryRevenueStream: "",
  secondaryRevenueStreams: [],
  oneTimeRevenue: 0,
  recurringRevenue: 0,
  transactionRevenue: 0,
  serviceRevenue: 0,
  licensingRevenue: 0,
  revenueDiversificationScore: 0,
  customerSegment: "",
  clv: 0,
  cac: 0,
  cacLtvRatio: "",
  arpu: 0,
  retentionRate: 0,
  churnRate: 0,
  monetizationScore: 0,
  annualRevenueForecast: 0,
  mrr: 0,
  arr: 0,
  grossMargin: 0,
  ebitdaMargin: 0,
  breakevenTimeline: 0,
  roi: 0,
  financialHealthScore: 0,
  directSalesRevenue: 0,
  dealerRevenue: 0,
  franchiseRevenue: 0,
  marketplaceRevenue: 0,
  subscriptionRevenue: 0,
  digitalPlatformRevenue: 0,
  channelPerformanceScore: 0,
  revenueRisks: "",
  customerDependencyRisk: "",
  marketRisks: "",
  regulatoryRisks: "",
  sustainabilityPlan: "",
  riskScore: 0,
  aiRevenueForecast: "",
  aiCustomerProfitability: "",
  aiPricingOptimization: "",
  aiRevenueOpportunity: "",
  aiChurnPrediction: "",
  aiGrowthRecommendations: "",
  aiRevenueScore: 0,
  recommendation: "",
  approvals: [{ role: "Revenue Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Sales Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Marketing Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "BD Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Strategy Head", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.revenueModelName ?? "",
    ownerName: record.revenueManager ?? "",
    recordCode: record.id ?? record.revenueModelId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getRevenueModelFn = createServerFn({ method: "GET" }).handler(async () => await getOrDefault());

export const saveRevenueModelDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    return await saveRecord({ ...current, ...data.input });
  });

export const submitRevenueModelFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const current = await getOrDefault();
    current.workflowStatus = "Under Review";
    return await saveRecord(current);
  });

export const reviewRevenueModelFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    current.approvalDecision = data.decision;
    current.reviewComments = data.comments ?? "";
    current.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : current.workflowStatus;
    return await saveRecord(current);
  });
