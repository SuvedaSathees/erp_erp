import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "sales-channel";

const DEFAULT_RECORD: any = {
  salesChannelId: "",
  formCode: "",
  salesChannelName: "",
  salesChannelNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  productService: "",
  channelManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  salesObjective: "",
  targetMarket: [],
  geographicCoverage: [],
  channelType: "",
  salesStrategyRef: "",
  lifecycleStage: "",
  priority: "Medium",
  salesModel: "",
  distributionModel: "",
  channelPartnerType: "",
  targetPartners: 0,
  coverageArea: [],
  salesTerritory: [],
  channelCapacityScore: 0,
  partnerQualificationCriteria: "",
  partnerOnboardingProcess: "",
  certificationRequirement: "",
  trainingProgram: "",
  incentiveProgram: "",
  slaAgreementFile: "",
  partnerReadinessScore: 0,
  pricingStrategyRef: "",
  marginStructure: 0,
  commissionStructure: 0,
  salesTarget: 0,
  revenueForecast: 0,
  paymentTerms: "",
  commercialScore: 0,
  inventorySupport: false,
  deliveryModel: "",
  afterSalesSupport: false,
  warrantySupport: false,
  reverseLogistics: false,
  serviceCoverage: [],
  operationsReadinessScore: 0,
  leadConversionRate: 0,
  salesGrowth: 0,
  partnerPerformance: 0,
  customerSatisfaction: 0,
  marketCoverage: 0,
  channelProfitability: 0,
  performanceScore: 0,
  aiChannelOptimization: "",
  aiTerritoryPlanning: "",
  aiRevenuePrediction: "",
  aiPartnerRecommendation: "",
  aiSalesOpportunity: "",
  aiRiskAssessment: "",
  aiSalesIntelligenceScore: 0,
  recommendation: "",
  approvals: [{ role: "Channel Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Sales Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Marketing Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Operations Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "BD Head", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.salesChannelName ?? "",
    ownerName: record.channelManager ?? "",
    recordCode: record.id ?? record.salesChannelId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getSalesChannelFn = createServerFn({ method: "GET" }).handler(async () => await getOrDefault());

export const saveSalesChannelDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    return await saveRecord({ ...current, ...data.input });
  });

export const submitSalesChannelFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const current = await getOrDefault();
    current.workflowStatus = "Under Review";
    return await saveRecord(current);
  });

export const reviewSalesChannelFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    current.approvalDecision = data.decision;
    current.reviewComments = data.comments ?? "";
    current.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : current.workflowStatus;
    return await saveRecord(current);
  });
