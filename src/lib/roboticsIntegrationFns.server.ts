import { createServerFn } from "@tanstack/react-start";
import type { RoboticsIntegration } from "@/lib/robotics-integration/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "robotics-integration";

export const MOCK_ROBOTICS_RECORD_35: RoboticsIntegration = {
  id: "",
  formCode: "",
  roboticsProjectTitle: "",
  projectNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  automationDevelopmentId: "",
  productProcess: "",
  manufacturingPlant: "",
  productionLine: "",
  roboticsEngineer: "",
  startDate: "",
  targetDeployment: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastUpdated: "",
  roboticsCategory: "",
  businessObjective: "",
  manualProcess: "",
  automatedRoboticProcess: "",
  expectedProductivityGainPct: 0,
  roiEstimateInr: 0,
  priority: "Medium",
  projectStatus: "",
  robotCellLayoutFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    source: "",
  },
  robotModel: {
    id: "",
    name: "",
    category: "",
    vendor: "",
    model: "",
    specSheetUrl: "",
  },
  robotPayloadKg: 0,
  robotReachMm: 0,
  degreesOfFreedom: 0,
  eoatConfiguration: "",
  safetyZoneLayoutFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    source: "",
  },
  cellReadinessScore: 0,
  plcIntegration: false,
  scadaIntegration: false,
  mesIntegration: false,
  erpIntegration: false,
  machineVisionIntegration: false,
  iiotConnectivity: false,
  digitalTwinAvailable: false,
  integrationScore: 0,
  robotProgramFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    allowedExtensions: [],
    source: "",
  },
  motionSequenceFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    allowedExtensions: [],
    source: "",
  },
  pathOptimization: false,
  collisionDetection: false,
  cycleTimeSec: 0,
  programVersion: "",
  programmingScore: 0,
  simulationCompleted: false,
  offlineProgrammingVerified: false,
  fatCompleted: false,
  satCompleted: false,
  safetyValidation: false,
  performanceValidation: false,
  oeeImprovementPct: 0,
  validationScore: 0,
  installationStatus: "",
  robotCalibration: false,
  operatorTraining: false,
  maintenanceTraining: false,
  sopUpdated: false,
  productionHandover: false,
  commissioningScore: 0,
  aiMotionOptimization: "",
  aiCollisionPrediction: "",
  aiPredictiveMaintenance: "",
  aiVisionAccuracy: "",
  aiRobotPerformanceAnalysis: "",
  aiRoboticsHealthScore: 0,
  overallRoboticsReadiness: 0,
  recommendation: "",
  recommendationSuggestion: "",
  manufacturingContextSnapshot: {
    processEngineering: {
      processFlow: "",
      workSequence: "",
    },
    plm: {
      cadModels: "",
      bom: "",
      assemblyData: "",
    },
    automationDev: {
      automationDevId: "",
      plcPlatform: "",
      hmiPlatform: "",
      scadaPlatform: "",
      automationArchitecture: "",
    },
    snapshotAt: "",
  },
  deploymentReleaseActions: {
    releaseRoboticProductionCell: null,
    registerRoboticAssets: null,
    archiveRobotPrograms: null,
    markProductionDeploymentApproved: null,
  },
  productionDeploymentApprovedAt: null,
  approvalDecision: "",
  reviewers: [{ role: "Robotics Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Controls Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Automation Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Production Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Maintenance Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Quality Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Plant Head", reviewer: "", status: "Pending" }, { role: "CTO", reviewer: "", status: "Pending" }, { role: "COO", reviewer: "", status: "Pending" }],
  reviewComments: "",
  approvalDate: "",
  attachments: [],
  auditTrail: [],
} as any;

export const getRoboticsIntegrationFn = createServerFn({ method: "GET" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: RoboticsIntegration }> => {
    const result = withDefaults(MOCK_ROBOTICS_RECORD_35, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: MOCK_ROBOTICS_RECORD_35 };
  });

export const listRoboticsIntegrationFn = createServerFn({ method: "GET" }).handler(async () => {
  const results = await listDevelopmentRecordsFn({ data: { moduleType: MODULE_TYPE } });
  if (results.length > 0) return { success: true, data: results.map((r: any) => withDefaults(MOCK_ROBOTICS_RECORD_35, r)) };
  return { success: true, data: [MOCK_ROBOTICS_RECORD_35] };
});

export const saveRoboticsIntegrationFn = createServerFn({ method: "POST" })
  .validator((data: { record: Partial<RoboticsIntegration> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: RoboticsIntegration }> => {
    const current = withDefaults(MOCK_ROBOTICS_RECORD_35, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? MOCK_ROBOTICS_RECORD_35;
    const record = {
      ...base,
      ...data.record,
      projectName: (data.record as any).roboticsProjectTitle ?? (base as any).roboticsProjectTitle ?? "",
      ownerName: (data.record as any).roboticsEngineer ?? (base as any).roboticsEngineer ?? "Vikram Singh",
      recordCode: (base as any).id ?? "",
    };
    const result = (withDefaults(MOCK_ROBOTICS_RECORD_35, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });
