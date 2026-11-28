import { createServerFn } from "@tanstack/react-start";
import type {
  ProductionEngineeringApprovalDecision,
  ProductionEngineeringFormInput,
  ProductionEngineeringRecord,
  ProductionEngineeringStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "production-engineering";

export function calculateProductionEngineeringScores(record: Partial<ProductionEngineeringRecord>) {
  const designScore = record.designReadinessScore ?? 88;
  const resourceScore = record.resourceReadinessScore ?? 85;
  const validationScore = record.validationScore ?? 85;
  const qualityScore = record.qualityScore ?? 84;
  const performanceScore = record.performanceScore ?? 89;
  const aiScore = record.aiEngineeringScore ?? 87;

  const overallScore = Math.round(
    designScore * 0.25 +
      resourceScore * 0.15 +
      validationScore * 0.20 +
      qualityScore * 0.20 +
      performanceScore * 0.20
  );

  return {
    designReadinessScore: designScore,
    resourceReadinessScore: resourceScore,
    validationScore,
    qualityScore,
    performanceScore,
    aiEngineeringScore: aiScore,
    overallProductionReadiness: overallScore,
  };
}

export const DEFAULT_PRODUCTION_ENGINEERING_RECORD: ProductionEngineeringRecord = {
  id: "",
  productionEngineeringId: "",
  formCode: "",
  projectName: "",
  productionVersion: "",
  workflowStatus: "Draft",
  stage: 1,
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProduct: {
    id: "",
    name: "",
  },
  linkedProcessDevelopment: {
    id: "",
    code: "",
  },
  productionEngineer: {
    name: "",
    avatar: "",
    email: "",
  },
  manufacturingPlant: "",
  productionLine: "",
  nextReviewDate: "",
  productName: "",
  manufacturingProcess: "",
  productionObjective: "",
  developmentStage: "",
  productionPriority: "",
  businessReadiness: 0,
  routingSheet: "",
  operationSequence: "",
  workstationLayout: "",
  processParameters: "",
  standardCycleTime: 0,
  layoutPreview: "",
  versionControl: "",
  designReadinessScore: 0,
  machinesRequired: "",
  toolingRequired: "",
  fixturesRequired: "",
  workforceRequirement: "",
  utilityRequirements: "",
  productionCapacity: 0,
  equipmentAvailability: "",
  capacityPlanning: "",
  resourceAllocation: "",
  resourceReadinessScore: 0,
  pilotProduction: "",
  trialRun: "",
  firstArticleInspection: "",
  processCapability: 0,
  lineBalancing: "",
  validationRemarks: "",
  correctiveActions: "",
  validationChecklist: [],
  validationScore: 0,
  controlPlan: "",
  pfmea: "",
  riskAssessment: "",
  safetyAssessment: "",
  pokaYoke: "",
  qualityGates: "",
  inspectionPlans: "",
  complianceStatus: "",
  qualityScore: 0,
  plannedOutput: 0,
  oeeTarget: 0,
  yieldTarget: 0,
  scrapTarget: 0,
  throughputTarget: 0,
  cycleTime: 0,
  downtimeAnalysis: "",
  performanceScore: 0,
  kpiTrend: [],
  aiBottleneckAnalysis: "",
  aiCapacityOptimization: "",
  aiPredictiveMaintenance: "",
  aiLineBalancingRecommendations: "",
  aiProductionRiskPrediction: "",
  aiQualityPrediction: "",
  aiThroughputOptimization: "",
  aiEngineeringScore: 0,
  overallProductionReadiness: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Production Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-2", role: "Manufacturing Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-3", role: "Quality Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-4", role: "Maintenance Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-5", role: "Industrial Engineering Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-6", role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-7", role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-8", role: "CEO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
  approvalDecision: "",
  reviewComments: "",
  approvalDate: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStageLabel: "",
  timeline: [],
  auditTrail: [],
} as any;

export const getProductionEngineeringFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: ProductionEngineeringRecord }> => {
    const result = withDefaults(DEFAULT_PRODUCTION_ENGINEERING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_PRODUCTION_ENGINEERING_RECORD };
  }
);

export const saveProductionEngineeringDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<ProductionEngineeringFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ProductionEngineeringRecord }> => {
    const current = withDefaults(DEFAULT_PRODUCTION_ENGINEERING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_PRODUCTION_ENGINEERING_RECORD;
    const updatedInput = { ...(base as any), ...data.input };
    const scores = calculateProductionEngineeringScores(updatedInput);
    const record = {
      ...base,
      ...data.input,
      ...scores,
      projectName: (base as any).projectName ?? "",
      ownerName: (base as any).productionEngineerName ?? "Vikram Singh",
      recordCode: (base as any).id ?? (base as any).productionEngineeringId ?? "",
    };
    const result = (withDefaults(DEFAULT_PRODUCTION_ENGINEERING_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitProductionEngineeringFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: ProductionEngineeringRecord }> => {
    const current = withDefaults(DEFAULT_PRODUCTION_ENGINEERING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_PRODUCTION_ENGINEERING_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_PRODUCTION_ENGINEERING_RECORD };
  });

export const reviewProductionEngineeringFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      decision: ProductionEngineeringApprovalDecision;
      comments?: string;
    }) => data
  )
  .handler(async ({ data }): Promise<{ success: boolean; data: ProductionEngineeringRecord }> => {
    const result = (withDefaults(DEFAULT_PRODUCTION_ENGINEERING_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Production Engineering Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
