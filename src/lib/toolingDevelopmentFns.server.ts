import { createServerFn } from "@tanstack/react-start";
import type {
  ToolingApprovalDecision,
  ToolingFormInput,
  ToolingRecord,
  ToolingStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "tooling-development";

export function calculateToolingScores(record: Partial<ToolingRecord>) {
  const designScore = record.designReviewScore ?? 88;
  const manufacturingScore = record.manufacturingReadinessScore ?? 85;
  const validationScore = record.validationScore ?? 87;
  const readinessScore = record.readinessScore ?? 86;
  const performanceScore = record.performanceScore ?? 84;
  const aiScore = record.aiEngineeringScore ?? 89;

  const overallScore = Math.round(
    designScore * 0.20 +
      manufacturingScore * 0.20 +
      validationScore * 0.20 +
      readinessScore * 0.20 +
      performanceScore * 0.20
  );

  return {
    designReviewScore: designScore,
    manufacturingReadinessScore: manufacturingScore,
    validationScore,
    readinessScore,
    performanceScore,
    aiEngineeringScore: aiScore,
    overallToolReadiness: overallScore,
  };
}

export const DEFAULT_TOOLING_RECORD: ToolingRecord = {
  id: "",
  toolingId: "",
  formCode: "",
  projectName: "",
  toolVersion: "",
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
  linkedAssemblyLine: {
    id: "",
    code: "",
  },
  toolDesignEngineer: {
    name: "",
    avatar: "",
    email: "",
  },
  manufacturingPlant: "",
  productionLine: "",
  nextReviewDate: "",
  toolName: "",
  toolNumber: "",
  toolCategory: "",
  productFamily: "",
  purpose: "",
  developmentStage: "",
  priority: "Medium",
  riskLevel: "",
  healthIndex: 0,
  assemblyDrawing: "",
  detailDrawings: "",
  bom: "",
  materialSpecification: "",
  surfaceFinish: "",
  designReviewScore: 0,
  manufacturingProcess: "",
  machineAllocation: [],
  materialRequirements: "",
  heatTreatment: false,
  surfaceCoating: "",
  manufacturingLeadTime: 0,
  manufacturingReadinessScore: 0,
  trialToolCompleted: false,
  dimensionalInspection: false,
  functionalValidation: false,
  toolAccuracy: 0,
  repeatability: 0,
  validationRemarks: "",
  validationScore: 0,
  installationCompleted: false,
  operatorTraining: false,
  maintenancePlan: "",
  sparePartsList: "",
  calibrationSchedule: "",
  productionRelease: false,
  readinessChecklist: [],
  readinessScore: 0,
  toolLife: 0,
  cycleTime: 0,
  productionCycles: 0,
  downtime: 0,
  mtbf: 0,
  mttr: 0,
  oeeContribution: 0,
  performanceScore: 0,
  kpiTrend: [],
  aiWearPrediction: "",
  aiMaintenanceRecommendation: "",
  aiToolOptimization: "",
  aiCostOptimization: "",
  aiFailurePrediction: "",
  aiEngineeringScore: 0,
  overallToolReadiness: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ id: "tr-1", role: "Tool Design Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "tr-2", role: "Manufacturing Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "tr-3", role: "Quality Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "tr-4", role: "Maintenance Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "tr-5", role: "Production Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "tr-6", role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "tr-7", role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "tr-8", role: "CEO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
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

export const getToolingFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: ToolingRecord }> => {
    const result = withDefaults(DEFAULT_TOOLING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_TOOLING_RECORD };
  }
);

export const saveToolingDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<ToolingFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ToolingRecord }> => {
    const current = withDefaults(DEFAULT_TOOLING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_TOOLING_RECORD;
    const updatedInput = { ...(base as any), ...data.input };
    const scores = calculateToolingScores(updatedInput);
    const record = {
      ...base,
      ...data.input,
      ...scores,
      projectName: (base as any).projectName ?? "",
      ownerName: (base as any).toolingEngineerName ?? "Vikram Singh",
      recordCode: (base as any).id ?? (base as any).toolingId ?? "",
    };
    const result = (withDefaults(DEFAULT_TOOLING_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitToolingFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: ToolingRecord }> => {
    const current = withDefaults(DEFAULT_TOOLING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_TOOLING_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_TOOLING_RECORD };
  });

export const reviewToolingFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      decision: ToolingApprovalDecision;
      comments?: string;
    }) => data
  )
  .handler(async ({ data }): Promise<{ success: boolean; data: ToolingRecord }> => {
    const result = (withDefaults(DEFAULT_TOOLING_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Tooling Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
