import { createServerFn } from "@tanstack/react-start";
import type { ApqpRecord } from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "apqp";

export const INITIAL_APQP_RECORD: ApqpRecord = {
  id: "",
  apqpId: "",
  formCode: "",
  apqpProjectName: "",
  apqpNumber: "",
  product: "",
  productRevision: "",
  customer: "",
  apqpPhase: "",
  projectManager: "",
  workflowStatus: "Draft",
  productFamily: "",
  productModel: "",
  projectScope: "",
  customerRequirements: "",
  targetSopDate: "",
  programStatus: "",
  priority: "Medium",
  overallApqpScore: 0,
  phase1Completed: false,
  phase2Completed: false,
  phase3Completed: false,
  phase4Completed: false,
  phase5Completed: false,
  phaseOwner: "",
  phaseCompletionPercentage: 0,
  phaseReadinessScore: 0,
  deliverables: [],
  dfmeaRef: "",
  pfmeaRef: "",
  controlPlanRef: "",
  bomRef: "",
  routingRef: "",
  processFlowDiagramFile: "",
  engineeringSpecsFile: "",
  designReadinessScore: 0,
  prototypeBuildStatus: false,
  pilotBuildStatus: false,
  processCapabilityCpk: 0,
  msaStatus: false,
  productionTrialStatus: false,
  ppapStatus: "",
  validationReadinessScore: 0,
  approvedSupplier: "",
  supplierApqpStatus: "",
  supplierPpapStatus: "",
  supplierAuditScore: 0,
  incomingQualityPlanFile: "",
  supplierRisks: "",
  highRiskCharacteristics: "",
  criticalControlPoints: "",
  openRisks: "",
  correctiveActions: "",
  preventiveActions: "",
  lessonsLearned: "",
  riskReadinessScore: 0,
  costReadinessScore: 0,
  aiAssessment: {
    healthScore: 0,
    riskPrediction: "",
    qualityTrendAnalysis: "",
    defectPrediction: "",
    processOptimization: "",
    supplierRiskAnalysis: "",
  },
  designScore: 0,
  validationScore: 0,
  supplierQualityScore: 0,
  riskScore: 0,
  apqpHealthScore: 0,
  overallProjectReadiness: 0,
  recommendation: "",
  approvalDecision: "",
  reviewers: [{ role: "APQP Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Design Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Manufacturing Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Quality Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Supplier Quality Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Program Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
  attachments: [],
  createdBy: "",
  createdDate: "",
  effectiveDate: "",
  nextReviewDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStage: "",
  version: "1.0",
  distribution: [],
  auditTrail: [],
  upcomingMilestones: [],
  recentActivities: [],
} as any;

export const getApqpRecordFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(INITIAL_APQP_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: INITIAL_APQP_RECORD };
});

export const saveApqpDraftFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => data as { input: any })
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      projectName: data.input.apqpProjectName ?? data.input.projectName ?? "",
      ownerName: data.input.projectManager ?? data.input.ownerName ?? "",
      recordCode: data.input.apqpId ?? data.input.id ?? "",
    };
    const result = (withDefaults(INITIAL_APQP_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitApqpFn = createServerFn({ method: "POST" }).handler(async () => {
  const current = withDefaults(INITIAL_APQP_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (current?.id) {
    const result = (withDefaults(INITIAL_APQP_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
    return { success: true, data: result };
  }
  return { success: true, data: INITIAL_APQP_RECORD };
});
