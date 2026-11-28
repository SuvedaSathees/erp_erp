import { createServerFn } from "@tanstack/react-start";
import type { ControlPlanRecord, ControlPlanCharacteristic } from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "control-plan";

export const INITIAL_CONTROL_PLAN_RECORD: ControlPlanRecord = {
  id: "",
  controlPlanId: "",
  formCode: "",
  controlPlanTitle: "",
  controlPlanNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  product: "",
  productRevision: "",
  manufacturingProcess: "",
  apqpRef: "",
  pfmeaRef: "",
  processOwner: "",
  productFamily: "",
  productModel: "",
  productionLine: "",
  workCentre: "",
  processFlowRef: "",
  routingRef: "",
  controlPlanType: "",
  lifecycleStage: "",
  priority: "Medium",
  characteristicReadinessScore: 0,
  inspectionReadinessScore: 0,
  processControlScore: 0,
  validationScore: 0,
  aiHealthScore: 0,
  overallControlPlanReadinessScore: 0,
  characteristics: [],
  summaryRows: [],
  inspectionMethod: "",
  measuringEquipment: "",
  sampleSize: 0,
  inspectionFrequency: "",
  msaRef: "",
  spcRequired: false,
  reactionPlan: "",
  workInstructionRef: "",
  sopRef: "",
  controlDevice: "",
  errorProofingPokaYoke: false,
  preventiveMaintenanceRequired: false,
  processValidationStatus: false,
  incomingInspection: false,
  inProcessInspection: false,
  finalInspection: false,
  controlPlanAudit: "",
  processCapabilityCpk: "",
  ppapRef: "",
  aiAssessment: {
    healthScore: 0,
    riskPrediction: "",
    processOptimization: "",
    inspectionOptimization: "",
    defectPrediction: "",
    preventiveRecommendation: "",
  },
  recommendation: "",
  approvalDecision: "",
  reviewers: [{ role: "Quality Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Manufacturing Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Process Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Production Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "APQP Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
  attachments: [],
  createdBy: "",
  createdDate: "",
  effectiveDate: "",
  nextReviewDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStage: "",
  distribution: [],
  auditTrail: [],
} as any;

export const getControlPlanRecordFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(INITIAL_CONTROL_PLAN_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: INITIAL_CONTROL_PLAN_RECORD };
});

export const saveControlPlanDraftFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => data as { input: any })
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      projectName: data.input.controlPlanTitle ?? data.input.projectName ?? "",
      ownerName: data.input.processOwner ?? data.input.ownerName ?? "",
      recordCode: data.input.controlPlanId ?? data.input.id ?? "",
    };
    const result = (withDefaults(INITIAL_CONTROL_PLAN_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitControlPlanFn = createServerFn({ method: "POST" }).handler(async () => {
  const current = withDefaults(INITIAL_CONTROL_PLAN_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (current?.id) {
    const result = (withDefaults(INITIAL_CONTROL_PLAN_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
    return { success: true, data: result };
  }
  return { success: true, data: INITIAL_CONTROL_PLAN_RECORD };
});

export const addCharacteristicFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => data as Omit<ControlPlanCharacteristic, "id">)
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_CONTROL_PLAN_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const currentData = current || INITIAL_CONTROL_PLAN_RECORD;
    const newChar: ControlPlanCharacteristic = {
      ...data,
      id: `char-${Date.now()}`,
    } as any;
    const updatedRecord = {
      ...currentData,
      characteristics: [...(currentData.characteristics || []), newChar],
    };
    const result = (withDefaults(INITIAL_CONTROL_PLAN_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: updatedRecord } })) as any);
    return { success: true, data: result };
  });
