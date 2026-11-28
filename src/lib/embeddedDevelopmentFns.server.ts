import { createServerFn } from "@tanstack/react-start";
import type {
  EmbeddedDevelopmentApprovalDecision,
  EmbeddedDevelopmentFormInput,
  EmbeddedDevelopmentRecord,
  EmbeddedDevelopmentStage,
  EmbeddedDevelopmentStatus,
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
const MODULE_TYPE = "embedded-development";

/** Scores are form completion per section (share of fields filled in); there is no AI review behind them yet. */
export function calculateEmbeddedDevelopmentScores(input: Partial<EmbeddedDevelopmentFormInput>) {
  const { pct, overall, overallPct, highlights } = scoreSections(input, {
    general: {
      label: "Project overview",
      fields: ["productName", "embeddedSystemName", "developmentObjective", "firmwareScope", "applicableStandards", "developmentMethodology", "developmentStatus"],
    },
    hardware: {
      label: "Hardware platform",
      fields: ["microcontrollerSoc", "cpuArchitecture", "clockFrequency", "flashMemory", "sram", "externalMemory", "hardwareStatus", "interfacesList", "wirelessInterfaces"],
    },
    firmware: {
      label: "Firmware architecture",
      fields: ["firmwareArchitecture", "bootloader", "bsp", "deviceDrivers", "middlewareComponents", "applicationModules", "firmwareStatus", "functionalModulesList"],
    },
    rtos: {
      label: "RTOS and scheduling",
      fields: ["rtosPlatform", "numberOfTasks", "schedulingMethod", "taskPriorities", "interruptManagement", "memoryManagement", "rtosStatus", "taskDistribution", "high", "medium", "low"],
    },
    security: {
      label: "Security and safety",
      fields: ["secureBoot", "firmwareEncryption", "secureKeyStorage", "watchdogConfiguration", "functionalSafetyStandards", "cybersecurityStandards"],
    },
    testing: { label: "Testing", fields: ["testItems", "codeCoverage", "testReportSummary"] },
  });

  return {
    summary: {
      overallEmbeddedScore: overallPct,
      firmwareReadiness: pct.firmware,
      hardwareCompatibility: pct.hardware,
      performanceScore: pct.rtos,
      securityScore: pct.security,
      recommendation: completionRecommendation(overall, "Proceed to Firmware Development"),
    },
    aiAssessment: {
      aiOverallEmbeddedScore: overallPct,
      aiFirmwareQualityScore: pct.firmware,
      aiCodeOptimization: pct.testing,
      aiMemoryOptimization: pct.rtos,
      aiTimingAnalysis: pct.rtos,
    },
    keyHighlights: highlights,
  };
}

const DEFAULT_EMBEDDED_DEVELOPMENT_INPUT: EmbeddedDevelopmentFormInput = {
  productName: "",
  embeddedSystemName: "",
  developmentObjective: "",
  firmwareScope: "",
  applicableStandards: [],
  developmentMethodology: "",
  developmentStatus: "",
  hardwareBoardImageUrl: "",
  microcontrollerSoc: "",
  cpuArchitecture: "",
  clockFrequency: "",
  flashMemory: "",
  sram: "",
  externalMemory: "",
  hardwareStatus: "",
  hardwarePlatformDiagramUrl: "",
  firmwareArchitecture: "",
  bootloader: "",
  bsp: "",
  deviceDrivers: "",
  middlewareComponents: "",
  applicationModules: "",
  firmwareStatus: "",
  layeredArchitectureDiagramUrl: "",
  rtosPlatform: "",
  numberOfTasks: 0,
  schedulingMethod: "",
  taskPriorities: "",
  interruptManagement: "",
  memoryManagement: "",
  rtosStatus: "",
  taskDistribution: {
    high: 0,
    medium: 0,
    low: 0,
  },
  interfacesList: [],
  wirelessInterfaces: [],
  functionalModulesList: [],
  secureBoot: "",
  firmwareEncryption: "",
  secureKeyStorage: "",
  watchdogConfiguration: "",
  functionalSafetyStandards: [],
  cybersecurityStandards: [],
  securityReadinessScore: 0,
  testItems: [],
  codeCoverage: 0,
  testReportSummary: "",
  validationScore: 0,
  aiAssessment: {
    aiOverallEmbeddedScore: 0,
    aiFirmwareQualityScore: 0,
    aiCodeOptimization: 0,
    aiMemoryOptimization: 0,
    aiTimingAnalysis: 0,
  },
  summary: {
    overallEmbeddedScore: 0,
    firmwareReadiness: 0,
    hardwareCompatibility: 0,
    performanceScore: 0,
    securityScore: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Embedded Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Electronics Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Firmware Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "System Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "QA Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

const DEFAULT_MOCK_RECORD: EmbeddedDevelopmentRecord = {
  id: "",
  developmentId: "",
  formCode: "",
  developmentProjectName: "",
  firmwareVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedElectronicsDesignId: "",
  linkedElectronicsDesignTitle: "",
  linkedElectricalDesignId: "",
  linkedElectricalDesignTitle: "",
  linkedProductArchitectureId: "",
  linkedProductArchitectureTitle: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  businessUnit: "",
  embeddedEngineerId: "",
  embeddedEngineerName: "",
  embeddedEngineerAvatar: "",
  lastUpdated: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    productName: "",
    embeddedSystemName: "",
    developmentObjective: "",
    firmwareScope: "",
    applicableStandards: [],
    developmentMethodology: "",
    developmentStatus: "",
    hardwareBoardImageUrl: "",
    microcontrollerSoc: "",
    cpuArchitecture: "",
    clockFrequency: "",
    flashMemory: "",
    sram: "",
    externalMemory: "",
    hardwareStatus: "",
    hardwarePlatformDiagramUrl: "",
    firmwareArchitecture: "",
    bootloader: "",
    bsp: "",
    deviceDrivers: "",
    middlewareComponents: "",
    applicationModules: "",
    firmwareStatus: "",
    layeredArchitectureDiagramUrl: "",
    rtosPlatform: "",
    numberOfTasks: 0,
    schedulingMethod: "",
    taskPriorities: "",
    interruptManagement: "",
    memoryManagement: "",
    rtosStatus: "",
    taskDistribution: {
      high: 0,
      medium: 0,
      low: 0,
    },
    interfacesList: [],
    wirelessInterfaces: [],
    functionalModulesList: [],
    secureBoot: "",
    firmwareEncryption: "",
    secureKeyStorage: "",
    watchdogConfiguration: "",
    functionalSafetyStandards: [],
    cybersecurityStandards: [],
    securityReadinessScore: 0,
    testItems: [],
    codeCoverage: 0,
    testReportSummary: "",
    validationScore: 0,
    aiAssessment: {
      aiOverallEmbeddedScore: 0,
      aiFirmwareQualityScore: 0,
      aiCodeOptimization: 0,
      aiMemoryOptimization: 0,
      aiTimingAnalysis: 0,
    },
    summary: {
      overallEmbeddedScore: 0,
      firmwareReadiness: 0,
      hardwareCompatibility: 0,
      performanceScore: 0,
      securityScore: 0,
      recommendation: "",
    },
    attachments: [],
    reviewers: [{ id: "rev-1", role: "Embedded Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Electronics Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Firmware Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "System Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "QA Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  ...calculateEmbeddedDevelopmentScores(DEFAULT_EMBEDDED_DEVELOPMENT_INPUT),
  linkedSystemIntegrationId: null,
  approvalDecision: null,
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;

export const getEmbeddedDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: EmbeddedDevelopmentRecord }> => {
    const result = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_MOCK_RECORD };
  }
);

export const saveEmbeddedDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<EmbeddedDevelopmentFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: EmbeddedDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_MOCK_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateEmbeddedDevelopmentScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).developmentProjectName ?? "",
      ownerName: (base as any).embeddedEngineerName ?? "",
      recordCode: (base as any).id ?? (base as any).developmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const advanceEmbeddedDevelopmentStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: EmbeddedDevelopmentStage }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: EmbeddedDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_MOCK_RECORD;
    const stageMap: Record<string, { label: string; stageNumber: number }> = {
      platform_configuration: { label: "Stage 1: Platform Configuration", stageNumber: 1 },
      firmware_development: { label: "Stage 2: Firmware Development", stageNumber: 2 },
      testing_validation: { label: "Stage 3: Testing & Validation", stageNumber: 3 },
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
      projectName: base.developmentProjectName ?? "",
      ownerName: base.embeddedEngineerName ?? "",
      recordCode: base.id ?? base.developmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitEmbeddedDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: EmbeddedDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_MOCK_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_MOCK_RECORD };
  });

export const reviewEmbeddedDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: EmbeddedDevelopmentApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: EmbeddedDevelopmentRecord }> => {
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
