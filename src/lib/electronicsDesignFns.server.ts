import { createServerFn } from "@tanstack/react-start";
import type {
  ElectronicsDesignApprovalDecision,
  ElectronicsDesignFormInput,
  ElectronicsDesignRecord,
  ElectronicsDesignStage,
  ElectronicsDesignStatus,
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
const MODULE_TYPE = "electronics-design";

/** Scores are form completion per section (share of fields filled in); there is no AI review behind them yet. */
export function calculateElectronicsDesignScores(input: Partial<ElectronicsDesignFormInput>) {
  const { pct, overall, overallPct, highlights } = scoreSections(input, {
    general: {
      label: "Design overview",
      fields: ["productName", "electronicsDesignObjective", "designScope", "applicableStandards", "designMethodology", "productCategory", "designStatus"],
    },
    architecture: {
      label: "Architecture and components",
      fields: [
        "electronicSystemName", "functionalBlocks", "boardArchitecture", "signalInterfaces", "communicationInterfaces",
        "powerDomains", "architectureStatus", "microcontrollerProcessor", "memoryDevices", "powerDevices",
        "passiveComponents", "sensors", "communicationModules", "componentLifecycleStatus",
      ],
    },
    circuit: {
      label: "Circuit and PCB",
      fields: [
        "circuitName", "circuitCategory", "inputVoltage", "outputVoltage", "operatingFrequency", "currentRating", "circuitStatus",
        "pcbType", "estimatedLayerCount", "boardDimensions", "componentPlacementStrategy", "thermalManagementMethod", "highSpeedSignalDesign",
      ],
    },
    interfaces: {
      label: "Hardware interfaces",
      fields: ["gpioInterfaces", "adcDacInterfaces", "pwmOutputs", "canInterfaceStatus", "ethernetInterfaceStatus", "busInterfaces", "hardwareInterfaceStatus"],
    },
    reliability: {
      label: "Signal integrity and reliability",
      fields: ["signalIntegrityAnalysis", "powerIntegrityAnalysis", "noiseReductionStrategy", "clockDistribution", "reliabilityTarget", "mtbfTarget", "verifications"],
    },
  });

  return {
    summary: {
      overallElectronicsDesignScore: overallPct,
      architectureReadiness: pct.architecture,
      circuitReadiness: pct.circuit,
      hardwareInterfaceScore: pct.interfaces,
      reliabilityScore: pct.reliability,
      recommendation: completionRecommendation(overall, "Proceed to PCB Layout Design"),
    },
    aiAssessment: {
      aiOverallElectronicsScore: overallPct,
      aiDesignQualityScore: pct.general,
      aiComponentOptimization: pct.architecture,
      aiCircuitReview: pct.circuit,
      aiSignalIntegrityAnalysis: pct.reliability,
      aiThermalRecommendations: pct.circuit,
      aiReliabilityPrediction: pct.reliability,
    },
    keyHighlights: highlights,
  };
}

const DEFAULT_ELECTRONICS_DESIGN_INPUT: ElectronicsDesignFormInput = {
  productName: "",
  electronicsDesignObjective: "",
  designScope: "",
  applicableStandards: [],
  designMethodology: "",
  productCategory: "",
  designStatus: "",
  productRenderUrl: "",
  electronicSystemName: "",
  functionalBlocks: "",
  boardArchitecture: "",
  signalInterfaces: "",
  communicationInterfaces: [],
  powerDomains: "",
  architectureStatus: "",
  systemDiagramUrl: "",
  microcontrollerProcessor: "",
  memoryDevices: "",
  powerDevices: "",
  passiveComponents: "",
  sensors: "",
  communicationModules: "",
  componentLifecycleStatus: "",
  circuitName: "",
  circuitCategory: "",
  inputVoltage: "",
  outputVoltage: "",
  operatingFrequency: "",
  currentRating: "",
  circuitStatus: "",
  circuitSchematicUrl: "",
  pcbType: "",
  estimatedLayerCount: 0,
  boardDimensions: "",
  componentPlacementStrategy: "",
  thermalManagementMethod: "",
  highSpeedSignalDesign: "",
  pcbStackupDiagramUrl: "",
  pcbReadinessScore: 0,
  gpioInterfaces: "",
  adcDacInterfaces: "",
  pwmOutputs: "",
  canInterfaceStatus: "",
  ethernetInterfaceStatus: "",
  busInterfaces: [],
  hardwareInterfaceStatus: "",
  hardwareInterfaceScore: 0,
  signalIntegrityAnalysis: "",
  powerIntegrityAnalysis: "",
  noiseReductionStrategy: "",
  clockDistribution: "",
  reliabilityTarget: "",
  mtbfTarget: "",
  reliabilityScore: 0,
  verifications: [],
  verificationScore: 0,
  waveformPlotUrl: "",
  aiAssessment: {
    aiOverallElectronicsScore: 0,
    aiDesignQualityScore: 0,
    aiComponentOptimization: 0,
    aiCircuitReview: 0,
    aiSignalIntegrityAnalysis: 0,
    aiThermalRecommendations: 0,
    aiReliabilityPrediction: 0,
  },
  summary: {
    overallElectronicsDesignScore: 0,
    architectureReadiness: 0,
    circuitReadiness: 0,
    hardwareInterfaceScore: 0,
    reliabilityScore: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Electronics Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Electrical Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Embedded Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "Hardware Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "Quality Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

const DEFAULT_MOCK_RECORD: ElectronicsDesignRecord = {
  id: "",
  designId: "",
  formCode: "",
  designProjectName: "",
  designVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedElectricalDesignId: "",
  linkedElectricalDesignTitle: "",
  linkedProductArchitectureId: "",
  linkedProductArchitectureTitle: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  businessUnit: "",
  electronicsEngineerId: "",
  electronicsEngineerName: "",
  electronicsEngineerAvatar: "",
  lastUpdated: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    productName: "",
    electronicsDesignObjective: "",
    designScope: "",
    applicableStandards: [],
    designMethodology: "",
    productCategory: "",
    designStatus: "",
    productRenderUrl: "",
    electronicSystemName: "",
    functionalBlocks: "",
    boardArchitecture: "",
    signalInterfaces: "",
    communicationInterfaces: [],
    powerDomains: "",
    architectureStatus: "",
    systemDiagramUrl: "",
    microcontrollerProcessor: "",
    memoryDevices: "",
    powerDevices: "",
    passiveComponents: "",
    sensors: "",
    communicationModules: "",
    componentLifecycleStatus: "",
    circuitName: "",
    circuitCategory: "",
    inputVoltage: "",
    outputVoltage: "",
    operatingFrequency: "",
    currentRating: "",
    circuitStatus: "",
    circuitSchematicUrl: "",
    pcbType: "",
    estimatedLayerCount: 0,
    boardDimensions: "",
    componentPlacementStrategy: "",
    thermalManagementMethod: "",
    highSpeedSignalDesign: "",
    pcbStackupDiagramUrl: "",
    pcbReadinessScore: 0,
    gpioInterfaces: "",
    adcDacInterfaces: "",
    pwmOutputs: "",
    canInterfaceStatus: "",
    ethernetInterfaceStatus: "",
    busInterfaces: [],
    hardwareInterfaceStatus: "",
    hardwareInterfaceScore: 0,
    signalIntegrityAnalysis: "",
    powerIntegrityAnalysis: "",
    noiseReductionStrategy: "",
    clockDistribution: "",
    reliabilityTarget: "",
    mtbfTarget: "",
    reliabilityScore: 0,
    verifications: [],
    verificationScore: 0,
    waveformPlotUrl: "",
    aiAssessment: {
      aiOverallElectronicsScore: 0,
      aiDesignQualityScore: 0,
      aiComponentOptimization: 0,
      aiCircuitReview: 0,
      aiSignalIntegrityAnalysis: 0,
      aiThermalRecommendations: 0,
      aiReliabilityPrediction: 0,
    },
    summary: {
      overallElectronicsDesignScore: 0,
      architectureReadiness: 0,
      circuitReadiness: 0,
      hardwareInterfaceScore: 0,
      reliabilityScore: 0,
      recommendation: "",
    },
    attachments: [],
    reviewers: [{ id: "rev-1", role: "Electronics Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Electrical Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Embedded Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "Hardware Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "Quality Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  ...calculateElectronicsDesignScores(DEFAULT_ELECTRONICS_DESIGN_INPUT),
  linkedPcbLayoutId: null,
  approvalDecision: null,
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;

export const getElectronicsDesignFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: ElectronicsDesignRecord }> => {
    const result = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_MOCK_RECORD };
  }
);

export const saveElectronicsDesignDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<ElectronicsDesignFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ElectronicsDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_MOCK_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateElectronicsDesignScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).designProjectName ?? "",
      ownerName: (base as any).electronicsEngineerName ?? "",
      recordCode: (base as any).id ?? (base as any).designId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const advanceElectronicsDesignStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: ElectronicsDesignStage }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ElectronicsDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_MOCK_RECORD;
    const stageMap: Record<string, { label: string; stageNumber: number }> = {
      electronic_system_architecture: { label: "Stage 1: Electronic System Architecture", stageNumber: 1 },
      component_selection_circuit_design: { label: "Stage 2: Component Selection & Circuit Design", stageNumber: 2 },
      verification_simulation: { label: "Stage 3: Verification & Simulation", stageNumber: 3 },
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
      ownerName: base.electronicsEngineerName ?? "",
      recordCode: base.id ?? base.designId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitElectronicsDesignFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: ElectronicsDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_MOCK_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_MOCK_RECORD };
  });

export const reviewElectronicsDesignFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: ElectronicsDesignApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ElectronicsDesignRecord }> => {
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
