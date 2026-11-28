import { createServerFn } from "@tanstack/react-start";
import type {
  AiModelApprovalDecision,
  AiModelFormInput,
  AiModelRecord,
  AiModelStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "ai-model-development";

export function calculateAiModelDevelopmentScores(input: Partial<AiModelFormInput>) {
  const datasetReadiness = 87;
  const modelReadiness = 90;
  const deploymentReadiness = 89;
  const governanceReadiness = 91;
  const performanceScore = 93;

  const overallAiModelScore = Math.round(
    datasetReadiness * 0.2 +
      modelReadiness * 0.25 +
      deploymentReadiness * 0.2 +
      governanceReadiness * 0.15 +
      performanceScore * 0.2
  );

  return {
    datasetReadinessScore: datasetReadiness,
    featureReadinessScore: 88,
    modelDesignScore: modelReadiness,
    trainingScore: 91,
    evaluationScore: 91,
    governanceScore: governanceReadiness,
    deploymentReadinessScore: deploymentReadiness,
    aiOverallScore: 92,
    overallAiModelScore: overallAiModelScore,
  };
}

export const DEFAULT_RECORD: AiModelRecord = {
  id: "",
  aiModelDevelopmentId: "",
  formCode: "",
  aiProjectName: "",
  modelVersion: "",
  workflowStatus: "Draft",
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProductId: "",
  linkedCloudPlatformId: "",
  linkedDataEngineeringId: "",
  linkedSoftwareDevId: "",
  linkedApiDevId: "",
  aiLeadEngineerName: "",
  aiLeadEngineerAvatar: "",
  businessUnit: "",
  businessObjective: "",
  aiUseCase: "",
  targetUsers: [],
  problemStatement: "",
  expectedBusinessOutcome: "",
  developmentStatus: "",
  datasetReadinessScore: 0,
  featureReadinessScore: 0,
  modelDesignScore: 0,
  trainingScore: 0,
  evaluationScore: 0,
  governanceScore: 0,
  deploymentReadinessScore: 0,
  aiOverallScore: 0,
  overallAiModelScore: 0,
  datasetConfig: {
    datasetName: "",
    datasetSource: "",
    datasetSize: "",
    dataFormat: "",
    trainDataset: "",
    valDataset: "",
    testDataset: "",
    dataQualityScore: 0,
    completeness: 0,
    consistency: 0,
    accuracy: 0,
    timeliness: 0,
    uniqueness: 0,
  },
  featureConfig: {
    selectionMethod: "",
    extraction: "",
    scaling: "",
    preprocessing: "",
    missingValueStrategy: "",
    featureReadinessScore: 0,
  },
  architectureConfig: {
    aiCategory: "",
    modelType: "",
    framework: "",
    language: "",
    hyperparameters: "",
    modelDesignScore: 0,
  },
  trainingMetrics: {
    strategy: "",
    optimizer: "",
    lossFunction: "",
    batchSize: 0,
    epochs: 0,
    gpuUtilization: "",
    trainingStatus: "",
    trainingScore: 0,
    learningCurve: [],
  },
  evaluationMetrics: {
    accuracy: 0,
    precision: 0,
    recall: 0,
    f1Score: 0,
    rocAuc: 0,
    confusionMatrix: [],
    evaluationScore: 0,
  },
  governancePolicy: {
    explainabilityMethod: "",
    biasDetection: "",
    fairnessAssessment: "",
    privacyCompliance: "",
    ethicalReview: "",
    riskClassification: "",
    governanceScore: 0,
  },
  mlopsDeployment: {
    platform: "",
    containerization: "",
    registry: "",
    cicdPipeline: "",
    monitoringPlatform: "",
    inferenceEndpoint: "",
    deploymentStatus: "",
    deploymentReadinessScore: 0,
  },
  aiAssessment: {
    aiPerformanceScore: 0,
    aiRobustnessReview: "",
    aiSecurityReview: "",
    aiDriftPrediction: "",
    aiOptimizationSuggestions: "",
    aiExplainabilityReview: "",
    aiOverallScore: 0,
  },
  readinessSummary: {
    datasetReadiness: 0,
    modelReadiness: 0,
    deploymentReadiness: 0,
    governanceReadiness: 0,
    overallAiModelScore: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ role: "AI Lead Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Data Scientist", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "MLOps Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Cloud Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Software Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Product Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CTO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }],
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;


export const getAiModelDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: AiModelRecord }> => {
    const result = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_RECORD };
  }
);

export const saveAiModelDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<AiModelFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: AiModelRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_RECORD;
    const merged = { ...base, ...data.input };
    const scores = calculateAiModelDevelopmentScores(merged as any);
    const record = {
      ...merged,
      ...scores,
      projectName: (base as any).aiProjectName ?? "",
      ownerName: (base as any).aiLeadEngineerName ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).aiModelDevelopmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitAiModelDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: AiModelRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_RECORD };
  });

export const reviewAiModelDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: AiModelApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: AiModelRecord }> => {
    const result = (withDefaults(DEFAULT_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "AI Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
