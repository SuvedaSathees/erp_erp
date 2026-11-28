import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "corporate-strategy";

const DEFAULT_RECORD: any = {
  strategyId: "",
  formCode: "",
  strategyProject: "",
  strategyNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  strategyOwner: "",
  strategicPlanningCycle: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  corporateVision: "",
  corporateMission: "",
  coreValues: [],
  strategicThemes: [],
  planningHorizon: "",
  businessLifecycleStage: "",
  strategicPriority: "",
  corporatePurpose: "",
  swotAnalysis: "",
  pestleAnalysis: "",
  portersFiveForces: "",
  competitivePosition: "",
  industryGrowthRate: 0,
  marketLeadershipGoal: "",
  strategicAssessmentScore: 0,
  revenueTarget: 0,
  profitabilityTarget: 0,
  marketShareTarget: 0,
  customerGrowthTarget: 0,
  innovationTarget: 0,
  esgTarget: "",
  strategicObjectiveScore: 0,
  initiatives: [],
  businessUnits: [],
  productPortfolio: "",
  investmentPriority: "",
  portfolioRisk: "",
  portfolioRoi: 0,
  resourceAllocation: 0,
  portfolioHealthScore: 0,
  revenueProjection: 0,
  ebitdaTarget: 0,
  capitalAllocation: 0,
  investmentRequirement: 0,
  fundingStrategy: "",
  shareholderValueTarget: 0,
  financialStrategyScore: 0,
  leadershipStrategy: "",
  workforcePlan: "",
  digitalTransformationStrategy: "",
  innovationRoadmap: "",
  organizationalReadiness: 0,
  capabilityMaturity: "",
  capabilityScore: 0,
  strategicRisks: "",
  enterpriseRiskRating: "",
  governanceFramework: "",
  complianceStatus: false,
  boardOversight: false,
  riskMitigationPlan: "",
  governanceScore: 0,
  aiStrategicInsights: "",
  aiMarketForecast: "",
  aiCompetitiveIntelligence: "",
  aiInvestmentRecommendation: "",
  aiResourceOptimization: "",
  aiStrategicRiskPrediction: "",
  aiStrategyScore: 0,
  recommendation: "",
  approvals: [{ role: "CSO", user: "", status: "Pending", date: "", comments: "" }, { role: "CFO", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CHRO", user: "", status: "Pending", date: "", comments: "" }, { role: "CTO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }, { role: "Board of Directors", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.strategyProject ?? "",
    ownerName: record.strategyOwner ?? "Rahul Sharma",
    recordCode: record.id ?? record.strategyId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getCorporateStrategyFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveCorporateStrategyDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitCorporateStrategyFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewCorporateStrategyFn = createServerFn({ method: "POST" })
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
