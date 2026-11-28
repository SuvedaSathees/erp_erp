import { createServerFn } from "@tanstack/react-start";
import type { LeanManufacturing } from "@/lib/lean-manufacturing/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "lean-manufacturing";

export const MOCK_LEAN_RECORD_123: LeanManufacturing = {
  id: "",
  formCode: "",
  leanProjectTitle: "",
  leanProjectNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  plant: "",
  productionLine: "",
  department: "",
  processOwner: "",
  projectPriority: "",
  projectStatus: "",
  timelineStart: "",
  timelineEnd: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastUpdated: "",
  improvementCategory: "",
  leanMethodologies: [],
  improvementObjective: "",
  currentStateSummary: "",
  targetState: "",
  wastes: {
    overproduction: {
      checked: false,
      severity: "",
    },
    waiting: {
      checked: false,
      severity: "",
    },
    transportation: {
      checked: false,
      severity: "",
    },
    overprocessing: {
      checked: false,
      severity: "",
    },
    inventory: {
      checked: false,
      severity: "",
    },
    motion: {
      checked: false,
      severity: "",
    },
    defects: {
      checked: false,
      severity: "",
    },
    underutilizedTalent: {
      checked: false,
      severity: "",
    },
  },
  wasteSeverityScore: 0,
  currentCycleTimeSec: 0,
  taktTimeSec: 0,
  leadTimeHr: 0,
  changeoverTimeMin: 0,
  bottleneckProcess: "",
  valueAddedRatio: 0,
  processEfficiencyScore: 0,
  actionPlan: [],
  expectedCostSaving: 0,
  realizedCostSaving: 0,
  totalActivities: 0,
  performanceMetrics: [],
  operationalScore: 0,
  kaizenActivities: [],
  continuousImprovementScore: 0,
  aiWasteDetection: "",
  aiBottleneckAnalysis: "",
  aiProductivityForecast: "",
  aiProcessOptimization: "",
  aiCostReductionSuggestions: "",
  aiLeanHealthScore: 0,
  overallLeanReadiness: 0,
  recommendation: "",
  recommendationSuggestion: "",
  currentStateSnapshot: {
    mes: {
      oee: 0,
      cycleTime: 0,
      downtime: 0,
      productionLosses: "",
    },
    qms: {
      fpy: 0,
      defectRate: 0,
      scrapRate: 0,
    },
    inventory: {
      wipInventory: "",
      materialFlow: "",
    },
    supplyChain: {
      leadTime: 0,
      supplierPerformance: 0,
    },
    snapshotAt: "",
  },
  standardWorkReleaseActions: {
    releaseStandardWork: null,
    deployNewStandards: null,
    initiateContinuousImprovement: null,
  },
  continuousImprovementActive: false,
  approvalDecision: "",
  reviewers: [{ role: "Lean Champion", reviewer: "", status: "Pending", comments: "" }, { role: "Manufacturing Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Production Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Quality Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Maintenance Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Plant Head", reviewer: "", status: "Pending" }, { role: "COO", reviewer: "", status: "Pending" }],
  reviewComments: "",
  approvalDate: "",
  attachments: [],
  auditTrail: [],
} as any;

export const getLeanManufacturingFn = createServerFn({ method: "GET" })
  .validator((data?: { id?: string }) => data)
  .handler(async () => {
    const result = withDefaults(MOCK_LEAN_RECORD_123, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result };
    return { success: true, data: MOCK_LEAN_RECORD_123 };
  });

export const listLeanManufacturingFn = createServerFn({ method: "GET" }).handler(async () => {
  const results = await listDevelopmentRecordsFn({ data: { moduleType: MODULE_TYPE } });
  if (results && results.length > 0) return { success: true, data: results.map((r: any) => withDefaults(MOCK_LEAN_RECORD_123, r)) };
  return { success: true, data: [MOCK_LEAN_RECORD_123] };
});

export const saveLeanManufacturingFn = createServerFn({ method: "POST" })
  .validator((data: { record: LeanManufacturing }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.record,
      projectName: data.record.leanProjectTitle ?? (data.record as any).projectName ?? "",
      ownerName: data.record.processOwner ?? (data.record as any).ownerName ?? "",
      recordCode: data.record.id ?? "",
    };
    const result = (withDefaults(MOCK_LEAN_RECORD_123, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });
