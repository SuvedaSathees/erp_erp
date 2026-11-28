import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "investor-relations";

const DEFAULT_RECORD: any = {
  investorRelationsId: "",
  formCode: "",
  irProjectName: "",
  irNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  fundraisingRound: "",
  investorRelationsManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  fundraisingObjective: "",
  investorCategory: "",
  fundingStage: "",
  capitalRequirement: 0,
  strategicPriority: "",
  lifecycleStage: "",
  priority: "Medium",
  investorName: "",
  investorType: "",
  organization: "",
  country: "",
  industryFocus: [],
  investmentStage: "",
  ticketSize: 0,
  portfolioCompanies: 0,
  investorFitScore: 0,
  investmentThesis: "",
  strategicAlignment: "",
  marketOpportunity: "",
  financialReadiness: "",
  dueDiligenceReadiness: false,
  dataRoomAvailable: false,
  assessmentScore: 0,
  initialContactDate: "",
  followUpSchedule: "",
  meetingStatus: "",
  pitchDeckShared: false,
  ndaSigned: false,
  dataRoomAccess: false,
  engagementScore: 0,
  financialModel: "",
  valuationReport: "",
  capTable: "",
  legalDueDiligence: false,
  secretarialCompliance: false,
  regulatoryCompliance: false,
  financialReadinessScore: 0,
  proposedInvestment: 0,
  equityOffered: 0,
  valuation: 0,
  termSheetStatus: "",
  negotiationStage: "",
  expectedClosingDate: "",
  negotiationScore: 0,
  quarterlyUpdateSent: false,
  financialReportShared: false,
  boardPresentation: false,
  kpiDashboardShared: false,
  investorQueriesClosed: false,
  communicationFrequency: "",
  communicationScore: 0,
  aiInvestorMatch: "",
  aiFundingProbability: "",
  aiValuationBenchmark: "",
  aiNegotiationInsights: "",
  aiRiskAssessment: "",
  aiFundraisingRecommendation: "",
  aiInvestorScore: 0,
  recommendation: "",
  approvals: [{ role: "IR Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "CFO", user: "", status: "Pending", date: "", comments: "" }, { role: "Company Secretary", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Head", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }, { role: "Board of Directors", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.irProjectName ?? "",
    ownerName: record.investorRelationsManager ?? "",
    recordCode: record.id ?? record.investorRelationsId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getInvestorRelationsFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveInvestorRelationsDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitInvestorRelationsFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewInvestorRelationsFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const c = await getOrDefault();
    c.approvalDecision = data.decision;
    c.reviewComments = data.comments ?? "";
    c.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : c.workflowStatus;
    return await saveRecord(c);
  });
