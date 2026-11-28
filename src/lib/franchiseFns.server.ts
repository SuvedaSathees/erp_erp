import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "franchise";

const DEFAULT_RECORD: any = {
  franchiseId: "",
  formCode: "",
  franchiseProject: "",
  franchiseNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  franchiseModel: "",
  franchiseDevManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  expansionObjective: "",
  franchiseType: "",
  targetIndustry: [],
  geographicCoverage: [],
  businessModelRef: "",
  lifecycleStage: "",
  priority: "Medium",
  franchiseFormat: "",
  royaltyPercentage: 0,
  franchiseInvestment: 0,
  marketingContribution: 0,
  franchiseFee: 0,
  franchiseAgreementTerm: 0,
  modelReadinessScore: 0,
  partnerEligibilityCriteria: "",
  dueDiligenceStatus: false,
  targetFranchisees: 0,
  backgroundVerification: false,
  qualificationProcess: "",
  franchiseTrainingProgram: "",
  partnerReadinessScore: 0,
  revenueModelRef: "",
  revenueForecast: 0,
  pricingStrategyRef: "",
  roiForFranchisee: 0,
  revenueSharingModel: "",
  breakevenPeriodMonths: 0,
  commercialScore: 0,
  siteSelectionCompleted: false,
  supplyChainConnected: false,
  infrastructureReady: false,
  operationsManualAvailable: false,
  equipmentInstalled: false,
  inventoryReady: false,
  operationalReadinessScore: 0,
  franchiseAgreementFile: "",
  insuranceCoverage: false,
  ndaSigned: false,
  riskAssessment: "",
  trademarkLicense: false,
  regulatoryCompliance: false,
  complianceScore: 0,
  monthlyRevenueTarget: 0,
  slaCompliance: 0,
  monthlySalesTarget: 0,
  operationalEfficiencyScore: 0,
  customerSatisfactionScore: 0,
  performanceScore: 0,
  totalInvestment: 0,
  paybackPeriod: 0,
  irr: 0,
  fundingSource: "",
  npv: 0,
  financeScore: 0,
  marketOpportunityScore: "",
  riskPrediction: "",
  franchiseSuccessProbability: "",
  siteRecommendation: "",
  revenuePotentialScore: "",
  aiIntelligenceScore: 0,
  recommendation: "",
  approvals: [{ role: "Executive Sponsor", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CFO", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Head", user: "", status: "Pending", date: "", comments: "" }, { role: "Operations Head", user: "", status: "Pending", date: "", comments: "" }, { role: "Marketing Head", user: "", status: "Pending", date: "", comments: "" }, { role: "Board Member", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.franchiseProject ?? "",
    ownerName: record.franchiseDevManager ?? "",
    recordCode: record.id ?? record.franchiseId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getFranchiseFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveFranchiseDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitFranchiseFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewFranchiseFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const c = await getOrDefault();
    c.approvalDecision = data.decision;
    c.reviewComments = data.comments ?? "";
    c.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : c.workflowStatus;
    return await saveRecord(c);
  });
