import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "business-scaling";

const DEFAULT_RECORD: any = {
  scalingId: "",
  formCode: "",
  scalingProject: "",
  scalingNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  scalingManager: "",
  strategicPlan: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  scalingObjective: "",
  growthStrategy: "",
  targetRevenue: 0,
  targetMarkets: [],
  scalingTimeline: "",
  businessLifecycleStage: "",
  strategicPriority: "",
  overallGrowthTarget: 0,
  newProducts: 0,
  newMarkets: 0,
  newCountries: 0,
  newBusinessUnits: 0,
  expansionModel: "",
  partnershipStrategy: "",
  expansionReadinessScore: 0,
  manufacturingCapacity: 0,
  productionExpansion: "",
  warehouseExpansion: "",
  supplyChainReadinessScore: 0,
  erpReadinessScore: 0,
  processAutomation: 0,
  operationalReadinessScore: 0,
  currentRevenue: 0,
  ebitdaTarget: 0,
  capitalRequirement: 0,
  fundingSource: "",
  roiProjection: 0,
  financialReadinessScore: 0,
  salesChannels: [],
  franchiseExpansion: 0,
  dealerExpansion: 0,
  distributorExpansion: 0,
  marketingBudget: 0,
  customerAcquisitionTarget: 0,
  commercialReadinessScore: 0,
  currentEmployees: 0,
  targetEmployees: 0,
  leadershipHiring: 0,
  organizationalStructure: "",
  skillDevelopmentPlan: "",
  hrReadinessScore: 0,
  organizationalReadinessScore: 0,
  erpExpansion: false,
  crmExpansion: false,
  aiIntegration: false,
  cloudInfrastructure: "",
  cybersecurityReadiness: 0,
  digitalTransformationLevel: "",
  technologyReadinessScore: 0,
  businessRisk: "",
  financialRisk: "",
  operationalRisk: "",
  complianceStatus: false,
  corporateGovernance: false,
  riskMitigationPlan: "",
  governanceScore: 0,
  aiGrowthPrediction: "",
  aiExpansionRecommendation: "",
  aiInvestmentRecommendation: "",
  aiResourceOptimization: "",
  aiRiskPrediction: "",
  aiScalingStrategy: "",
  aiScalingScore: 0,
  recommendation: "",
  approvals: [{ role: "Scaling Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CFO", user: "", status: "Pending", date: "", comments: "" }, { role: "CHRO", user: "", status: "Pending", date: "", comments: "" }, { role: "CTO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }, { role: "Board of Directors", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.scalingProject ?? "",
    ownerName: record.scalingManager ?? "Rahul Sharma",
    recordCode: record.id ?? record.scalingId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getBusinessScalingFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveBusinessScalingDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitBusinessScalingFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewBusinessScalingFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const c = await getOrDefault();
    c.approvalDecision = data.decision;
    c.reviewComments = data.comments ?? "";
    c.workflowStatus =
      data.decision === "approved"
        ? "Approved"
        : data.decision === "rejected"
          ? "Rejected"
          : c.workflowStatus;
    return await saveRecord(c);
  });
