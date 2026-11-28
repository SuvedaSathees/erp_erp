import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "go-to-market";

const DEFAULT_RECORD: any = {
  gtmId: "",
  formCode: "",
  gtmProject: "",
  gtmNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  productService: "",
  productVersion: "",
  businessUnit: "",
  gtmManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  launchObjective: "",
  productCategory: "",
  targetIndustry: [],
  geographicMarket: [],
  launchType: "",
  lifecycleStage: "",
  priority: "Medium",
  customerSegments: [],
  icp: "",
  buyerPersona: "",
  customerPainPoints: "",
  customerBuyingJourney: "",
  customerAcquisitionStrategy: "",
  marketReadinessScore: 0,
  valuePropRef: "",
  usp: "",
  brandPositioning: "",
  keyMessaging: "",
  elevatorPitch: "",
  competitiveDifferentiation: "",
  messagingScore: 0,
  salesModel: "",
  salesChannels: [],
  channelPartners: "",
  salesTargets: 0,
  leadGenStrategy: "",
  salesEnablementAsset: "",
  salesReadinessScore: 0,
  marketingChannels: [],
  campaignStrategy: "",
  digitalMarketingPlan: "",
  prStrategy: "",
  contentMarketingPlan: "",
  marketingBudget: 0,
  marketingReadinessScore: 0,
  pricingStrategy: "",
  revenueForecast: 0,
  grossMargin: 0,
  breakevenTimeline: 0,
  revenueModel: "",
  financialRiskAssessment: "",
  commercialScore: 0,
  productReadiness: false,
  manufacturingReadiness: false,
  inventoryReadiness: false,
  salesTeamReady: false,
  marketingAssetsReady: false,
  customerSupportReady: false,
  launchReadinessScore: 0,
  aiMarketOpportunity: "",
  aiDemandForecast: "",
  aiPricingRecommendation: "",
  aiCampaignOptimization: "",
  aiRevenuePrediction: "",
  aiGtmRecommendations: "",
  aiGtmScore: 0,
  recommendation: "",
  approvals: [{ role: "BD Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Marketing Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Sales Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Product Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Operations Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.gtmProject ?? "",
    ownerName: record.gtmManager ?? "",
    recordCode: record.id ?? record.gtmId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getGoToMarketFn = createServerFn({ method: "GET" }).handler(async () => await getOrDefault());

export const saveGoToMarketDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    return await saveRecord({ ...current, ...data.input });
  });

export const submitGoToMarketFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const current = await getOrDefault();
    current.workflowStatus = "Under Review";
    return await saveRecord(current);
  });

export const reviewGoToMarketFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    current.approvalDecision = data.decision;
    current.reviewComments = data.comments ?? "";
    current.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : current.workflowStatus;
    return await saveRecord(current);
  });
