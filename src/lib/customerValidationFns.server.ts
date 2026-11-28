import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "customer-validation";

const DEFAULT_RECORD = {
  cvId: "",
  formCode: "",
  validationProject: "",
  validationNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  productService: "",
  customerSegment: "",
  validationLead: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  validationObjective: "",
  productVersion: "",
  valuePropRef: "",
  customerDiscoveryRef: "",
  validationMethod: "",
  lifecycleStage: "",
  priority: "Medium",
  targetCustomerGroup: "",
  sampleSize: 0,
  validationStartDate: "",
  validationEndDate: "",
  successCriteria: "",
  acceptanceCriteria: "",
  validationHypothesis: "",
  validationReadinessScore: 0,
  customerInterviews: 0,
  surveysCompleted: 0,
  prototypeDemos: 0,
  pilotCustomers: 0,
  customerSatisfaction: 0,
  npsScore: 0,
  customerFeedback: "",
  feedbackQualityScore: 0,
  customerProblemSolved: "",
  solutionAcceptance: "",
  willingnessToPay: 0,
  purchaseIntent: 0,
  pmfScore: 0,
  retentionProbability: 0,
  pmfReadinessScore: 0,
  pricingValidation: "",
  revenuePotential: 0,
  expectedAdoptionRate: 0,
  salesReadinessScore: 0,
  competitiveComparison: "",
  commercialRisks: "",
  commercialScore: 0,
  pilotProgram: "",
  pilotStartDate: "",
  pilotEndDate: "",
  pilotResults: "",
  customerSuccessStories: "",
  lessonsLearned: "",
  pilotSuccessScore: 0,
  aiCustomerInsights: "",
  aiAdoptionPrediction: "",
  aiPmfAnalysis: "",
  aiRevenueForecast: "",
  aiChurnPrediction: "",
  aiImprovementRecs: "",
  aiValidationScore: 0,
  recommendation: "",
  approvals: [{ role: "Validation Lead", person: "", decision: "Pending", date: "", comments: "" }, { role: "Product Manager", person: "", decision: "Pending", date: "", comments: "" }, { role: "VP Engineering", person: "", decision: "Pending", date: "", comments: "" }],
  userDecision: "",
  userReviewComments: "",
  userApprovalDate: "",
  attachments: [],
  activityHistory: [],
} as any;

async function getOrDefault() {
  const result = await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } });
  return (withDefaults(DEFAULT_RECORD, result) as any) ?? DEFAULT_RECORD;
}

async function saveRecord(record: any) {
  const r = {
    ...record,
    projectName: record.validationProject ?? "",
    ownerName: record.validationLead ?? "",
    recordCode: record.cvId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getCustomerValidationFn = createServerFn({ method: "GET" }).handler(async () => {
  const data = await getOrDefault();
  return { success: true, data };
});

export const saveCustomerValidationDraftFn = createServerFn({ method: "POST" })
  .validator((d: { id?: string; input: any }) => d)
  .handler(async ({ data: { id, input } }) => {
    const existing = await getOrDefault();
    const updated = { ...existing, ...input, updatedAt: new Date().toISOString() };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const submitCustomerValidationFn = createServerFn({ method: "POST" })
  .validator((d: string) => d)
  .handler(async () => {
    const existing: any = await getOrDefault();
    const updated = {
      ...existing,
      workflowStatus: "Submitted",
      workflowStage: "Executive Review",
      updatedAt: new Date().toISOString(),
    };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const reviewCustomerValidationFn = createServerFn({ method: "POST" })
  .validator((d: { id: string; decision: string; comments?: string }) => d)
  .handler(async ({ data: { decision, comments } }) => {
    const existing: any = await getOrDefault();
    const updated = {
      ...existing,
      userDecision: decision,
      userReviewComments: comments || "",
      userApprovalDate: new Date().toISOString().substring(0, 10),
      workflowStatus: decision === "Approved" ? "Approved" : decision === "Rejected" ? "Rejected" : "Revision Required",
      updatedAt: new Date().toISOString(),
    };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const generateCustomerValidationReportFn = createServerFn({ method: "POST" })
  .validator((d: string) => d)
  .handler(async () => {
    const existing: any = await getOrDefault();
    return { success: true, data: { ...existing, reportGeneratedAt: new Date().toISOString() } };
  });
