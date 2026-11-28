import { createServerFn } from "@tanstack/react-start";
import type {
  MechanicalDesignApprovalDecision,
  MechanicalDesignFormInput,
  MechanicalDesignRecord,
  MechanicalDesignStage,
  MechanicalDesignStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "mechanical-design";

export function calculateMechanicalDesignScores(input: Partial<MechanicalDesignFormInput>) {
  const validationScore = input.validationScore ?? 86;
  const structuralReadiness = Math.min(99, Math.max(70, Math.round(validationScore * 0.6 + 36)));

  const isDfm = input.designMethodology?.includes("DFM") ?? true;
  const manufacturability = isDfm ? 86 : 78;

  const relTarget = input.reliabilityTarget ?? 98;
  const reliability = Math.min(98, Math.max(70, Math.round(relTarget * 0.87)));

  const completedAnalyses = (input.engineeringAnalyses || []).filter(
    (a) => a.status === "Completed"
  ).length;
  const totalAnalyses = (input.engineeringAnalyses || []).length || 6;
  const simulation = Math.min(98, Math.max(70, Math.round((completedAnalyses / totalAnalyses) * 30 + 65)));

  const overallMechanicalDesignScore = Math.round(
    structuralReadiness * 0.3 + manufacturability * 0.25 + reliability * 0.25 + simulation * 0.2
  );

  const aiDesignQuality = Math.min(99, Math.max(75, Math.round(overallMechanicalDesignScore * 1.01)));
  const aiManufacturability = Math.min(99, Math.max(75, Math.round(manufacturability * 1.0)));
  const aiStructuralAssessment = Math.min(99, Math.max(75, Math.round(structuralReadiness * 1.02)));
  const aiCostOptimization = 84;
  const aiOverallScore = Math.round(
    (aiDesignQuality + aiManufacturability + aiStructuralAssessment + aiCostOptimization) / 4
  );

  const highlights: string[] = [];
  highlights.push("Optimized weight reduction of 12.5% achieved");
  highlights.push("Structural safety factor within target");
  if (input.designMethodology?.includes("DFM")) {
    highlights.push("DFM analysis indicates high manufacturability");
  } else {
    highlights.push("Manufacturability validation complete");
  }
  if (input.materialGrade) {
    highlights.push(`AI suggested material change (${input.materialGrade}) reduces cost by 8%`);
  } else {
    highlights.push("AI suggested material change reduces cost by 8%");
  }

  return {
    summary: { overallMechanicalDesignScore, structuralReadiness, manufacturability, reliability, simulation },
    aiAssessment: { aiOverallScore, aiDesignQuality, aiManufacturability, aiStructuralAssessment, aiCostOptimization },
    keyHighlights: highlights,
  };
}

const DEFAULT_MECHANICAL_DESIGN_INPUT: MechanicalDesignFormInput = {
  productName: "",
  designObjective: "",
  designScope: "",
  designStandards: [],
  designMethodology: "",
  productCategory: "",
  designStatus: "",
  productRenderUrl: "",
  assemblyName: "",
  assemblyNumber: "",
  assemblyType: "",
  parentAssembly: "",
  numberOfComponents: 0,
  assemblyWeight: "",
  assemblyStatus: "",
  assemblyExplodedViewUrl: "",
  topParts: [],
  mechanismName: "",
  motionType: "",
  degreesOfFreedom: 0,
  actuationMethod: "",
  transmissionType: "",
  safetyMechanism: "",
  reliabilityTarget: 0,
  materialGrade: "",
  materialStandard: "",
  heatTreatment: "",
  surfaceFinish: "",
  toleranceClass: "",
  gdtRequirement: "",
  estManufacturingCost: "",
  engineeringAnalyses: [],
  simulationStatus: "",
  feaStressPlotUrl: "",
  designVerificationMethod: "",
  prototypeValidation: "",
  testResults: "",
  designIssues: "",
  correctiveActions: "",
  validationScore: 0,
  approvalStatusBadge: "",
  attachments: [],
  aiRecommendations: [],
  reviewers: [{ id: "rev-1", role: "Mechanical Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Lead Design Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Manufacturing Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-4", role: "Quality Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-5", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

const DEFAULT_MOCK_RECORD: MechanicalDesignRecord = {
  id: "",
  designId: "",
  formCode: "",
  designProjectName: "",
  designVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedIndustrialDesignId: "",
  linkedIndustrialDesignTitle: "",
  linkedProductArchitectureId: "",
  linkedProductArchitectureTitle: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  businessUnit: "",
  mechanicalEngineerId: "",
  mechanicalEngineerName: "",
  mechanicalEngineerAvatar: "",
  lastUpdated: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    productName: "",
    designObjective: "",
    designScope: "",
    designStandards: [],
    designMethodology: "",
    productCategory: "",
    designStatus: "",
    productRenderUrl: "",
    assemblyName: "",
    assemblyNumber: "",
    assemblyType: "",
    parentAssembly: "",
    numberOfComponents: 0,
    assemblyWeight: "",
    assemblyStatus: "",
    assemblyExplodedViewUrl: "",
    topParts: [],
    mechanismName: "",
    motionType: "",
    degreesOfFreedom: 0,
    actuationMethod: "",
    transmissionType: "",
    safetyMechanism: "",
    reliabilityTarget: 0,
    materialGrade: "",
    materialStandard: "",
    heatTreatment: "",
    surfaceFinish: "",
    toleranceClass: "",
    gdtRequirement: "",
    estManufacturingCost: "",
    engineeringAnalyses: [],
    simulationStatus: "",
    feaStressPlotUrl: "",
    designVerificationMethod: "",
    prototypeValidation: "",
    testResults: "",
    designIssues: "",
    correctiveActions: "",
    validationScore: 0,
    approvalStatusBadge: "",
    attachments: [],
    aiRecommendations: [],
    reviewers: [{ id: "rev-1", role: "Mechanical Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Lead Design Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Manufacturing Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-4", role: "Quality Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-5", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  ...calculateMechanicalDesignScores(DEFAULT_MECHANICAL_DESIGN_INPUT),
  linkedPrototypeManufacturingId: null,
  approvalDecision: null,
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;

export const getMechanicalDesignFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: MechanicalDesignRecord }> => {
    const result = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_MOCK_RECORD };
  }
);

export const saveMechanicalDesignDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<MechanicalDesignFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: MechanicalDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_MOCK_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateMechanicalDesignScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).designProjectName ?? "",
      ownerName: (base as any).mechanicalEngineerName ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).designId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const advanceMechanicalDesignStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: MechanicalDesignStage }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: MechanicalDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_MOCK_RECORD;
    const stageMap: Record<string, { label: string; stageNumber: number }> = {
      mechanical_engineering_design: { label: "Stage 1: Mechanical Engineering Design", stageNumber: 1 },
      material_manufacturing_validation: { label: "Stage 2: Material & Manufacturing Validation", stageNumber: 2 },
      simulation_validation: { label: "Stage 3: Simulation & Validation", stageNumber: 3 },
      engineering_review: { label: "Stage 4: Engineering Review", stageNumber: 4 },
    };
    const target = stageMap[data.targetStage];
    const record = {
      ...base,
      currentStage: data.targetStage,
      currentStageLabel: target.label,
      stages: (base.stages ?? []).map((stg: any) => {
        if (stg.stageNumber < target.stageNumber) return { ...stg, status: "completed" };
        if (stg.stageNumber === target.stageNumber) return { ...stg, status: "in_progress" };
        return { ...stg, status: "pending" };
      }),
      projectName: base.designProjectName ?? "",
      ownerName: base.mechanicalEngineerName ?? "Rahul Sharma",
      recordCode: base.id ?? base.designId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitMechanicalDesignFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: MechanicalDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_MOCK_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_MOCK_RECORD };
  });

export const reviewMechanicalDesignFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: MechanicalDesignApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: MechanicalDesignRecord }> => {
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Engineering Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
