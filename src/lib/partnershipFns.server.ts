import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "partnership";

const DEFAULT_RECORD: any = {
  partnershipId: "",
  formCode: "",
  partnershipProject: "",
  partnershipNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  partnerOrganization: "",
  partnershipManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  partnershipObjective: "",
  partnershipType: "",
  industry: "",
  geographicCoverage: [],
  strategicPriority: "",
  lifecycleStage: "",
  priority: "Medium",
  organizationName: "",
  organizationType: "",
  businessDomain: [],
  yearsInBusiness: 0,
  annualRevenue: 0,
  employeeStrength: 0,
  globalPresence: [],
  partnerCapabilityScore: 0,
  strategicFit: "",
  technologyCapability: "",
  commercialCapability: "",
  operationalCapability: "",
  innovationCapability: "",
  esgCompliance: "",
  dueDiligenceStatus: false,
  evaluationScore: 0,
  partnershipModel: "",
  revenueSharingModel: "",
  commercialTerms: "",
  investmentCommitment: 0,
  ndaSigned: false,
  mouAgreementFile: "",
  legalReviewStatus: false,
  commercialScore: 0,
  integrationPlan: "",
  resourceAllocation: "",
  jointProjectPlan: "",
  slaDefined: false,
  kpiAgreement: false,
  governanceCommittee: [],
  operationalReadinessScore: 0,
  strategicRisks: "",
  commercialRisks: "",
  operationalRisks: "",
  legalRisks: "",
  riskMitigationPlan: "",
  complianceStatus: false,
  riskScore: 0,
  revenueContribution: 0,
  businessGrowth: 0,
  projectSuccessRate: 0,
  slaAchievement: 0,
  partnerSatisfaction: 0,
  strategicValueScore: 0,
  performanceScore: 0,
  aiPartnerSuitability: "",
  aiSynergyAnalysis: "",
  aiRiskPrediction: "",
  aiRevenueOpportunity: "",
  aiCollaborationRecommendation: "",
  aiExpansionStrategy: "",
  aiPartnershipScore: 0,
  recommendation: "",
  approvals: [{ role: "Partnership Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "BD Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Operations Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Strategy Head", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.partnershipProject ?? "",
    ownerName: record.partnershipManager ?? "",
    recordCode: record.id ?? record.partnershipId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getPartnershipFn = createServerFn({ method: "GET" }).handler(async () => await getOrDefault());

export const savePartnershipDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    return await saveRecord({ ...current, ...data.input });
  });

export const submitPartnershipFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const current = await getOrDefault();
    current.workflowStatus = "Under Review";
    return await saveRecord(current);
  });

export const reviewPartnershipFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    current.approvalDecision = data.decision;
    current.reviewComments = data.comments ?? "";
    current.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : current.workflowStatus;
    return await saveRecord(current);
  });
