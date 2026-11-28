import { createServerFn } from "@tanstack/react-start";
import type { PilotProductionRecord } from "@/lib/pilot-production/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "pilot-production";

export const MOCK_PILOT_RECORD_78: PilotProductionRecord = {
  id: "",
  formCode: "",
  pilotBatchTitle: "",
  pilotBatchNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  product: "",
  productRevision: "",
  manufacturingProcess: "",
  productionLine: "",
  processValidationRef: "",
  createdDate: "",
  lastUpdated: "",
  createdBy: "",
  lastModifiedBy: "",
  pilotObjective: "",
  productionScope: "",
  productionLocation: "",
  pilotTeam: [],
  processOwner: "",
  scheduleStart: "",
  scheduleEnd: "",
  lifecycleStage: "",
  priority: "Medium",
  productionOrderRef: "",
  bomReference: "",
  routingReference: "",
  plannedQuantity: 0,
  actualQuantity: 0,
  materialAvailability: "",
  materialAvailabilityAuto: false,
  machineAllocations: [],
  operatorAssignment: "",
  productionStart: "",
  productionEnd: "",
  productionStatus: "",
  machineUtilization: 0,
  cycleTimeMinutes: 0,
  throughputUnitsPerHour: 0,
  downtimeHours: 0,
  oee: 0,
  incomingInspectionPassed: false,
  incomingInspectionAuto: false,
  inProcessInspectionPassed: false,
  inProcessInspectionAuto: false,
  finalInspectionPassed: false,
  finalInspectionAuto: false,
  defectRate: 0,
  fpy: 0,
  scrapRate: 0,
  reworkRate: 0,
  qualityScore: 0,
  cp: 0,
  cpk: 0,
  spcStatus: "",
  msaStatus: "",
  processStabilityScore: 0,
  controlPlanRef: "",
  controlPlanCompliance: "",
  performanceScore: 0,
  stabilityTrend: [],
  equipmentReadiness: false,
  equipmentReadinessAuto: false,
  toolingReadiness: false,
  toolingReadinessAuto: false,
  operatorReadiness: false,
  operatorReadinessAuto: false,
  materialReadiness: false,
  materialReadinessAuto: false,
  safetyReadiness: false,
  safetyReadinessAuto: false,
  documentationComplete: false,
  documentationCompleteAuto: false,
  productionReadinessScore: 0,
  aiProductivityAnalysis: "",
  aiQualityPrediction: "",
  aiBottleneckDetection: "",
  aiDowntimeAnalysis: "",
  aiOptimizationRecommendations: "",
  aiProductionHealthScore: 0,
  productionScore: 0,
  overallPilotReadiness: 0,
  recommendation: "",
  approvalDecision: "",
  reviewers: [{ role: "Manufacturing Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Production Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Quality Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Process Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Plant Head", reviewer: "", status: "Pending" }, { role: "Operations Head", reviewer: "", status: "Pending" }, { role: "COO", reviewer: "", status: "Pending" }],
  reviewComments: "",
  approvalDate: "",
  attachments: [],
  auditTrail: [],
} as any;

export const getPilotProductionRecordFn = createServerFn({ method: "GET" })
  .validator((data?: { id?: string }) => data)
  .handler(async () => {
    const result = withDefaults(MOCK_PILOT_RECORD_78, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result };
    return { success: true, data: MOCK_PILOT_RECORD_78 };
  });

export const listPilotProductionRecordsFn = createServerFn({ method: "GET" }).handler(async () => {
  const results = await listDevelopmentRecordsFn({ data: { moduleType: MODULE_TYPE } });
  if (results && results.length > 0) return { success: true, data: results.map((r: any) => withDefaults(MOCK_PILOT_RECORD_78, r)) };
  return { success: true, data: [MOCK_PILOT_RECORD_78] };
});

export const savePilotProductionDraftFn = createServerFn({ method: "POST" })
  .validator((data: { record: PilotProductionRecord }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.record,
      projectName: data.record.pilotBatchTitle ?? (data.record as any).projectName ?? "",
      ownerName: data.record.processOwner ?? (data.record as any).ownerName ?? "",
      recordCode: data.record.id ?? "",
    };
    const result = (withDefaults(MOCK_PILOT_RECORD_78, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });
