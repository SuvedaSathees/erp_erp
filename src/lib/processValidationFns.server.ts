import { createServerFn } from "@tanstack/react-start";
import type {
  ProcessValidationRecord,
  ProcessValidationFormInput,
  ValidationTrialRunSummary,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "process-validation";

export const INITIAL_PROCESS_VALIDATION_RECORD: ProcessValidationRecord = {
  id: "",
  validationId: "",
  formCode: "",
  validationTitle: "",
  validationNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  product: "",
  productRevision: "",
  manufacturingProcess: "",
  productionLine: "",
  apqpRef: "",
  controlPlanRef: "",
  processOwner: "",
  validationType: "",
  validationScope: "",
  validationObjective: "",
  processOwnerName: "",
  validationTeam: [],
  location: "",
  lifecycleStage: "",
  priority: "Medium",
  processFlowRef: "",
  routingRef: "",
  processStep: "",
  workCentre: "",
  machineEquipment: "",
  toolingRef: "",
  workInstructionRef: "",
  sopRef: "",
  validationProtocolFile: "",
  validationMethod: "",
  acceptanceCriteria: "",
  sampleSize: 0,
  trialRunQuantity: 0,
  startDate: "",
  endDate: "",
  validationStatus: "",
  trialRunSummary: {
    totalPartsProduced: 0,
    conformingParts: 0,
    nonConformingParts: 0,
    currentFpy: 0,
    defectRate: 0,
  },
  defectDistribution: [],
  cp: 0,
  cpk: 0,
  processStability: "",
  spcStatus: false,
  msaRef: "",
  gaugeRrrResult: "",
  capabilityStatus: "",
  capabilityScore: 0,
  incomingInspection: false,
  inProcessInspection: false,
  finalInspection: false,
  defectRate: 0,
  fpy: 0,
  scrapRate: 0,
  reworkRate: 0,
  validationScore: 0,
  machineQualification: "",
  toolQualification: "",
  preventiveMaintenanceStatus: false,
  operatorQualification: "",
  trainingStatus: false,
  safetyVerification: false,
  productionReadinessScore: 0,
  aiAssessment: {
    healthScore: 0,
    capabilityAnalysis: "",
    processStabilityPrediction: "",
    defectPrediction: "",
    optimizationSuggestions: "",
    preventiveRecommendations: "",
  },
  recommendation: "",
  overallValidationReadiness: 0,
  approvalDecision: "",
  reviewers: [{ role: "Manufacturing Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Quality Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Production Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Process Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "APQP Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
  attachments: [],
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStage: "",
  auditTrail: [],
} as any;

export const getProcessValidationRecordFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(INITIAL_PROCESS_VALIDATION_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result as any };
  return { success: true, data: INITIAL_PROCESS_VALIDATION_RECORD };
});

export const saveProcessValidationDraftFn = createServerFn({ method: "POST" })
  .validator((data: { record?: Partial<ProcessValidationRecord>; input?: Partial<ProcessValidationRecord> }) => ({ record: data.record ?? data.input ?? {} }))
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_PROCESS_VALIDATION_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? INITIAL_PROCESS_VALIDATION_RECORD;
    const record = {
      ...base,
      ...data.record,
      projectName: (data.record as any).validationTitle ?? (base as any).validationTitle ?? "",
      ownerName: (data.record as any).processOwnerName ?? (base as any).processOwnerName ?? "Vikram Singh",
      recordCode: (base as any).id ?? (base as any).validationId ?? "",
    };
    const result = (withDefaults(INITIAL_PROCESS_VALIDATION_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitProcessValidationFn = createServerFn({ method: "POST" }).handler(async () => {
  const current = withDefaults(INITIAL_PROCESS_VALIDATION_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (current?.id) {
    const result = (withDefaults(INITIAL_PROCESS_VALIDATION_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
    return { success: true, data: result as any };
  }
  return { success: true, data: INITIAL_PROCESS_VALIDATION_RECORD };
});

export const updateTrialRunSummaryFn = createServerFn({ method: "POST" })
  .validator((data: { trialRuns: ValidationTrialRunSummary[] }) => data)
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_PROCESS_VALIDATION_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? INITIAL_PROCESS_VALIDATION_RECORD;
    const record = {
      ...base,
      trialRunSummary: data.trialRuns,
      projectName: base.validationTitle ?? "",
      ownerName: base.processOwnerName ?? "Vikram Singh",
      recordCode: base.id ?? base.validationId ?? "",
    };
    const result = (withDefaults(INITIAL_PROCESS_VALIDATION_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });
