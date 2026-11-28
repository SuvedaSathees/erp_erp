import { createServerFn } from "@tanstack/react-start";
import type {
  ApiDevelopmentApprovalDecision,
  ApiDevelopmentFormInput,
  ApiDevelopmentRecord,
  ApiDevelopmentStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { completionRecommendation, scoreSections } from "./formCompletion";
import { currentUserName } from "./actor.server";
const MODULE_TYPE = "api-development";

/** Scores are form completion per section (share of fields filled in). */
export function calculateApiDevelopmentScores(input: Partial<ApiDevelopmentFormInput>) {
  const { pct, overallPct } = scoreSections(input, {
    design: {
      label: "Design",
      fields: [
        "apiName", "businessObjective", "functionalDescription", "apiCategory", "apiStyle", "protocol",
        "endpointStructure", "uriNamingConvention", "versionStrategy", "deprecationPolicy",
        "integrationConfig", "documentationInfo",
      ],
    },
    security: { label: "Security", fields: ["authMethod", "authorizationModel", "tokenExpiryMinutes", "rateLimit", "securityPolicy"] },
    validation: { label: "Testing", fields: ["testSummary"] },
    deployment: {
      label: "Deployment",
      fields: ["deploymentEnvironment", "primaryDataSource", "databaseConnection", "cicdPipeline", "apiGateway", "deploymentConfig"],
    },
    operations: { label: "Operations", fields: ["monitoringSummary"] },
  });
  return {
    designReadinessScore: pct.design,
    securityScore: pct.security,
    validationScore: pct.validation,
    deploymentReadinessScore: pct.deployment,
    operationalScore: pct.operations,
    overallApiScore: overallPct,
  };
}

export const DEFAULT_RECORD: ApiDevelopmentRecord = {
  id: "",
  apiDevelopmentId: "",
  formCode: "",
  apiProjectName: "",
  apiVersion: "",
  workflowStatus: "Draft",
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProductId: "",
  linkedSoftwareDevId: "",
  linkedCloudPlatformId: "",
  linkedMobileAppDevId: "",
  linkedEmbeddedSystemsDevId: "",
  apiArchitectName: "",
  apiArchitectAvatar: "",
  businessUnit: "",
  apiName: "",
  businessObjective: "",
  functionalDescription: "",
  consumerApplications: [],
  apiCategory: "",
  deploymentEnvironment: "",
  developmentStatus: "",
  designReadinessScore: 0,
  securityScore: 0,
  integrationScore: 0,
  documentationScore: 0,
  validationScore: 0,
  deploymentReadinessScore: 0,
  operationalScore: 0,
  aiOverallScore: 0,
  overallApiScore: 0,
  endpoints: [],
  securityPolicy: {
    authMethod: "",
    authorizationModel: "",
    tokenExpiryMinutes: 0,
    apiKeyManagement: false,
    rbacEnabled: false,
    rateLimit: "",
    securityScore: 0,
  },
  integrationConfig: {
    primaryDataSource: "",
    databaseConnection: "",
    erpIntegration: false,
    cloudIntegration: false,
    thirdPartyIntegration: false,
    webhookIntegration: false,
    integrationScore: 0,
  },
  documentationInfo: {
    openApiSpecName: "",
    openApiSpecSize: "",
    swaggerDocName: "",
    swaggerDocSize: "",
    sampleRequestsName: "",
    sampleRequestsSize: "",
    sampleResponsesName: "",
    sampleResponsesSize: "",
    errorCodesCount: 0,
    sdkLanguages: [],
    documentationScore: 0,
  },
  testSummary: {
    unitTesting: "",
    integrationTesting: "",
    loadTesting: "",
    securityTesting: "",
    contractTesting: "",
    testCoveragePercentage: 0,
    validationScore: 0,
  },
  deploymentConfig: {
    cicdPipeline: "",
    apiGateway: "",
    environment: "",
    versionStrategy: "",
    deprecationPolicy: "",
    releaseStatus: "",
    deploymentReadinessScore: 0,
  },
  monitoringSummary: {
    apiMonitoringTool: "",
    requestAnalyticsEnabled: false,
    errorMonitoringEnabled: false,
    latencyMonitoringEnabled: false,
    slaMonitoringEnabled: false,
    usageDashboardEnabled: false,
    operationalScore: 0,
    requestTrend7Days: [],
  },
  aiAssessment: {
    aiApiDesignScore: 0,
    aiSecurityReview: 0,
    aiPerformanceAnalysis: 0,
    aiScalabilityAnalysis: 0,
    aiDocumentationReview: 0,
    aiImprovementSuggestionsCount: 0,
    aiOverallScore: 0,
    recommendations: [],
  },
  readinessSummary: {
    designReadiness: 0,
    securityReadiness: 0,
    testingReadiness: 0,
    deploymentReadiness: 0,
    overallApiScore: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ role: "API Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Software Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Cloud Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Security Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "QA Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CTO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }],
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;


export const getApiDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: ApiDevelopmentRecord }> => {
    const result = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_RECORD };
  }
);

export const saveApiDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<ApiDevelopmentFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: ApiDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateApiDevelopmentScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).apiProjectName ?? "",
      ownerName: (base as any).apiArchitectName ?? "",
      recordCode: (base as any).id ?? (base as any).apiDevelopmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitApiDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: ApiDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_RECORD };
  });

export const reviewApiDevelopmentFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      decision: ApiDevelopmentApprovalDecision;
      comments?: string;
    }) => data
  )
  .handler(async ({ data }): Promise<{ success: boolean; data: ApiDevelopmentRecord }> => {
    const result = (withDefaults(DEFAULT_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "API Architecture Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
