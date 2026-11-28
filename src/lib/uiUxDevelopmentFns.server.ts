import { createServerFn } from "@tanstack/react-start";
import type {
  UiUxDevelopmentApprovalDecision,
  UiUxDevelopmentFormInput,
  UiUxDevelopmentRecord,
  UiUxDevelopmentStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "uiux-development";

export function calculateUiUxDevelopmentScores(input: Partial<UiUxDevelopmentFormInput>) {
  const researchReadiness = input.researchReadinessScore ?? 88;
  const uxReadiness = input.uxReadinessScore ?? 88;
  const uiReadiness = input.uiReadinessScore ?? 87;
  const accessibilityScore = input.accessibilityScore ?? 90;
  const developmentReadiness = input.developmentReadinessScore ?? 90;

  const overallDesignScore = Math.round(
    researchReadiness * 0.15 +
      uxReadiness * 0.25 +
      uiReadiness * 0.25 +
      accessibilityScore * 0.15 +
      developmentReadiness * 0.2
  );

  return {
    researchReadiness,
    uxReadiness,
    uiReadiness,
    accessibilityScore,
    developmentReadiness,
    overallDesignScore: input.overallDesignScore ?? overallDesignScore,
  };
}

export const DEFAULT_RECORD: UiUxDevelopmentRecord = {
  id: "",
  uiUxDevelopmentId: "",
  formCode: "",
  uiUxProjectName: "",
  designVersion: "",
  workflowStatus: "Draft",
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedSoftwareDevId: "",
  linkedSoftwareDevTitle: "",
  linkedMobileAppDevId: "",
  linkedMobileAppDevTitle: "",
  linkedProductArchitectureId: "",
  linkedProductArchitectureTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  businessUnit: "",
  designerId: "",
  designerName: "",
  designerAvatar: "",
  productName: "",
  projectObjective: "",
  businessGoals: "",
  targetPlatforms: [],
  designStatus: "",
  researchMethods: [],
  personasCount: 0,
  userJourneysCount: 0,
  painPointsCount: 0,
  customerFeedbackCount: 0,
  customerFeedbackScore: 0,
  competitorsAnalyzed: 0,
  personas: [],
  userJourneys: [],
  painPoints: [],
  competitors: [],
  sitemapPages: 0,
  navigationStructure: "",
  screenHierarchyLevels: 0,
  contentStructure: "",
  navigationPattern: "",
  architectureReadinessScore: 0,
  lowFiCount: 0,
  hiFiCount: 0,
  screenFlowsCount: 0,
  taskFlowsCount: 0,
  wireframeStatus: "",
  uxScore: 0,
  wireframes: [],
  designSystemVersion: "",
  colorPaletteCount: 0,
  typographyFont: "",
  iconLibraryName: "",
  componentCount: 0,
  brandComplianceStatus: "",
  visualDesignScore: 0,
  accessibilityStandard: "",
  keyboardNavStatus: "",
  screenReaderStatus: "",
  responsiveDesignStatus: "",
  darkModeStatus: "",
  localizationLanguages: [],
  accessibilityScore: 0,
  wcagAudits: [],
  interactivePrototypeAvailable: false,
  prototypeTool: "",
  usabilityTestingStatus: "",
  abTestingStatus: "",
  userSatisfactionScore: 0,
  validationReportStatus: "",
  prototypeStatus: "",
  prototypeEmbedUrl: "",
  designSpecificationStatus: "",
  designTokensStatus: "",
  uiAssetsStatus: "",
  componentLibraryStatus: "",
  cssStyleGuideStatus: "",
  handoffStatus: "",
  developmentReadinessScore: 0,
  aiUxScore: 0,
  aiAccessibilityReview: 0,
  aiConsistencyAnalysis: 0,
  aiUserJourneyAnalysis: 0,
  aiVisualDesignReview: 0,
  aiImprovementSuggestionsCount: 0,
  aiOverallDesignScore: 0,
  aiSuggestions: [],
  researchReadinessScore: 0,
  uxReadinessScore: 0,
  uiReadinessScore: 0,
  overallDesignScore: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ role: "Lead UX Designer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Senior UI Designer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Product Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Software Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "QA Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CTO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }],
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;


export const getUiUxDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: UiUxDevelopmentRecord }> => {
    const result = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_RECORD };
  }
);

export const saveUiUxDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<UiUxDevelopmentFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: UiUxDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateUiUxDevelopmentScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).uiUxProjectName ?? "",
      ownerName: (base as any).designerName ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).uiUxDevelopmentId ?? "",
    };
    const result = (withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitUiUxDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: UiUxDevelopmentRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_RECORD };
  });

export const reviewUiUxDevelopmentFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      decision: UiUxDevelopmentApprovalDecision;
      comments?: string;
    }) => data
  )
  .handler(async ({ data }): Promise<{ success: boolean; data: UiUxDevelopmentRecord }> => {
    const result = (withDefaults(DEFAULT_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "UX Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
