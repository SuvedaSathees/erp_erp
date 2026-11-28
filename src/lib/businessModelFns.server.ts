import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "business-model";

const DEFAULT_RECORD: any = {
  businessModelId: "",
  formCode: "",
  title: "",
  number: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  productService: "",
  owner: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessVision: "",
  businessObjective: "",
  category: "",
  type: "",
  industry: "",
  lifecycleStage: "",
  priority: "Medium",
  projectStatus: "",
  customerProblem: "",
  proposedSolution: "",
  uvp: "",
  competitiveAdvantage: "",
  customerBenefits: "",
  innovationScore: 0,
  uvpStrengthScore: 0,
  customerSegments: [],
  icp: "",
  targetMarket: "",
  tam: 0,
  sam: 0,
  som: 0,
  marketReadinessScore: 0,
  revenueStreams: [],
  pricingStrategy: "",
  pricingModel: "",
  grossMargin: 0,
  clv: 0,
  cac: 0,
  revenueScore: 0,
  fixedCosts: 0,
  variableCosts: 0,
  opex: 0,
  capex: 0,
  profitabilityScore: 0,
  keyActivities: "",
  keyResources: "",
  keyPartners: "",
  channels: [],
  relationshipModel: "",
  operationalReadiness: 0,
  expansionStrategy: "",
  geoExpansion: [],
  franchiseModel: false,
  platformModel: false,
  digitalTransformation: false,
  scalabilityIndex: 0,
  growthReadinessScore: 0,
  risks: "",
  riskMitigation: "",
  compliance: [],
  esg: "",
  ip: [],
  riskScore: 0,
  aiPerformanceInsights: "",
  aiRevenuePrediction: "",
  aiMarketOpportunity: "",
  aiPricingRecommendation: "",
  aiRiskPrediction: "",
  aiGrowthSuggestions: "",
  aiHealthScore: 0,
  marketScore: 0,
  scalabilityScore: 0,
  recommendation: "",
  approvals: [{ role: "BD Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Marketing Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Sales Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Strategy Head", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }, { role: "Board Approval", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.title ?? "",
    ownerName: record.owner ?? "",
    recordCode: record.id ?? record.businessModelId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getBusinessModelFn = createServerFn({ method: "GET" }).handler(async () => await getOrDefault());

export const saveBusinessModelDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    return await saveRecord({ ...current, ...data.input });
  });

export const submitBusinessModelFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const current = await getOrDefault();
    current.workflowStatus = "Under Review";
    return await saveRecord(current);
  });

export const reviewBusinessModelFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    current.approvalDecision = data.decision;
    current.reviewComments = data.comments ?? "";
    current.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : current.workflowStatus;
    return await saveRecord(current);
  });
