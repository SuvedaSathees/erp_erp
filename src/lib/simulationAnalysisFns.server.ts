import { createServerFn } from "@tanstack/react-start";
import type {
  SimulationApprovalDecision,
  SimulationFormInput,
  SimulationRecord,
  SimulationStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "simulation-analysis";

export function calculateSimulationScores(input: Partial<SimulationFormInput>) {
  const modelReadiness = 90;
  const configuration = 93;
  const analysisCompletion = 95;
  const validation = 93;
  const optimization = 89;
  const aiEngineering = 92;

  const overallScore = Math.round(
    modelReadiness * 0.2 +
      configuration * 0.15 +
      analysisCompletion * 0.2 +
      validation * 0.2 +
      optimization * 0.15 +
      aiEngineering * 0.1
  );

  return {
    modelReadinessScore: modelReadiness,
    configurationScore: configuration,
    boundaryConditionScore: 92,
    analysisCompletionScore: analysisCompletion,
    validationScore: validation,
    optimizationScore: optimization,
    aiEngineeringScore: aiEngineering,
    overallSimulationScore: overallScore,
  };
}

export const DEFAULT_RECORD: SimulationRecord = {
  id: "",
  simulationId: "",
  formCode: "",
  simulationProjectName: "",
  simulationVersion: "",
  workflowStatus: "Draft",
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProductId: "",
  linkedMechanicalDevId: "",
  linkedElectricalDevId: "",
  linkedElectronicsDevId: "",
  linkedEmbeddedDevId: "",
  simulationEngineerName: "",
  simulationEngineerAvatar: "",
  simulationType: "",
  engineeringDomain: "",
  simulationPurpose: "",
  developmentStage: "",
  projectPriority: "",
  solver: "",
  analysisType: "",
  modelReadinessScore: 0,
  configurationScore: 0,
  boundaryConditionScore: 0,
  analysisCompletionScore: 0,
  validationScore: 0,
  optimizationScore: 0,
  aiEngineeringScore: 0,
  overallSimulationScore: 0,
  modelPrepConfig: {
    cadModel: "",
    materialLibrary: "",
    meshStrategy: "",
    totalElements: "",
    meshQuality: "",
    meshPreviewStatus: "",
    modelCompletenessScore: 0,
  },
  boundaryConditionsConfig: {
    loadConditions: [],
    constraints: "",
    environmentalConditions: "",
    operatingScenario: "",
    boundaryValidationStatus: "",
    boundaryConditionScore: 0,
  },
  configurationConfig: {
    solverType: "",
    solverVersion: "",
    analysisMethod: "",
    timeStep: "",
    convergenceCriteria: "",
    computingPlatform: "",
    configurationScore: 0,
  },
  analysisCategoriesConfig: {
    structuralAnalysisStatus: "",
    thermalAnalysisStatus: "",
    cfdAnalysisStatus: "",
    electromagneticAnalysisStatus: "",
    dynamicAnalysisStatus: "",
    fatigueAnalysisStatus: "",
    multiPhysicsAnalysisStatus: "",
    analysisCompletionScore: 0,
  },
  resultsConfig: {
    maxStressVonMises: "",
    maxDisplacement: "",
    maxTemperature: "",
    heatTransferCoefficient: "",
    efficiencyPrediction: "",
    correlationWithPrototype: "",
    validationScore: 0,
  },
  optimizationConfig: {
    designOptimization: "",
    topologyOptimization: "",
    weightReductionPct: 0,
    performanceImprovementPct: 0,
    costOptimizationPct: 0,
    optimizationRecommendations: "",
    optimizationScore: 0,
    iterationsData: [],
  },
  aiAssessment: {
    aiSimulationReview: "",
    aiDesignValidation: "",
    aiPerformancePrediction: "",
    aiFailurePrediction: "",
    aiOptimizationSuggestions: "",
    aiEngineeringScore: 0,
  },
  readinessSummary: {
    modelReadiness: 0,
    simulationAccuracy: 0,
    validationScore: 0,
    optimizationScore: 0,
    overallSimulationScore: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ role: "Simulation Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Mechanical Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Electrical Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CAE Lead", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "QA Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CTO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }],
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
  digitalTwinStatus: "",
  digitalTwinLastUpdated: "",
} as any;


export const getSimulationAnalysisFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: SimulationRecord }> => {
    const result = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_RECORD };
  }
);

export const saveSimulationAnalysisDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<SimulationFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: SimulationRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateSimulationScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).simulationProjectName ?? "",
      ownerName: (base as any).simulationEngineerName ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).simulationId ?? "",
    };
    const result = (withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitSimulationAnalysisFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: SimulationRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_RECORD };
  });

export const reviewSimulationAnalysisFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      decision: SimulationApprovalDecision;
      comments?: string;
    }) => data
  )
  .handler(async ({ data }): Promise<{ success: boolean; data: SimulationRecord }> => {
    const result = (withDefaults(DEFAULT_RECORD, await reviewDevelopmentFn({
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
