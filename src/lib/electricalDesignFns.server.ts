import { createServerFn } from "@tanstack/react-start";
import type {
  ElectricalDesignApprovalDecision,
  ElectricalDesignFormInput,
  ElectricalDesignRecord,
  ElectricalDesignStage,
  ElectricalDesignStatus,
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
const MODULE_TYPE = "electrical-design";

/** Scores are form completion per section (share of fields filled in); there is no AI review behind them yet. */
export function calculateElectricalDesignScores(input: Partial<ElectricalDesignFormInput>) {
  const { pct, overall, overallPct, highlights } = scoreSections(input, {
    general: {
      label: "Design overview",
      fields: ["productName", "electricalDesignObjective", "designScope", "applicableStandards", "designMethodology", "productCategory", "designStatus"],
    },
    power: {
      label: "Power system",
      fields: [
        "electricalArchitectureName", "systemVoltage", "powerRating", "acDcConfiguration", "powerDistributionTopology",
        "electricalInterfaces", "architectureStatus", "powerSource", "powerSupplyDesign", "converterType",
        "inverterSpecification", "transformerCoilSpecification", "powerEfficiencyTarget", "thermalLoad",
      ],
    },
    circuit: {
      label: "PCB and harness",
      fields: [
        "pcbName", "pcbRevision", "pcbLayerCount", "circuitCategory", "majorComponents", "connectorTypes", "pcbStatus",
        "harnessName", "cableType", "wireGauge", "connectorStandard", "routingDescription", "harnessLength", "harnessStatus",
      ],
    },
    safety: {
      label: "Electrical safety",
      fields: ["fuseSpecification", "circuitBreaker", "isolationMethod", "earthingMethod", "surgeProtection", "functionalSafetyStandard"],
    },
    compliance: {
      label: "EMC and compliance",
      fields: ["emcStandard", "emiMitigationStrategy", "shieldingMethod", "groundingStrategy", "complianceStatus", "testPlan", "simulations", "validationMethod", "validationStatus"],
    },
  });

  return {
    summary: {
      overallElectricalDesignScore: overallPct,
      powerSystemReadiness: pct.power,
      circuitReadiness: pct.circuit,
      electricalSafetyScore: pct.safety,
      complianceScore: pct.compliance,
      recommendation: completionRecommendation(overall, "Proceed to PCB Layout Design"),
    },
    aiAssessment: {
      aiOverallElectricalScore: overallPct,
      aiDesignQualityScore: pct.general,
      aiPowerOptimization: pct.power,
      aiCircuitReview: pct.circuit,
      aiThermalAssessment: pct.power,
      aiEmcRecommendations: pct.compliance,
      aiReliabilityPrediction: pct.safety,
    },
    keyHighlights: highlights,
  };
}

const DEFAULT_ELECTRICAL_DESIGN_INPUT: ElectricalDesignFormInput = {
  productName: "",
  electricalDesignObjective: "",
  designScope: "",
  applicableStandards: [],
  designMethodology: "",
  productCategory: "",
  designStatus: "",
  productRenderUrl: "",
  electricalArchitectureName: "",
  systemVoltage: "",
  powerRating: "",
  acDcConfiguration: "",
  powerDistributionTopology: "",
  electricalInterfaces: "",
  architectureStatus: "",
  architectureDiagramUrl: "",
  powerSource: "",
  powerSupplyDesign: "",
  converterType: "",
  inverterSpecification: "",
  transformerCoilSpecification: "",
  powerEfficiencyTarget: "",
  thermalLoad: "",
  pcbName: "",
  pcbRevision: "",
  pcbLayerCount: 0,
  circuitCategory: "",
  majorComponents: "",
  connectorTypes: [],
  pcbStatus: "",
  pcbBoardImageUrl: "",
  harnessName: "",
  cableType: "",
  wireGauge: "",
  connectorStandard: "",
  routingDescription: "",
  harnessLength: "",
  harnessStatus: "",
  harnessImageUrl: "",
  fuseSpecification: "",
  circuitBreaker: "",
  isolationMethod: "",
  earthingMethod: "",
  surgeProtection: "",
  functionalSafetyStandard: [],
  electricalSafetyScore: 0,
  emcStandard: [],
  emiMitigationStrategy: "",
  shieldingMethod: "",
  groundingStrategy: "",
  complianceStatus: "",
  testPlan: "",
  complianceScore: 0,
  simulations: [],
  validationMethod: "",
  validationStatus: "",
  validationScore: 0,
  thermalHeatmapUrl: "",
  aiAssessment: {
    aiOverallElectricalScore: 0,
    aiDesignQualityScore: 0,
    aiPowerOptimization: 0,
    aiCircuitReview: 0,
    aiThermalAssessment: 0,
    aiEmcRecommendations: 0,
    aiReliabilityPrediction: 0,
  },
  summary: {
    overallElectricalDesignScore: 0,
    powerSystemReadiness: 0,
    circuitReadiness: 0,
    electricalSafetyScore: 0,
    complianceScore: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Electrical Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Electronics Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Mechanical Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "Safety Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "Quality Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

const DEFAULT_MOCK_RECORD: ElectricalDesignRecord = {
  id: "",
  designId: "",
  formCode: "",
  designProjectName: "",
  designVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedMechanicalDesignId: "",
  linkedMechanicalDesignTitle: "",
  linkedProductArchitectureId: "",
  linkedProductArchitectureTitle: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  businessUnit: "",
  electricalEngineerId: "",
  electricalEngineerName: "",
  electricalEngineerAvatar: "",
  lastUpdated: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    productName: "",
    electricalDesignObjective: "",
    designScope: "",
    applicableStandards: [],
    designMethodology: "",
    productCategory: "",
    designStatus: "",
    productRenderUrl: "",
    electricalArchitectureName: "",
    systemVoltage: "",
    powerRating: "",
    acDcConfiguration: "",
    powerDistributionTopology: "",
    electricalInterfaces: "",
    architectureStatus: "",
    architectureDiagramUrl: "",
    powerSource: "",
    powerSupplyDesign: "",
    converterType: "",
    inverterSpecification: "",
    transformerCoilSpecification: "",
    powerEfficiencyTarget: "",
    thermalLoad: "",
    pcbName: "",
    pcbRevision: "",
    pcbLayerCount: 0,
    circuitCategory: "",
    majorComponents: "",
    connectorTypes: [],
    pcbStatus: "",
    pcbBoardImageUrl: "",
    harnessName: "",
    cableType: "",
    wireGauge: "",
    connectorStandard: "",
    routingDescription: "",
    harnessLength: "",
    harnessStatus: "",
    harnessImageUrl: "",
    fuseSpecification: "",
    circuitBreaker: "",
    isolationMethod: "",
    earthingMethod: "",
    surgeProtection: "",
    functionalSafetyStandard: [],
    electricalSafetyScore: 0,
    emcStandard: [],
    emiMitigationStrategy: "",
    shieldingMethod: "",
    groundingStrategy: "",
    complianceStatus: "",
    testPlan: "",
    complianceScore: 0,
    simulations: [],
    validationMethod: "",
    validationStatus: "",
    validationScore: 0,
    thermalHeatmapUrl: "",
    aiAssessment: {
      aiOverallElectricalScore: 0,
      aiDesignQualityScore: 0,
      aiPowerOptimization: 0,
      aiCircuitReview: 0,
      aiThermalAssessment: 0,
      aiEmcRecommendations: 0,
      aiReliabilityPrediction: 0,
    },
    summary: {
      overallElectricalDesignScore: 0,
      powerSystemReadiness: 0,
      circuitReadiness: 0,
      electricalSafetyScore: 0,
      complianceScore: 0,
      recommendation: "",
    },
    attachments: [],
    reviewers: [{ id: "rev-1", role: "Electrical Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Electronics Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Mechanical Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "Safety Engineer", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "Quality Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  ...calculateElectricalDesignScores(DEFAULT_ELECTRICAL_DESIGN_INPUT),
  linkedPrototypeManufacturingId: null,
  approvalDecision: null,
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;

export const getElectricalDesignFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: ElectricalDesignRecord }> => {
    const result = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_MOCK_RECORD };
  }
);

export const saveElectricalDesignDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<ElectricalDesignFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ElectricalDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_MOCK_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateElectricalDesignScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).designProjectName ?? "",
      ownerName: (base as any).electricalEngineerName ?? "",
      recordCode: (base as any).id ?? (base as any).designId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const advanceElectricalDesignStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: ElectricalDesignStage }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ElectricalDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_MOCK_RECORD;
    const stageMap: Record<string, { label: string; stageNumber: number }> = {
      electrical_architecture: { label: "Stage 1: Electrical Architecture", stageNumber: 1 },
      circuit_pcb_design: { label: "Stage 2: Circuit & PCB Design", stageNumber: 2 },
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
      ownerName: base.electricalEngineerName ?? "",
      recordCode: base.id ?? base.designId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitElectricalDesignFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: ElectricalDesignRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_MOCK_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_MOCK_RECORD };
  });

export const reviewElectricalDesignFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: ElectricalDesignApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ElectricalDesignRecord }> => {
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
