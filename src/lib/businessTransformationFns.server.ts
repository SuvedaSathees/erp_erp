import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "business-transformation";

const DEFAULT_RECORD: any = {
  transformationId: "",
  formCode: "",
  transformationProgram: "",
  programNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  transformationSponsor: "",
  transformationManager: "",
  strategicReference: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  transformationVision: "",
  businessObjective: "",
  transformationType: "",
  strategicTheme: "",
  businessDrivers: [],
  expectedBusinessOutcome: "",
  strategicPriority: "",
  transformationTimeline: "",
  currentBusinessModel: "",
  currentProcessMaturity: "",
  digitalMaturity: "",
  organizationalCapability: 0,
  technologyReadiness: 0,
  customerExperienceScore: 0,
  operationalEfficiency: 0,
  currentStateScore: 0,
  futureOperatingModel: "",
  targetBusinessModel: "",
  targetDigitalMaturity: "",
  targetCustomerExperience: "",
  targetKpiFramework: "",
  transformationRoadmap: "",
  futureStateReadiness: 0,
  initiatives: [],
  organizationStructureChange: false,
  leadershipAlignmentScore: 0,
  employeeReadinessScore: 0,
  trainingProgram: "",
  communicationPlan: "",
  changeAdoptionPlan: "",
  changeReadinessScore: 0,
  businessProcessReengineering: false,
  erpModernization: false,
  aiEnablement: false,
  automationLevel: 0,
  cloudMigration: false,
  dataStrategy: "",
  technologyTransformationScore: 0,
  transformationBudget: 0,
  expectedCostSavings: 0,
  revenueGrowthTarget: 0,
  productivityImprovement: 0,
  roi: 0,
  paybackPeriod: 0,
  valueRealizationScore: 0,
  transformationRisks: "",
  enterpriseRiskRating: "",
  governanceCommittee: "",
  complianceStatus: false,
  executiveSteeringCommittee: false,
  riskMitigationPlan: "",
  governanceScore: 0,
  aiTransformationAssessment: "",
  aiProcessOptimization: "",
  aiCostReductionOpportunities: "",
  aiResourceOptimization: "",
  aiRiskPrediction: "",
  aiSuccessProbability: 0,
  aiTransformationScore: 0,
  recommendation: "",
  approvals: [{ role: "Executive Sponsor", user: "", status: "Pending", date: "", comments: "" }, { role: "Chief Transformation Officer", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CFO", user: "", status: "Pending", date: "", comments: "" }, { role: "CIO / CTO", user: "", status: "Pending", date: "", comments: "" }, { role: "CHRO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }, { role: "Board of Directors", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.transformationProgram ?? "",
    ownerName: record.transformationManager ?? "Vikram Mehta",
    recordCode: record.id ?? record.transformationId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getBusinessTransformationFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveBusinessTransformationDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitBusinessTransformationFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewBusinessTransformationFn = createServerFn({ method: "POST" })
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
