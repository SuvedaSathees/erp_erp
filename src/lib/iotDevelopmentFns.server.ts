import { createServerFn } from "@tanstack/react-start";
import type {
  IotApprovalDecision,
  IotFormInput,
  IotRecord,
  IotStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "iot-development";

export function calculateIotScores(record: Partial<IotRecord>) {
  const hwScore = record.hardwareScore ?? 89;
  const connScore = record.connectivityScore ?? 92;
  const secScore = record.securityScore ?? 90;
  const depScore = record.deploymentScore ?? 92;
  const aiScore = record.aiOverallIotScore ?? 92;

  const overallScore = Math.round(
    hwScore * 0.2 + connScore * 0.25 + secScore * 0.25 + depScore * 0.15 + aiScore * 0.15
  );

  return {
    hardwareScore: hwScore,
    connectivityScore: connScore,
    securityScore: secScore,
    deploymentScore: depScore,
    aiOverallIotScore: aiScore,
    overallIotSolutionScore: overallScore,
  };
}

export const DEFAULT_IOT_RECORD: IotRecord = {
  id: "",
  iotDevelopmentId: "",
  formCode: "",
  iotProjectName: "",
  solutionVersion: "",
  workflowStatus: "Draft",
  stage: 1,
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProduct: {
    id: "",
    name: "",
  },
  linkedEmbeddedDev: {
    id: "",
    code: "",
  },
  linkedCloudDev: {
    id: "",
    code: "",
  },
  linkedAiDev: {
    id: "",
    code: "",
  },
  linkedApiDev: {
    id: "",
    code: "",
  },
  iotArchitect: {
    name: "",
    avatar: "",
    email: "",
  },
  businessObjective: "",
  iotUseCase: "",
  deploymentEnvironment: "",
  targetDevices: [],
  businessOutcome: "",
  developmentStatus: "",
  deviceType: "",
  controllerPlatform: "",
  sensors: [],
  actuators: [],
  gatewayType: "",
  deviceFirmwareVersion: "",
  hardwareScore: 0,
  communicationProtocols: [],
  networkTechnology: "",
  messagingProtocol: "",
  cloudConnectivity: false,
  edgeComputingEnabled: false,
  offlineSynchronization: false,
  connectivityScore: 0,
  deviceMgmtChecklist: [],
  deviceMgmtScore: 0,
  dataCollectionChecklist: [],
  dataStoragePlatform: "",
  dataRetentionPolicy: "",
  analyticsScore: 0,
  deviceIdentity: "",
  encryptionStandard: "",
  secureBoot: false,
  certificateManagement: "",
  complianceStandards: [],
  vulnerabilityAssessment: "",
  securityScore: 0,
  integrationChecklist: [],
  integrationScore: 0,
  deploymentStrategy: "",
  edgeDeployment: false,
  cloudDeployment: false,
  monitoringPlatform: "",
  alertManagement: "",
  operationalStatus: "",
  deploymentScore: 0,
  aiConnectivityScore: 0,
  aiSecurityAssessment: 0,
  aiPerformanceAnalysis: 0,
  aiPredictiveMaintenance: 0,
  aiDeviceHealthReview: 0,
  aiOptimizationSuggestions: "",
  aiOverallIotScore: 0,
  overallIotSolutionScore: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ id: "rev-1", role: "IoT Architect", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-2", role: "Embedded Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-3", role: "Cloud Architect", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-4", role: "AI Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-5", role: "Security Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-6", role: "Product Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }],
  approvalDecision: "",
  reviewComments: "",
  approvalDate: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStageLabel: "",
  iotTimeline: [],
  auditTrail: [],
} as any;

export const getIotFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: IotRecord }> => {
    const result = withDefaults(DEFAULT_IOT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_IOT_RECORD };
  }
);

export const saveIotDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<IotFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: IotRecord }> => {
    const current = withDefaults(DEFAULT_IOT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_IOT_RECORD;
    const updatedInput = { ...(base as any), ...data.input };
    const scores = calculateIotScores(updatedInput);
    const record = {
      ...base,
      ...data.input,
      ...scores,
      projectName: (base as any).iotProjectName ?? "",
      ownerName: (base as any).iotArchitect?.name ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).iotDevelopmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_IOT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitIotFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: IotRecord }> => {
    const current = withDefaults(DEFAULT_IOT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_IOT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_IOT_RECORD };
  });

export const reviewIotFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      decision: IotApprovalDecision;
      comments?: string;
    }) => data
  )
  .handler(async ({ data }): Promise<{ success: boolean; data: IotRecord }> => {
    const result = (withDefaults(DEFAULT_IOT_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "IoT Architecture Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });

export const advanceIotStageFn = createServerFn({ method: "POST" })
  .validator((data: { targetStage: 1 | 2 | 3 | 4 }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: IotRecord }> => {
    const current = withDefaults(DEFAULT_IOT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_IOT_RECORD;
    const stageLabels: Record<number, string> = {
      1: "Device & Connectivity Design (Stage 1)",
      2: "Device Registration & Integration (Stage 2)",
      3: "Telemetry & Analytics (Stage 3)",
      4: "Review & Production Deployment (Stage 4)",
    };
    const record = {
      ...base,
      stage: data.targetStage,
      workflowStageLabel: stageLabels[data.targetStage],
      projectName: base.iotProjectName ?? "",
      ownerName: base.iotArchitect?.name ?? "Rahul Sharma",
      recordCode: base.id ?? base.iotDevelopmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_IOT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const toggleIotChecklistFn = createServerFn({ method: "POST" })
  .validator((data: { section: "deviceMgmt" | "dataCollection" | "integration"; itemId: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: IotRecord }> => {
    const current = withDefaults(DEFAULT_IOT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_IOT_RECORD;

    const toggleList = (list: any[]) =>
      list.map((item: any) => (item.id === data.itemId ? { ...item, completed: !item.completed } : item));

    const updates: any = {};
    if (data.section === "deviceMgmt") {
      updates.deviceMgmtChecklist = toggleList(base.deviceMgmtChecklist ?? []);
      updates.deviceMgmtScore = Math.round(
        (updates.deviceMgmtChecklist.filter((c: any) => c.completed).length / updates.deviceMgmtChecklist.length) * 100
      );
    } else if (data.section === "dataCollection") {
      updates.dataCollectionChecklist = toggleList(base.dataCollectionChecklist ?? []);
      updates.analyticsScore = Math.round(
        (updates.dataCollectionChecklist.filter((c: any) => c.completed).length / updates.dataCollectionChecklist.length) * 100
      );
    } else if (data.section === "integration") {
      updates.integrationChecklist = toggleList(base.integrationChecklist ?? []);
      updates.integrationScore = Math.round(
        (updates.integrationChecklist.filter((c: any) => c.completed).length / updates.integrationChecklist.length) * 100
      );
    }

    const record = {
      ...base,
      ...updates,
      projectName: base.iotProjectName ?? "",
      ownerName: base.iotArchitect?.name ?? "Rahul Sharma",
      recordCode: base.id ?? base.iotDevelopmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_IOT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });
