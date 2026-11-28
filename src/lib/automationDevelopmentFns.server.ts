import { createServerFn } from "@tanstack/react-start";
import type { AutomationDevelopment } from "@/lib/automation-development/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "automation-development";

export const MOCK_AUTOMATION_RECORD_45: AutomationDevelopment = {
  id: "",
  formCode: "",
  automationProjectTitle: "",
  projectNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  productProcess: "",
  manufacturingPlant: "",
  productionLine: "",
  automationEngineer: "",
  startDate: "",
  targetDeployment: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastUpdated: "",
  automationCategory: "",
  automationObjective: "",
  existingManualProcess: "",
  proposedAutomatedProcess: "",
  businessJustification: "",
  expectedBenefits: "",
  priority: "Medium",
  projectStatus: "",
  currentProcessFlowFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    source: "",
  },
  targetProcessFlowFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    source: "",
  },
  cycleTimeCurrentSec: 0,
  cycleTimeTargetSec: 0,
  bottleneckProcess: "",
  automationPotential: 0,
  roiEstimateInr: 0,
  processReadinessScore: 0,
  automationArchitectureFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    source: "",
  },
  plcPlatform: {
    id: "",
    name: "",
    category: "",
    vendor: "",
    model: "",
  },
  hmiPlatform: {
    id: "",
    name: "",
    category: "",
    vendor: "",
    model: "",
  },
  scadaPlatform: {
    id: "",
    name: "",
    category: "",
    vendor: "",
    model: "",
  },
  robotCobotModel: {
    id: "",
    name: "",
    category: "",
    vendor: "",
    model: "",
  },
  machineVisionSystem: {
    id: "",
    name: "",
    category: "",
    vendor: "",
    model: "",
  },
  sensorConfigurationFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    source: "",
  },
  controlLogicReferenceFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    source: "",
  },
  electricalPanelDesignFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    source: "",
  },
  plcProgramFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    allowedExtensions: [],
    source: "",
  },
  hmiScreensFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    allowedExtensions: [],
    source: "",
  },
  scadaConfigurationFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    allowedExtensions: [],
    source: "",
  },
  robotProgrammingFile: {
    id: "",
    filename: "",
    uploadedAt: "",
    fileSize: "",
    version: "1.0",
    allowedExtensions: [],
    source: "",
  },
  iiotConnectivity: "",
  cybersecurityValidation: "",
  developmentScore: 0,
  fatCompleted: false,
  satCompleted: false,
  dryRunCompleted: false,
  performanceTest: false,
  safetyValidation: false,
  oeeImprovementPct: 0,
  validationScore: 0,
  installationStatus: "",
  operatorTraining: false,
  maintenanceTraining: false,
  documentationCompleted: false,
  sopUpdated: false,
  productionHandover: false,
  commissioningScore: 0,
  aiProcessOptimization: "",
  aiCycleTimePrediction: "",
  aiPredictiveMaintenance: "",
  aiEnergyOptimization: "",
  aiAutomationRecommendations: "",
  aiAutomationHealthScore: 0,
  productivityScore: 0,
  qualityImprovementScore: 0,
  costSavingScore: 0,
  energyEfficiencyScore: 0,
  overallAutomationReadiness: 0,
  recommendation: "",
  recommendationSuggestion: "",
  manufacturingContextSnapshot: {
    processEngineering: {
      processFlow: "",
      cycleTime: 0,
    },
    plm: {
      bomReference: "",
      drawingsReference: "",
      specificationsReference: "",
    },
    snapshotAt: "",
  },
  deploymentReleaseActions: {
    releaseAutomatedProduction: null,
    registerAutomationAssets: null,
    archiveAutomationDocumentation: null,
    markProductionDeploymentApproved: null,
  },
  productionDeploymentApprovedAt: null,
  approvalDecision: "",
  reviewers: [{ role: "Automation Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Controls Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Electrical Engineer", reviewer: "", status: "Pending", comments: "" }, { role: "Production Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Maintenance Manager", reviewer: "", status: "Pending", comments: "" }, { role: "Plant Head", reviewer: "", status: "Pending" }, { role: "CTO", reviewer: "", status: "Pending" }, { role: "COO", reviewer: "", status: "Pending" }],
  reviewComments: "",
  approvalDate: "",
  attachments: [],
  auditTrail: [],
} as any;

export const getAutomationDevelopmentFn = createServerFn({ method: "GET" })
  .validator((data?: { id?: string }) => data)
  .handler(async ({ data }) => {
    const result = withDefaults(MOCK_AUTOMATION_RECORD_45, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE, id: data?.id } }));
    if (result) return { success: true, data: result };
    return { success: true, data: MOCK_AUTOMATION_RECORD_45 };
  });

export const listAutomationDevelopmentFn = createServerFn({ method: "GET" }).handler(async () => {
  const results = await listDevelopmentRecordsFn({ data: { moduleType: MODULE_TYPE } });
  if (results && results.length > 0) {
    return { success: true, data: results.map((r: any) => withDefaults(MOCK_AUTOMATION_RECORD_45, r)) };
  }
  return { success: true, data: [MOCK_AUTOMATION_RECORD_45] };
});

export const saveAutomationDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data: { record: AutomationDevelopment }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.record,
      projectName: data.record.automationProjectTitle ?? (data.record as any).projectName ?? "",
      ownerName: data.record.automationEngineer ?? (data.record as any).ownerName ?? "",
      recordCode: data.record.id ?? data.record.projectNumber ?? "",
    };
    const result = (withDefaults(MOCK_AUTOMATION_RECORD_45, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });
