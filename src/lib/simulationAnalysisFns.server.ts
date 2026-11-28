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

import { completionRecommendation, scoreSections } from "./formCompletion";
import { currentUserName } from "./actor.server";
const MODULE_TYPE = "simulation-analysis";

/** Scores are form completion per section (share of fields filled in). */
export function calculateSimulationScores(input: Partial<SimulationFormInput>) {
  const { pct, overallPct } = scoreSections(input, {
    model: {
      label: "Model preparation",
      fields: ["simulationProjectName", "simulationType", "engineeringDomain", "simulationPurpose", "operatingScenario", "targetProduct", "modelPrepConfig"],
    },
    configuration: { label: "Configuration", fields: ["configurationConfig"] },
    boundary: { label: "Boundary conditions", fields: ["boundaryConditionsConfig"] },
    analysis: { label: "Analysis", fields: ["analysisCategoriesConfig"] },
    validation: { label: "Results", fields: ["resultsConfig"] },
    optimization: { label: "Optimization", fields: ["optimizationConfig"] },
  });
  return {
    modelReadinessScore: pct.model,
    configurationScore: pct.configuration,
    boundaryConditionScore: pct.boundary,
    analysisCompletionScore: pct.analysis,
    validationScore: pct.validation,
    optimizationScore: pct.optimization,
    aiEngineeringScore: overallPct,
    overallSimulationScore: overallPct,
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
      ownerName: (base as any).simulationEngineerName ?? "",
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
