import { createServerFn } from "@tanstack/react-start";
import type {
  SoftwareDevelopmentApprovalDecision,
  SoftwareDevelopmentFormInput,
  SoftwareDevelopmentRecord,
  SoftwareDevelopmentStage,
  SoftwareDevelopmentStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "software-development";

export function calculateSoftwareDevelopmentScores(input: Partial<SoftwareDevelopmentFormInput>) {
  const developmentProgress = 88;
  const architectureReadiness = input.technologyReadinessScore ?? 87;
  const testingReadiness = Math.round(input.codeCoverage ?? 87.5);
  const deploymentReadiness = input.securityScore ?? 90;

  const overallSoftwareScore = Math.round(
    developmentProgress * 0.25 +
      architectureReadiness * 0.25 +
      testingReadiness * 0.25 +
      deploymentReadiness * 0.25
  );

  const aiCodeQualityScore = 88;
  const aiArchitectureAssessment = architectureReadiness;
  const aiPerformanceOptimization = 86;
  const aiSecurityAssessment = deploymentReadiness;
  const aiMaintainabilityAnalysis = 88;
  const aiTechnicalDebtAnalysis = 85;
  const aiOverallSoftwareScore = overallSoftwareScore;

  const highlights: string[] = [];
  highlights.push("Microservices architecture implemented");
  highlights.push("CI/CD pipeline with 95% automation");
  highlights.push(`Code coverage achieved ${testingReadiness}%`);
  highlights.push("Security score improved by 12%");
  highlights.push("All critical and major tests passed");

  return {
    summary: {
      overallSoftwareScore,
      developmentProgress,
      architectureReadiness,
      testingReadiness,
      deploymentReadiness,
      recommendation: "Proceed to System Integration",
    },
    aiAssessment: {
      aiOverallSoftwareScore,
      aiCodeQualityScore,
      aiArchitectureAssessment,
      aiPerformanceOptimization,
      aiSecurityAssessment,
      aiMaintainabilityAnalysis,
      aiTechnicalDebtAnalysis,
    },
    keyHighlights: highlights,
  };
}

const DEFAULT_SOFTWARE_DEVELOPMENT_INPUT: SoftwareDevelopmentFormInput = {
  productName: "",
  softwareName: "",
  developmentObjective: "",
  businessRequirements: "",
  functionalRequirements: "",
  nonFunctionalRequirements: "",
  developmentStatus: "",
  techStackImageUrl: "",
  architectureStyle: "",
  applicationArchitecture: "",
  backendArchitecture: "",
  frontendArchitecture: "",
  microservicesCount: 0,
  middleware: "",
  architectureStatus: "",
  softwareArchitectureDiagramUrl: "",
  frontendFramework: "",
  backendFramework: "",
  programmingLanguages: [],
  database: "",
  cloudPlatform: "",
  containerPlatform: "",
  technologyReadinessScore: 0,
  apiTypesList: [],
  apiGateway: "",
  thirdPartyApis: [],
  erpIntegration: "",
  apiStatus: "",
  databaseType: "",
  databaseSchemaLink: "",
  masterTablesCount: 0,
  transactionTablesCount: 0,
  dataRetentionPolicy: "",
  backupStrategy: "",
  databaseReadinessScore: 0,
  sourceCodeRepository: "",
  branchStrategy: "",
  cicdPlatform: "",
  buildPipeline: "",
  deploymentStrategy: "",
  monitoringPlatform: "",
  devOpsStatus: "",
  pipelineStages: [],
  environments: [],
  authenticationMethod: "",
  authorizationModel: "",
  encryptionStandard: "",
  apiSecurity: "",
  secureCodingStandard: "",
  regulatoryComplianceTags: [],
  securityScore: 0,
  testItems: [],
  codeCoverage: 0,
  aiAssessment: {
    aiOverallSoftwareScore: 0,
    aiCodeQualityScore: 0,
    aiArchitectureAssessment: 0,
    aiPerformanceOptimization: 0,
    aiSecurityAssessment: 0,
    aiMaintainabilityAnalysis: 0,
    aiTechnicalDebtAnalysis: 0,
  },
  summary: {
    overallSoftwareScore: 0,
    developmentProgress: 0,
    architectureReadiness: 0,
    testingReadiness: 0,
    deploymentReadiness: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Software Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Development Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "DevOps Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "QA Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "Cybersecurity Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-6", role: "Product Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

const DEFAULT_MOCK_RECORD: SoftwareDevelopmentRecord = {
  id: "",
  softwareId: "",
  formCode: "",
  softwareProjectName: "",
  softwareVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedProductArchitectureId: "",
  linkedProductArchitectureTitle: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedProductRoadmapId: "",
  linkedProductRoadmapTitle: "",
  linkedFirmwareDevelopmentId: "",
  linkedFirmwareDevelopmentTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  businessUnit: "",
  softwareArchitectId: "",
  softwareArchitectName: "",
  softwareArchitectAvatar: "",
  lastUpdated: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    productName: "",
    softwareName: "",
    developmentObjective: "",
    businessRequirements: "",
    functionalRequirements: "",
    nonFunctionalRequirements: "",
    developmentStatus: "",
    techStackImageUrl: "",
    architectureStyle: "",
    applicationArchitecture: "",
    backendArchitecture: "",
    frontendArchitecture: "",
    microservicesCount: 0,
    middleware: "",
    architectureStatus: "",
    softwareArchitectureDiagramUrl: "",
    frontendFramework: "",
    backendFramework: "",
    programmingLanguages: [],
    database: "",
    cloudPlatform: "",
    containerPlatform: "",
    technologyReadinessScore: 0,
    apiTypesList: [],
    apiGateway: "",
    thirdPartyApis: [],
    erpIntegration: "",
    apiStatus: "",
    databaseType: "",
    databaseSchemaLink: "",
    masterTablesCount: 0,
    transactionTablesCount: 0,
    dataRetentionPolicy: "",
    backupStrategy: "",
    databaseReadinessScore: 0,
    sourceCodeRepository: "",
    branchStrategy: "",
    cicdPlatform: "",
    buildPipeline: "",
    deploymentStrategy: "",
    monitoringPlatform: "",
    devOpsStatus: "",
    pipelineStages: [],
    environments: [],
    authenticationMethod: "",
    authorizationModel: "",
    encryptionStandard: "",
    apiSecurity: "",
    secureCodingStandard: "",
    regulatoryComplianceTags: [],
    securityScore: 0,
    testItems: [],
    codeCoverage: 0,
    aiAssessment: {
      aiOverallSoftwareScore: 0,
      aiCodeQualityScore: 0,
      aiArchitectureAssessment: 0,
      aiPerformanceOptimization: 0,
      aiSecurityAssessment: 0,
      aiMaintainabilityAnalysis: 0,
      aiTechnicalDebtAnalysis: 0,
    },
    summary: {
      overallSoftwareScore: 0,
      developmentProgress: 0,
      architectureReadiness: 0,
      testingReadiness: 0,
      deploymentReadiness: 0,
      recommendation: "",
    },
    attachments: [],
    reviewers: [{ id: "rev-1", role: "Software Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Development Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "DevOps Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "QA Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "Cybersecurity Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-6", role: "Product Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  ...calculateSoftwareDevelopmentScores(DEFAULT_SOFTWARE_DEVELOPMENT_INPUT),
  linkedSystemIntegrationId: null,
  approvalDecision: null,
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;

export const getSoftwareDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: SoftwareDevelopmentRecord }> => {
    const result = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_MOCK_RECORD };
  }
);

export const saveSoftwareDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<SoftwareDevelopmentFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: SoftwareDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_MOCK_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateSoftwareDevelopmentScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).softwareProjectName ?? "",
      ownerName: (base as any).softwareArchitectName ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).softwareId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const advanceSoftwareDevelopmentStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: SoftwareDevelopmentStage }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: SoftwareDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_MOCK_RECORD;
    const stageMap: Record<string, { label: string; stageNumber: number }> = {
      software_architecture_planning: { label: "Stage 1: Software Architecture & Planning", stageNumber: 1 },
      development_integration: { label: "Stage 2: Development & Integration", stageNumber: 2 },
      testing_deployment: { label: "Stage 3: Testing & Deployment", stageNumber: 3 },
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
      projectName: base.softwareProjectName ?? "",
      ownerName: base.softwareArchitectName ?? "Rahul Sharma",
      recordCode: base.id ?? base.softwareId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitSoftwareDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: SoftwareDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_MOCK_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_MOCK_RECORD };
  });

export const reviewSoftwareDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: SoftwareDevelopmentApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: SoftwareDevelopmentRecord }> => {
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
