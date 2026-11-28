import { createServerFn } from "@tanstack/react-start";
import type {
  MobileDevelopmentApprovalDecision,
  MobileDevelopmentFormInput,
  MobileDevelopmentRecord,
  MobileDevelopmentStage,
  MobileDevelopmentStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "mobile-development";

export function calculateMobileDevelopmentScores(input: Partial<MobileDevelopmentFormInput>) {
  const developmentProgress = 88;
  const uiReadiness = input.uiReadinessScore ?? 92;
  const performanceReadiness = 87;
  const storeReadiness = input.deviceIntegrationScore ?? 85;

  const overallMobileScore = Math.round(
    developmentProgress * 0.25 +
      uiReadiness * 0.25 +
      performanceReadiness * 0.25 +
      storeReadiness * 0.25
  );

  const aiCodeQualityScore = 89;
  const aiUiReview = uiReadiness;
  const aiPerformanceAnalysis = performanceReadiness;
  const aiSecurityReview = input.securityScore ?? 88;
  const aiCrashPrediction = 85;
  const aiUxSuggestions = 90;
  const aiOverallMobileScore = overallMobileScore;

  const highlights: string[] = [];
  highlights.push("Cross platform support (Android & iOS)");
  highlights.push("Offline mode with auto sync");
  highlights.push("Secure authentication implemented");
  highlights.push("Push notifications enabled");
  highlights.push("API integration completed");
  highlights.push("All critical and major tests passed");

  return {
    summary: {
      overallMobileScore,
      developmentProgress,
      uiReadiness,
      performanceReadiness,
      storeReadiness,
      recommendation: "Proceed to App Store Release",
    },
    aiAssessment: {
      aiOverallMobileScore,
      aiCodeQualityScore,
      aiUiReview,
      aiPerformanceAnalysis,
      aiSecurityReview,
      aiCrashPrediction,
      aiUxSuggestions,
    },
    keyHighlights: highlights,
  };
}

const DEFAULT_MOBILE_DEVELOPMENT_INPUT: MobileDevelopmentFormInput = {
  productName: "",
  mobileApplicationName: "",
  projectObjective: "",
  targetUsersTags: [],
  developmentStatus: "",
  appMockupImageUrl: "",
  architecturePattern: "",
  mobileFramework: "",
  platform: [],
  stateManagement: "",
  navigationArchitecture: "",
  offlineStrategy: "",
  architectureStatus: "",
  mobileArchitectureDiagramUrl: "",
  uiFramework: "",
  designSystem: "",
  responsiveDesign: "",
  accessibilityCompliance: "",
  themeSupport: "",
  localizationSupport: "",
  uiReadinessScore: 0,
  uiScreensPreviewUrl: "",
  apiIntegrationList: [],
  integrationStatus: "",
  totalApisIntegrated: 0,
  successfulCallsPct: "",
  lastSync: "",
  deviceCapabilitiesList: [],
  deviceIntegrationScore: 0,
  authenticationMethod: "",
  dataEncryption: "",
  offlineStorage: "",
  apiSecurity: "",
  performanceOptimization: "",
  batteryOptimization: "",
  securityScore: 0,
  testItems: [],
  codeCoverage: 0,
  androidPackageName: "",
  androidPackageSize: "",
  iosPackageName: "",
  iosPackageSize: "",
  googlePlayStatus: "",
  appleAppStoreStatus: "",
  versionCode: 0,
  releaseStatus: "",
  aiAssessment: {
    aiOverallMobileScore: 0,
    aiCodeQualityScore: 0,
    aiUiReview: 0,
    aiPerformanceAnalysis: 0,
    aiSecurityReview: 0,
    aiCrashPrediction: 0,
    aiUxSuggestions: 0,
  },
  summary: {
    overallMobileScore: 0,
    developmentProgress: 0,
    uiReadiness: 0,
    performanceReadiness: 0,
    storeReadiness: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Mobile Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Software Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "UI/UX Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "QA Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "DevOps Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Product Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

const DEFAULT_MOCK_RECORD: MobileDevelopmentRecord = {
  id: "",
  mobileId: "",
  formCode: "",
  mobileProjectName: "",
  mobileAppVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedSoftwareDevelopmentId: "",
  linkedSoftwareDevelopmentTitle: "",
  linkedProductArchitectureId: "",
  linkedProductArchitectureTitle: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedProductRoadmapId: "",
  linkedProductRoadmapTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  businessUnit: "",
  mobileArchitectId: "",
  mobileArchitectName: "",
  mobileArchitectAvatar: "",
  lastUpdated: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    productName: "",
    mobileApplicationName: "",
    projectObjective: "",
    targetUsersTags: [],
    developmentStatus: "",
    appMockupImageUrl: "",
    architecturePattern: "",
    mobileFramework: "",
    platform: [],
    stateManagement: "",
    navigationArchitecture: "",
    offlineStrategy: "",
    architectureStatus: "",
    mobileArchitectureDiagramUrl: "",
    uiFramework: "",
    designSystem: "",
    responsiveDesign: "",
    accessibilityCompliance: "",
    themeSupport: "",
    localizationSupport: "",
    uiReadinessScore: 0,
    uiScreensPreviewUrl: "",
    apiIntegrationList: [],
    integrationStatus: "",
    totalApisIntegrated: 0,
    successfulCallsPct: "",
    lastSync: "",
    deviceCapabilitiesList: [],
    deviceIntegrationScore: 0,
    authenticationMethod: "",
    dataEncryption: "",
    offlineStorage: "",
    apiSecurity: "",
    performanceOptimization: "",
    batteryOptimization: "",
    securityScore: 0,
    testItems: [],
    codeCoverage: 0,
    androidPackageName: "",
    androidPackageSize: "",
    iosPackageName: "",
    iosPackageSize: "",
    googlePlayStatus: "",
    appleAppStoreStatus: "",
    versionCode: 0,
    releaseStatus: "",
    aiAssessment: {
      aiOverallMobileScore: 0,
      aiCodeQualityScore: 0,
      aiUiReview: 0,
      aiPerformanceAnalysis: 0,
      aiSecurityReview: 0,
      aiCrashPrediction: 0,
      aiUxSuggestions: 0,
    },
    summary: {
      overallMobileScore: 0,
      developmentProgress: 0,
      uiReadiness: 0,
      performanceReadiness: 0,
      storeReadiness: 0,
      recommendation: "",
    },
    attachments: [],
    reviewers: [{ id: "rev-1", role: "Mobile Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Software Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "UI/UX Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "QA Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "DevOps Engineer", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-6", role: "Product Manager", person: "", decision: "Pending", status: "Pending", date: null }, { id: "rev-7", role: "CTO", person: "", decision: "Pending", status: "Pending", date: null }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  ...calculateMobileDevelopmentScores(DEFAULT_MOBILE_DEVELOPMENT_INPUT),
  linkedMobileOperationsId: null,
  approvalDecision: null,
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;

export const getMobileDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: MobileDevelopmentRecord }> => {
    const result = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_MOCK_RECORD };
  }
);

export const saveMobileDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<MobileDevelopmentFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: MobileDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_MOCK_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateMobileDevelopmentScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).mobileProjectName ?? "",
      ownerName: (base as any).mobileArchitectName ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).mobileId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const advanceMobileDevelopmentStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: MobileDevelopmentStage }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: MobileDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? DEFAULT_MOCK_RECORD;
    const stageMap: Record<string, { label: string; stageNumber: number }> = {
      mobile_architecture_uiux: { label: "Stage 1: Mobile Architecture & UI/UX", stageNumber: 1 },
      application_development: { label: "Stage 2: Application Development", stageNumber: 2 },
      testing_deployment: { label: "Stage 3: Testing & Deployment", stageNumber: 3 },
      review_release: { label: "Stage 4: Review & Release", stageNumber: 4 },
    };
    const target = stageMap[data.targetStage];
    const record = {
      ...base,
      currentStage: data.targetStage,
      currentStageLabel: target.label,
      stages: (base.stages ?? []).map((stg: any) => {
        if (stg.stageNumber < target.stageNumber) return { ...stg, status: "completed" };
        if (stg.stageNumber === target.stageNumber) return { ...stg, status: "in_progress" };
        return { ...stg, status: "pending" };
      }),
      projectName: base.mobileProjectName ?? "",
      ownerName: base.mobileArchitectName ?? "Rahul Sharma",
      recordCode: base.id ?? base.mobileId ?? "",
    };
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitMobileDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: MobileDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_MOCK_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_MOCK_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_MOCK_RECORD };
  });

export const reviewMobileDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: MobileDevelopmentApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: MobileDevelopmentRecord }> => {
    const result = (withDefaults(DEFAULT_MOCK_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Mobile App Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
