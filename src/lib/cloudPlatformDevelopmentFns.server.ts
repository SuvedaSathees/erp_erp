import { createServerFn } from "@tanstack/react-start";
import type {
  CloudPlatformApprovalDecision,
  CloudPlatformFormInput,
  CloudPlatformRecord,
  CloudPlatformStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "cloud-platform-development";

export function calculateCloudPlatformScores(input: Partial<CloudPlatformFormInput>) {
  const architecture = 88;
  const security = 90;
  const infrastructure = 87;
  const operations = 88;
  const performance = 92;

  const overallScore = Math.round(
    architecture * 0.25 +
      security * 0.25 +
      infrastructure * 0.2 +
      operations * 0.15 +
      performance * 0.15
  );

  return {
    architectureReadinessScore: architecture,
    securityScore: security,
    infrastructureReadinessScore: infrastructure,
    operationsReadinessScore: operations,
    performanceScore: performance,
    overallCloudPlatformScore: overallScore,
  };
}

export const DEFAULT_RECORD: CloudPlatformRecord = {
  id: "",
  cloudPlatformDevelopmentId: "",
  formCode: "",
  cloudProjectName: "",
  platformVersion: "",
  workflowStatus: "Draft",
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedSoftwareDevId: "",
  linkedMobileDevId: "",
  linkedEmbeddedDevId: "",
  linkedProductArchitectureId: "",
  linkedProductId: "",
  businessUnit: "",
  cloudArchitectName: "",
  cloudArchitectAvatar: "",
  platformName: "",
  platformObjective: "",
  businessPurpose: "",
  targetUsers: [],
  supportedProducts: "",
  slaTarget: "",
  developmentStatus: "",
  architectureReadinessScore: 0,
  securityScore: 0,
  infrastructureReadinessScore: 0,
  operationsReadinessScore: 0,
  performanceScore: 0,
  overallCloudPlatformScore: 0,
  architectureConfig: {
    architectureStyle: "",
    deploymentModel: "",
    computePlatform: "",
    storageArchitecture: "",
    networkTopology: "",
    loadBalancers: "",
    apiGateway: "",
    serviceMesh: "",
    drStrategy: "",
    architectureStatus: "",
    architectureReadinessScore: 0,
  },
  servicesConfig: {
    apiGateway: "",
    authenticationService: "",
    authorizationService: "",
    notificationService: "",
    messagingQueue: "",
    objectStorage: "",
    fileStorage: "",
    iotDeviceServices: "",
    secretsManagement: "",
    serviceDiscovery: "",
    serviceReadinessScore: 0,
    servicesList: [],
  },
  dataPlatformConfig: {
    primaryDatabase: "",
    cachePlatform: "",
    dataWarehouse: "",
    backupStrategy: "",
    disasterRecovery: "",
    replicationStrategy: "",
    storageAnalytics: "",
    dataRetentionPolicy: "",
    dbScalingStrategy: "",
    dataPlatformScore: 0,
  },
  securityConfig: {
    identityProvider: "",
    authenticationMethod: "",
    authorizationModel: "",
    oauthProtocol: "",
    oidcProvider: "",
    rbacPolicy: "",
    encryptionStandard: "",
    secretsManager: "",
    certificateManagement: "",
    complianceStandards: [],
    securityScore: 0,
  },
  devOpsConfig: {
    infrastructureAsCode: "",
    containerPlatform: "",
    kubernetesCluster: "",
    cicdPipeline: "",
    containerRegistry: "",
    monitoringPlatform: "",
    loggingPlatform: "",
    terraformVersion: "",
    gitOpsTool: "",
    deploymentStatus: "",
    infrastructureReadinessScore: 0,
  },
  scalabilityMetrics: {
    autoScalingStrategy: "",
    loadBalancingType: "",
    cdnIntegration: "",
    highAvailability: "",
    performanceBenchmark: "",
    capacityPlanning: "",
    latencyAvgMs: 0,
    throughputTps: 0,
    scalabilityScore: 0,
  },
  monitoringConfig: {
    applicationMonitoring: "",
    infrastructureMonitoring: "",
    alertManagement: "",
    incidentResponsePlan: "",
    slaMonitoring: "",
    operationalDashboard: "",
    uptime30DaysPct: 0,
    activeAlertsCount: 0,
    incidentsCount: 0,
    operationsReadinessScore: 0,
  },
  aiAssessment: {
    aiArchitectureScore: 0,
    aiCostOptimizationScore: 0,
    aiPerformanceOptimizationScore: 0,
    aiSecurityAssessmentScore: 0,
    aiCapacityPredictionScore: 0,
    aiReliabilityAnalysisScore: 0,
    aiOverallCloudScore: 0,
    aiSuggestions: [],
  },
  readinessSummary: {
    architectureReadiness: 0,
    securityReadiness: 0,
    infrastructureReadiness: 0,
    operationsReadiness: 0,
    performanceReadiness: 0,
    overallCloudPlatformScore: 0,
    recommendation: "",
    riskSummary: "",
  },
  attachments: [],
  reviewers: [{ role: "Cloud Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "DevOps Lead", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Security Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Infrastructure Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Product Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CTO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }],
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;


export const getCloudPlatformDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: CloudPlatformRecord }> => {
    const result = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_RECORD };
  }
);

export const saveCloudPlatformDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<CloudPlatformFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: CloudPlatformRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateCloudPlatformScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).cloudProjectName ?? "",
      ownerName: (base as any).cloudArchitectName ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).cloudPlatformDevelopmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitCloudPlatformDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: CloudPlatformRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_RECORD };
  });

export const reviewCloudPlatformDevelopmentFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      decision: CloudPlatformApprovalDecision;
      comments?: string;
    }) => data
  )
  .handler(async ({ data }): Promise<{ success: boolean; data: CloudPlatformRecord }> => {
    const result = (withDefaults(DEFAULT_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Cloud Architecture Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
