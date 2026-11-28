import { createServerFn } from "@tanstack/react-start";
import type {
  SmartFactoryDevelopmentRecord,
  SmartFactoryFormInput,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "smart-factory";

export const INITIAL_SMART_FACTORY_RECORD: SmartFactoryDevelopmentRecord = {
  id: "",
  smartFactoryProjectId: "",
  formCode: "",
  smartFactoryProjectTitle: "",
  projectNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  manufacturingPlant: "",
  factoryZone: "",
  projectManager: "",
  startDate: "",
  targetGoLive: "",
  factoryVision: "",
  businessObjectives: "",
  smartFactoryLevel: "",
  industry40Maturity: "",
  projectScope: "",
  expectedBusinessBenefits: "",
  priority: "Medium",
  projectStatus: "",
  networkArchitectureFile: "",
  industrialEthernet: false,
  wifi5gConnectivity: false,
  edgeComputingPlatform: "",
  cloudPlatform: "",
  dataCenterArchitectureFile: "",
  cybersecurityArchitectureFile: "",
  infrastructureReadinessScore: 0,
  mesIntegration: false,
  erpIntegration: false,
  plcIntegration: false,
  scadaIntegration: false,
  roboticsIntegration: false,
  iiotDeviceIntegration: false,
  digitalTwinAvailable: false,
  integrationScore: 0,
  aiProductionOptimization: "",
  predictiveMaintenanceText: "",
  aiQualityInspection: "",
  demandForecastingText: "",
  energyOptimizationText: "",
  aiDecisionSupport: "",
  aiReadinessScore: 0,
  autonomousProductionLine: false,
  agvAmrDeployment: false,
  robotCellIntegration: false,
  machineVisionIntegration: false,
  smartSensorsInstalled: false,
  autonomousMaterialHandling: false,
  automationScore: 0,
  realTimeMonitoring: false,
  digitalDashboards: false,
  predictiveAlerts: false,
  oeeMonitoring: false,
  energyMonitoring: false,
  assetMonitoring: false,
  operationalScore: 0,
  factoryAcceptanceTest: false,
  siteAcceptanceTest: false,
  cybersecurityValidation: false,
  digitalTwinValidation: false,
  aiValidation: false,
  productionReadiness: false,
  validationScore: 0,
  overallSmartFactoryReadiness: 0,
  recommendation: "",
  attachments: [],
  smartFactoryEngineer: "",
  automationManager: "",
  roboticsManager: "",
  itInfrastructureManager: "",
  productionManager: "",
  qualityManager: "",
  plantHead: "",
  cto: "",
  coo: "",
  ceo: "",
  approvalDecision: "",
  reviewComments: "",
  approvalDate: "",
  reviewers: [{ id: "rev-1", role: "Smart Factory Engineer", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-2", role: "Automation Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-3", role: "Robotics Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-4", role: "IT Infrastructure Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-5", role: "Production Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-6", role: "Quality Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-7", role: "Plant Head", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-8", role: "CTO", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-9", role: "COO", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-10", role: "CEO", person: "", decision: "Pending", date: "", comments: "" }],
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStage: "",
  auditTrail: [],
} as any;

export const getSmartFactoryRecordFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(INITIAL_SMART_FACTORY_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result as any };
  return { success: true, data: INITIAL_SMART_FACTORY_RECORD };
});

export const saveSmartFactoryDraftFn = createServerFn({ method: "POST" })
  .validator((data: { record?: Partial<SmartFactoryDevelopmentRecord>; input?: Partial<SmartFactoryDevelopmentRecord> }) => ({ record: data.record ?? data.input ?? {} }))
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_SMART_FACTORY_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? INITIAL_SMART_FACTORY_RECORD;
    const record = {
      ...base,
      ...data.record,
      projectName: (data.record as any).smartFactoryProjectTitle ?? (base as any).smartFactoryProjectTitle ?? "",
      ownerName: (data.record as any).projectManager ?? (base as any).projectManager ?? "Vikram Singh",
      recordCode: (base as any).id ?? (base as any).smartFactoryProjectId ?? "",
    };
    const result = (withDefaults(INITIAL_SMART_FACTORY_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitSmartFactoryReviewFn = createServerFn({ method: "POST" }).handler(async () => {
  const current = withDefaults(INITIAL_SMART_FACTORY_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (current?.id) {
    const result = (withDefaults(INITIAL_SMART_FACTORY_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
    return { success: true, data: result as any };
  }
  return { success: true, data: INITIAL_SMART_FACTORY_RECORD };
});

export const updateSmartFactoryDecisionFn = createServerFn({ method: "POST" })
  .validator((data: { decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_SMART_FACTORY_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(INITIAL_SMART_FACTORY_RECORD, await reviewDevelopmentFn({
        data: {
          id: current.id,
          decision: data.decision,
          comments: data.comments,
          reviewerRole: "Smart Factory Review Board",
          reviewerName: currentUserName(),
        },
      })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: INITIAL_SMART_FACTORY_RECORD };
  });
