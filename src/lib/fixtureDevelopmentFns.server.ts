import { createServerFn } from "@tanstack/react-start";
import type { FixtureRecord } from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "fixture-development";

export function calculateFixtureScores(record: Partial<FixtureRecord>) {
  const designScore = record.designReviewScore ?? 88;
  const manufacturingScore = record.manufacturingReadinessScore ?? 85;
  const validationScore = record.validationScore ?? 87;
  const commissioningScore = record.commissioningScore ?? 86;
  const performanceScore = record.performanceScore ?? 84;
  const aiScore = record.aiEngineeringScore ?? 89;

  const overallScore = Math.round(
    designScore * 0.20 +
      manufacturingScore * 0.20 +
      validationScore * 0.20 +
      commissioningScore * 0.20 +
      performanceScore * 0.20
  );

  return {
    designReviewScore: designScore,
    manufacturingReadinessScore: manufacturingScore,
    validationScore,
    commissioningScore,
    performanceScore,
    aiEngineeringScore: aiScore,
    overallFixtureReadiness: overallScore,
  };
}

export const DEFAULT_FIXTURE_RECORD: FixtureRecord = {
  id: "",
  fixtureId: "",
  formCode: "",
  projectName: "",
  fixtureVersion: "",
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
  fixtureDesignEngineer: {
    name: "",
    avatar: "",
    email: "",
  },
  fixtureNumber: "",
  manufacturingPlant: "",
  productionLine: "",
  nextReviewDate: "",
  fixtureName: "",
  fixtureCategory: "",
  productFamily: "",
  workstation: "",
  fixturePurpose: "",
  developmentStage: "",
  priority: "Medium",
  riskLevel: "",
  healthIndex: 0,
  cadModel: "",
  assemblyDrawing: "",
  detailDrawings: "",
  bom: "",
  locatorDesign: "",
  clampDesign: "",
  materialSpecification: "",
  surfaceFinish: "",
  designReviewScore: 0,
  manufacturingProcess: "",
  cncProgram: "",
  machineAllocation: [],
  materialRequirements: "",
  heatTreatment: false,
  surfaceTreatment: "",
  manufacturingLeadTime: 0,
  manufacturingReadinessScore: 0,
  trialFixture: false,
  dimensionalInspection: false,
  positioningAccuracy: 0,
  repeatabilityTest: 0,
  ergonomicValidation: false,
  safetyValidation: false,
  validationRemarks: "",
  validationScore: 0,
  installationCompleted: false,
  lineIntegration: false,
  operatorTraining: false,
  maintenancePlan: "",
  calibrationSchedule: "",
  commissioningApproval: false,
  readinessChecklist: [],
  commissioningScore: 0,
  fixtureLife: 0,
  productionCycles: 0,
  downtime: 0,
  positioningAccuracyPerformance: 0,
  preventiveMaintenanceFrequency: 0,
  oeeContribution: 0,
  performanceScore: 0,
  kpiTrend: [],
  aiFixtureOptimization: "",
  aiWearPrediction: "",
  aiFailurePrediction: "",
  aiMaintenanceRecommendation: "",
  aiCostOptimization: "",
  aiEngineeringScore: 0,
  overallFixtureReadiness: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ id: "fr-1", role: "Fixture Design Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "fr-2", role: "Manufacturing Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "fr-3", role: "Production Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "fr-4", role: "Quality Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "fr-5", role: "Maintenance Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "fr-6", role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "fr-7", role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "fr-8", role: "CEO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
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

export const getFixtureFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(DEFAULT_FIXTURE_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: DEFAULT_FIXTURE_RECORD };
});

export const saveFixtureDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      projectName: data.input.projectName ?? data.input.fixtureName ?? "",
      ownerName: data.input.fixtureDesignEngineer?.name ?? data.input.ownerName ?? "",
      recordCode: data.input.fixtureId ?? data.input.id ?? "",
    };
    const result = (withDefaults(DEFAULT_FIXTURE_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitFixtureFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async () => {
    const current = withDefaults(DEFAULT_FIXTURE_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_FIXTURE_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result };
    }
    return { success: true, data: DEFAULT_FIXTURE_RECORD };
  });

export const reviewFixtureFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const result = (withDefaults(DEFAULT_FIXTURE_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Fixture Design Engineer",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result };
  });
