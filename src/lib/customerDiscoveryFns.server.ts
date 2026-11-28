import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "customer-discovery";

const DEFAULT_RECORD = {
  cdId: "",
  formCode: "",
  projectTitle: "",
  discoveryNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  productService: "",
  customerSegment: "",
  discoveryLead: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  discoveryGoal: "",
  industry: "",
  targetMarket: "",
  customerPersona: "",
  discoveryMethod: "",
  lifecycleStage: "",
  priority: "Medium",
  projectStatus: "",
  industryType: "",
  companySize: "",
  geoMarket: [],
  customerRole: "",
  buyingAuthority: "",
  revenueRange: "",
  segmentReadinessScore: 0,
  jobsToBeDone: "",
  painPoints: "",
  existingSolutions: "",
  frustrations: "",
  desiredOutcomes: "",
  problemFrequency: "",
  problemSeverity: "",
  problemValidationScore: 0,
  interviewsConducted: 0,
  surveysCompleted: 0,
  focusGroups: 0,
  observationSessions: 0,
  customerVisits: 0,
  researchNotes: "",
  supportingEvidenceFile: "",
  researchReadinessScore: 0,
  buyingTrigger: "",
  buyingProcess: "",
  decisionMakers: [],
  influencers: [],
  purchaseFrequency: "",
  budgetRange: "",
  buyingBehaviourScore: 0,
  marketOpportunity: "",
  tam: 0,
  sam: 0,
  som: 0,
  competitiveLandscape: "",
  opportunitySize: "",
  opportunityScore: 0,
  aiPersonaAnalysis: "",
  aiBehaviourPrediction: "",
  aiDemandForecast: "",
  aiOpportunityAnalysis: "",
  aiProductRecommendations: "",
  aiRiskAnalysis: "",
  aiDiscoveryScore: 0,
  recommendation: "",
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  approvals: [{ role: "Discovery Lead", person: "", decision: "Pending", date: "" }, { role: "Product Manager", person: "", decision: "Pending", date: "" }, { role: "VP Strategy", person: "", decision: "Pending", date: "" }],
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
    projectName: record.projectTitle ?? "",
    ownerName: record.discoveryLead ?? "",
    recordCode: record.cdId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getCustomerDiscoveryFn = createServerFn({ method: "GET" }).handler(async () => {
  const data = await getOrDefault();
  return { success: true, data };
});

export const saveCustomerDiscoveryDraftFn = createServerFn({ method: "POST" })
  .validator((d: { id?: string; input: any }) => d)
  .handler(async ({ data: { id, input } }) => {
    const existing = await getOrDefault();
    const updated = { ...existing, ...input, updatedAt: new Date().toISOString() };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const submitCustomerDiscoveryFn = createServerFn({ method: "POST" })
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

export const reviewCustomerDiscoveryFn = createServerFn({ method: "POST" })
  .validator((d: { id: string; decision: string; comments?: string }) => d)
  .handler(async ({ data: { decision, comments } }) => {
    const existing: any = await getOrDefault();
    const updated = {
      ...existing,
      approvalDecision: decision,
      reviewComments: comments || "",
      approvalDate: new Date().toISOString().substring(0, 10),
      workflowStatus: decision === "Approved" ? "Approved" : decision === "Rejected" ? "Rejected" : "Revision Required",
      updatedAt: new Date().toISOString(),
    };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const generateCustomerDiscoveryReportFn = createServerFn({ method: "POST" })
  .validator((d: string) => d)
  .handler(async () => {
    const existing: any = await getOrDefault();
    return { success: true, data: { ...existing, reportGeneratedAt: new Date().toISOString() } };
  });
