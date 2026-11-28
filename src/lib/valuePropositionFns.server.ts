import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "value-proposition";

const DEFAULT_RECORD: any = {
  vpId: "",
  formCode: "",
  vpTitle: "",
  vpNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  businessModel: "",
  productService: "",
  customerSegment: "",
  businessOwner: "",
  productManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  productVision: "",
  marketOpportunity: "",
  customerPersona: "",
  industry: "",
  lifecycleStage: "",
  priority: "Medium",
  projectStatus: "",
  jobsToBeDone: "",
  painPoints: "",
  customerNeeds: "",
  existingAlternatives: "",
  customerFrustrations: "",
  customerPriority: "",
  problemSeverityScore: 0,
  proposedSolution: "",
  vpStatement: "",
  keyBenefits: "",
  differentiation: "",
  customerGains: "",
  innovationElements: "",
  valueStrengthScore: 0,
  customerValueScore: 0,
  competitors: [],
  competitiveAdvantages: "",
  usp: "",
  matrixFile: "",
  switchingBarriers: "",
  competitiveRisk: "",
  competitiveScore: 0,
  customerInterviews: 0,
  surveysCompleted: 0,
  prototypeTested: false,
  customerFeedback: "",
  pmfScore: 0,
  npsScore: 0,
  validationScore: 0,
  pricingStrategy: "",
  expectedCustomerValue: 0,
  estimatedRevenueImpact: 0,
  commercialReadinessScore: 0,
  aiCustomerInsights: "",
  aiMarketOpportunity: "",
  aiPricingRecommendation: "",
  aiAdoptionPrediction: "",
  aiValueScore: 0,
  recommendation: "",
  userReviewComments: "",
  userDecision: "",
  userApprovalDate: "",
  approvals: [{ role: "Product Manager", user: "", status: "Pending", date: "" }, { role: "Marketing Manager", user: "", status: "Pending", date: "" }, { role: "Sales Manager", user: "", status: "Pending", date: "" }, { role: "Customer Success Mgr", user: "", status: "Pending", date: "" }, { role: "Business Dev Manager", user: "", status: "Pending", date: "" }, { role: "Strategy Head", user: "", status: "Pending", date: "" }, { role: "COO", user: "", status: "Pending", date: "" }, { role: "CEO", user: "", status: "Pending", date: "" }],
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
    projectName: record.vpTitle ?? "",
    ownerName: record.businessOwner ?? record.productManager ?? "",
    recordCode: record.id ?? record.vpId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getValuePropositionFn = createServerFn({ method: "GET" }).handler(async () => {
  return await getOrDefault();
});

export const saveValuePropositionDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    return await saveRecord({ ...current, ...data.input });
  });

export const submitValuePropositionFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const current = await getOrDefault();
    current.workflowStatus = "Under Review";
    return await saveRecord(current);
  });

export const reviewValuePropositionFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    current.approvalDecision = data.decision;
    current.reviewComments = data.comments ?? "";
    current.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : current.workflowStatus;
    return await saveRecord(current);
  });
