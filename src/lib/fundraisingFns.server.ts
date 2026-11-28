import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "fundraising";

const DEFAULT_RECORD: any = {
  fundraisingId: "",
  formCode: "",
  fundraisingProject: "",
  fundraisingNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  fundingRound: "",
  investorRelationsRef: "",
  fundraisingManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  fundraisingObjective: "",
  fundingType: "",
  fundingStage: "",
  capitalRequired: 0,
  targetClosingDate: "",
  currency: "",
  strategicPriority: "",
  lifecycleStage: "",
  priority: "Medium",
  currentValuation: 0,
  targetValuation: 0,
  equityOffered: 0,
  preMoneyValuation: 0,
  postMoneyValuation: 0,
  runwayExtension: 0,
  fundUtilizationPlan: "",
  capitalPlanningScore: 0,
  investorCategory: "",
  targetInvestors: [],
  ticketSize: 0,
  industryFocus: [],
  geographicFocus: [],
  investorShortlist: "",
  investorReadinessScore: 0,
  pitchDeckReady: false,
  financialModelReady: false,
  dataRoomReady: false,
  investorMeetings: 0,
  investorPitchesCompleted: 0,
  loisReceived: 0,
  activeNegotiations: 0,
  executionScore: 0,
  financialDueDiligence: false,
  legalDueDiligence: false,
  technicalDueDiligence: false,
  commercialDueDiligence: false,
  ipDueDiligence: false,
  complianceStatus: false,
  dueDiligenceScore: 0,
  leadInvestor: "",
  proposedInvestment: 0,
  valuationAgreed: 0,
  equityAgreed: 0,
  termSheetStatus: "",
  spaStatus: "",
  closingProbability: 0,
  negotiationScore: 0,
  boardApproval: false,
  shareholderApproval: false,
  rocCompliance: false,
  femaCompliance: false,
  sebiCompliance: false,
  companySecretarialReview: false,
  governanceScore: 0,
  aiInvestorMatching: "",
  aiValuationBenchmark: "",
  aiFundingProbability: "",
  aiRiskAnalysis: "",
  aiNegotiationRecommendation: "",
  aiFundUtilizationOptimization: "",
  aiFundraisingScore: 0,
  recommendation: "",
  approvals: [{ role: "Fundraising Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "CFO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }, { role: "Company Secretary", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Head", user: "", status: "Pending", date: "", comments: "" }, { role: "Board of Directors", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.fundraisingProject ?? "",
    ownerName: record.fundraisingManager ?? "Rahul Sharma",
    recordCode: record.id ?? record.fundraisingId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getFundraisingFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveFundraisingDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitFundraisingFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewFundraisingFn = createServerFn({ method: "POST" })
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
