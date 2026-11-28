import { createServerFn } from "@tanstack/react-start";
import type {
  FirmwareDevelopmentApprovalDecision,
  FirmwareDevelopmentFormInput,
  FirmwareDevelopmentRecord,
  FirmwareDevelopmentStage,
  FirmwareDevelopmentStatus,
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
const MODULE_TYPE = "firmware-development";

/** Scores are form completion per section (share of fields filled in); there is no AI review behind them yet. */
export function calculateFirmwareDevelopmentScores(input: Partial<FirmwareDevelopmentFormInput>) {
  const { pct, overall, overallPct, highlights } = scoreSections(input, {
    general: {
      label: "Project overview",
      fields: ["productName", "firmwareName", "firmwareObjective", "developmentScope", "supportedHardware", "programmingLanguage", "developmentStatus"],
    },
    architecture: {
      label: "Architecture and protocols",
      fields: [
        "firmwareArchitecture", "bootloaderVersion", "halVersion", "bspVersion", "middlewareStack", "applicationFramework",
        "architectureStatus", "modules", "communicationInterfacesList", "wirelessTags", "protocolStackStatus",
      ],
    },
    diagnostics: {
      label: "Diagnostics and safety",
      fields: ["selfTestFunctions", "dtcSupportCount", "faultHandling", "watchdogStrategy", "errorRecovery", "functionalSafetyText"],
    },
    security: {
      label: "Security",
      fields: ["secureBoot", "firmwareSigning", "secureOtaUpdate", "encryptionMethod", "authenticationMethod", "vulnerabilityAssessment"],
    },
    testing: { label: "Testing", fields: ["testItems", "codeCoverage", "memoryLeakAnalysis", "testStatus"] },
    release: {
      label: "Release",
      fields: ["releaseType", "buildNumber", "gitCommitReference", "otaPackageName", "otaPackageSize", "releaseDate", "releaseStatus"],
    },
  });

  return {
    summary: {
      overallFirmwareScore: overallPct,
      firmwareReadiness: pct.architecture,
      codeQuality: pct.diagnostics,
      securityReadiness: pct.security,
      testCoverage: pct.testing,
      recommendation: completionRecommendation(overall, "Proceed to Hardware Bring-up"),
    },
    aiAssessment: {
      aiOverallFirmwareScore: overallPct,
      aiCodeQualityScore: pct.diagnostics,
      aiPerformanceOptimization: pct.architecture,
      aiMemoryOptimization: pct.testing,
      aiSecurityAnalysis: pct.security,
      aiBugPrediction: pct.testing,
      aiMaintainabilityScore: pct.release,
    },
    keyHighlights: highlights,
  };
}

const DEFAULT_FIRMWARE_DEVELOPMENT_INPUT: FirmwareDevelopmentFormInput = {
  productName: "",
  firmwareName: "",
  firmwareObjective: "",
  developmentScope: "",
  supportedHardware: [],
  programmingLanguage: [],
  developmentStatus: "",
  mcuChipImageUrl: "",
  firmwareArchitecture: "",
  bootloaderVersion: "",
  halVersion: "",
  bspVersion: "",
  middlewareStack: "",
  applicationFramework: "",
  architectureStatus: "",
  layeredArchitectureDiagramUrl: "",
  modules: [],
  communicationInterfacesList: [],
  wirelessTags: [],
  protocolStackStatus: "",
  selfTestFunctions: "",
  dtcSupportCount: 0,
  faultHandling: "",
  watchdogStrategy: "",
  errorRecovery: "",
  functionalSafetyText: "",
  diagnosticReadinessScore: 0,
  secureBoot: "",
  firmwareSigning: "",
  secureOtaUpdate: "",
  encryptionMethod: "",
  authenticationMethod: "",
  vulnerabilityAssessment: "",
  securityScore: 0,
  testItems: [],
  codeCoverage: 0,
  memoryLeakAnalysis: "",
  testStatus: "",
  releaseType: "",
  buildNumber: "",
  gitCommitReference: "",
  releaseNotesUrl: "",
  otaPackageName: "",
  otaPackageSize: "",
  releaseDate: "",
  releaseStatus: "",
  aiAssessment: {
    aiOverallFirmwareScore: 0,
    aiCodeQualityScore: 0,
    aiPerformanceOptimization: 0,
    aiMemoryOptimization: 0,
    aiSecurityAnalysis: 0,
    aiBugPrediction: 0,
    aiMaintainabilityScore: 0,
  },
  summary: {
    overallFirmwareScore: 0,
    firmwareReadiness: 0,
    codeQuality: 0,
    securityReadiness: 0,
    testCoverage: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Firmware Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Embedded Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Electronics Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "QA Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "Cybersecurity Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

const DEFAULT_MOCK_RECORD: FirmwareDevelopmentRecord = {
  id: "",
  firmwareId: "",
  formCode: "",
  firmwareProjectName: "",
  firmwareVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedEmbeddedDevelopmentId: "",
  linkedEmbeddedDevelopmentTitle: "",
  linkedElectronicsDesignId: "",
  linkedElectronicsDesignTitle: "",
  linkedProductArchitectureId: "",
  linkedProductArchitectureTitle: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  businessUnit: "",
  firmwareLeadId: "",
  firmwareLeadName: "",
  firmwareLeadAvatar: "",
  lastUpdated: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    productName: "",
    firmwareName: "",
    firmwareObjective: "",
    developmentScope: "",
    supportedHardware: [],
    programmingLanguage: [],
    developmentStatus: "",
    mcuChipImageUrl: "",
    firmwareArchitecture: "",
    bootloaderVersion: "",
    halVersion: "",
    bspVersion: "",
    middlewareStack: "",
    applicationFramework: "",
    architectureStatus: "",
    layeredArchitectureDiagramUrl: "",
    modules: [],
    communicationInterfacesList: [],
    wirelessTags: [],
    protocolStackStatus: "",
    selfTestFunctions: "",
    dtcSupportCount: 0,
    faultHandling: "",
    watchdogStrategy: "",
    errorRecovery: "",
    functionalSafetyText: "",
    diagnosticReadinessScore: 0,
    secureBoot: "",
    firmwareSigning: "",
    secureOtaUpdate: "",
    encryptionMethod: "",
    authenticationMethod: "",
    vulnerabilityAssessment: "",
    securityScore: 0,
    testItems: [],
    codeCoverage: 0,
    memoryLeakAnalysis: "",
    testStatus: "",
    releaseType: "",
    buildNumber: "",
    gitCommitReference: "",
    releaseNotesUrl: "",
    otaPackageName: "",
    otaPackageSize: "",
    releaseDate: "",
    releaseStatus: "",
    aiAssessment: {
      aiOverallFirmwareScore: 0,
      aiCodeQualityScore: 0,
      aiPerformanceOptimization: 0,
      aiMemoryOptimization: 0,
      aiSecurityAnalysis: 0,
      aiBugPrediction: 0,
      aiMaintainabilityScore: 0,
    },
    summary: {
      overallFirmwareScore: 0,
      firmwareReadiness: 0,
      codeQuality: 0,
      securityReadiness: 0,
      testCoverage: 0,
      recommendation: "",
    },
    attachments: [],
    reviewers: [{ id: "rev-1", role: "Firmware Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Embedded Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Electronics Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "QA Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "Cybersecurity Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  ...calculateFirmwareDevelopmentScores(DEFAULT_FIRMWARE_DEVELOPMENT_INPUT),
  linkedHardwareBringupId: null,
  approvalDecision: null,
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;

export const getFirmwareDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: FirmwareDevelopmentRecord }> => {
    const result = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_MOCK_RECORD };
  }
);

export const saveFirmwareDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<FirmwareDevelopmentFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: FirmwareDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_MOCK_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateFirmwareDevelopmentScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).firmwareProjectName ?? "",
      ownerName: (base as any).firmwareLeadName ?? "",
      recordCode: (base as any).id ?? (base as any).firmwareId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const advanceFirmwareDevelopmentStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: FirmwareDevelopmentStage }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: FirmwareDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_MOCK_RECORD;
    const stageMap: Record<string, { label: string; stageNumber: number }> = {
      firmware_architecture_implementation: { label: "Stage 1: Firmware Architecture & Implementation", stageNumber: 1 },
      communication_security: { label: "Stage 2: Communication & Security", stageNumber: 2 },
      testing_release: { label: "Stage 3: Testing & Release", stageNumber: 3 },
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
      projectName: base.firmwareProjectName ?? "",
      ownerName: base.firmwareLeadName ?? "",
      recordCode: base.id ?? base.firmwareId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitFirmwareDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: FirmwareDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_MOCK_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_MOCK_RECORD };
  });

export const reviewFirmwareDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: FirmwareDevelopmentApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: FirmwareDevelopmentRecord }> => {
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
