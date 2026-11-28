import { createServerFn } from "@tanstack/react-start";
import type { MassProductionReadiness } from "@/lib/mass-production-readiness/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "mass-production-readiness";

export const MOCK_READINESS_RECORD_56: MassProductionReadiness = {
  id: "",
  formCode: "",
  readinessTitle: "",
  readinessNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  sopReleasedAt: null,
  product: "",
  productRevision: "",
  manufacturingPlant: "",
  productionLine: "",
  pilotProductionRef: "",
  ppapRef: "",
  productionProgramRef: "",
  createdDate: "",
  lastUpdated: "",
  createdBy: "",
  lastModifiedBy: "",
  productionLaunchTarget: "",
  manufacturingStrategy: "",
  launchPhase: "",
  processOwner: "",
  crossFunctionalTeam: [],
  readinessPriority: "",
  launchObjective: "",
  productionLineQualified: false,
  equipmentQualification: false,
  toolingQualification: false,
  manufacturingCapacityVerified: false,
  oeeTargetAchieved: false,
  cycleTimeVerified: false,
  standardWorkAvailable: false,
  manufacturingReadinessScore: 0,
  pfmeaApproved: false,
  controlPlanApproved: false,
  spcActive: false,
  msaApproved: false,
  ppapStatus: "",
  qualityTargetsAchieved: false,
  customerRequirementsVerified: false,
  qualityReadinessScore: 0,
  supplierApprovalStatus: "",
  rawMaterialAvailability: false,
  safetyStockAvailable: false,
  logisticsReadiness: false,
  packagingValidation: false,
  warehouseReady: false,
  supplyChainScore: 0,
  plannedProductionCapacityUnitsPerMonth: 0,
  expectedDailyOutputUnits: 0,
  oee: 0,
  fpy: 0,
  scrapRate: 0,
  cp: 0,
  cpk: 0,
  performanceScore: 0,
  operatorTrainingCompleted: false,
  maintenanceTeamReady: false,
  sparePartsAvailable: false,
  safetyAuditCompleted: false,
  emergencyResponsePlan: false,
  itMesReady: false,
  operationalReadinessScore: 0,
  aiProductionRiskAnalysis: "",
  aiCapacityPrediction: "",
  aiBottleneckPrediction: "",
  aiQualityPrediction: "",
  aiDemandForecast: "",
  aiProductionReadinessScore: 0,
  overallMassProductionReadiness: 0,
  recommendation: "",
  approvalDecision: "",
  reviewers: [{ role: "Manufacturing Head", reviewer: "", status: "Pending", comments: "" }, { role: "Production Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Quality Head", reviewer: "", status: "Pending", comments: "" }, { role: "Supply Chain Head", reviewer: "", status: "Pending", comments: "" }, { role: "Maintenance Head", reviewer: "", status: "Pending", comments: "" }, { role: "Plant Head", reviewer: "", status: "Pending", comments: "" }, { role: "COO", reviewer: "", status: "Pending" }],
  executiveComments: "",
  approvalDate: "",
  sopActions: {
    releaseProductionOrders: null,
    authorizeSupplierDeliveries: null,
    releaseProductionMaterials: null,
    releaseSop: null,
  },
  attachments: [],
  auditTrail: [],
} as any;

export const getMassProductionReadinessFn = createServerFn({ method: "GET" })
  .validator((data?: { id?: string }) => data)
  .handler(async () => {
    const result = withDefaults(MOCK_READINESS_RECORD_56, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result };
    return { success: true, data: MOCK_READINESS_RECORD_56 };
  });

export const listMassProductionReadinessFn = createServerFn({ method: "GET" }).handler(async () => {
  const results = await listDevelopmentRecordsFn({ data: { moduleType: MODULE_TYPE } });
  if (results && results.length > 0) return { success: true, data: results.map((r: any) => withDefaults(MOCK_READINESS_RECORD_56, r)) };
  return { success: true, data: [MOCK_READINESS_RECORD_56] };
});

export const saveMassProductionReadinessFn = createServerFn({ method: "POST" })
  .validator((data: { record: MassProductionReadiness }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.record,
      projectName: data.record.readinessTitle ?? (data.record as any).projectName ?? "",
      ownerName: data.record.processOwner ?? (data.record as any).ownerName ?? "",
      recordCode: data.record.id ?? "",
    };
    const result = (withDefaults(MOCK_READINESS_RECORD_56, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });
