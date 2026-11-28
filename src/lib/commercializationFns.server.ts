import { createServerFn } from "@tanstack/react-start";
import type {
  CommercializationAIAnalytics,
  CommercializationApprovalDecision,
  CommercializationFormInput,
  CommercializationListRow,
  CommercializationLookups,
  CommercializationRecord,
  CommercializationStage,
  CommercializationStatus,
  CommercializationSummary,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";
import { completionRecommendation, scoreSections } from "./formCompletion";

const MODULE_TYPE = "commercialization";

const DEFAULT_COMMERCIALIZATION_RECORD: CommercializationRecord = {
  id: "",
  commercializationPlanId: "",
  formCode: "",
  commercializationProject: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  version: "1.0",
  businessUnit: "",
  commercializationManager: "",
  launchTargetDate: "",
  linkedProductId: "",
  linkedProductCode: "",
  linkedTechnologyId: "",
  linkedTechnologyCode: "",
  linkedPatentId: "",
  linkedPatentCode: "",
  linkedBusinessCaseId: "",
  linkedBusinessCaseCode: "",
  stages: [],
  productOverview: {
    productName: "",
    productCategory: "",
    productDescription: "",
    targetIndustry: "",
    targetCustomers: [],
    valueProposition: "",
    competitiveAdvantage: "",
  },
  marketAnalysis: {
    tamAmount: 0,
    samAmount: 0,
    somAmount: 0,
    customerSegments: "",
    competitorAnalysis: "",
    marketEntryStrategy: "",
    demandForecast5Yr: 0,
  },
  productReadiness: {
    inheritedTrl: "",
    inheritedMrl: "",
    certificationStatus: "",
    regulatoryCompliance: "",
    productValidationStatus: "",
    productionReadiness: "",
    launchReadinessScore: 0,
  },
  manufacturingSupplyChain: {
    manufacturingStrategy: "",
    productionCapacityAnnual: "",
    contractManufacturer: "",
    keySuppliers: [],
    procurementStatus: "",
    inventoryReadiness: "",
    distributionNetwork: "",
  },
  financialPlanning: {
    initialInvestment: 0,
    manufacturingCostPerUnit: 0,
    sellingPricePerUnit: 0,
    revenueProjection5Yr: 0,
    breakEvenPeriodMonths: 0,
    grossMarginPct: 0,
    roiPct: 0,
  },
  salesMarketing: {
    salesModel: "",
    pricingStrategy: "",
    marketingChannels: [],
    distributionChannels: [],
    brandingStrategy: "",
    launchCampaign: "",
    customerSupportStrategy: "",
  },
  partnerships: {
    strategicPartners: [],
    technologyPartners: [],
    manufacturingPartners: [],
    channelPartners: [],
    governmentSupport: [],
    investors: [],
    partnershipStatus: "",
  },
  riskAssessment: {
    technicalRisk: 0,
    marketRisk: 0,
    financialRisk: 0,
    operationalRisk: 0,
    regulatoryRisk: 0,
    overallRiskScore: 0,
    riskMitigationPlan: "",
  },
  aiAnalytics: {
    aiMarketOpportunityScore: 0,
    aiLaunchReadinessScore: 0,
    aiRevenueForecast5Yr: 0,
    aiCustomerAdoptionPredictionPct: 0,
    aiCompetitivePositionScore: 0,
    aiGrowthStrategy: "",
    aiRecommendations: "",
  },
  summary: {
    productReadinessScore: 0,
    marketReadinessScore: 0,
    financialReadinessScore: 0,
    commercializationScore: 0,
    riskControlScore: 0,
    overallLaunchReadiness: 0,
    recommendedAction: "",
    recommendationText: "",
  },
  attachments: [],
  reviewRows: [],
  approvalDecision: null,
  reviewComments: null,
  approvalDate: null,
  linkedProductLaunchProjectId: null,
  linkedProductLaunchProjectCode: null,
  createdBy: "",
  createdAt: "",
  lastModifiedBy: "",
  updatedAt: "",
  auditTrail: [],
} as any;

/**
 * Margin and ROI come from the figures entered; the readiness scores are form completion per
 * section (share of fields filled in). Nothing here is an AI forecast yet.
 */
function computeDerivedFinancialsAndScores(input: CommercializationFormInput): {
  grossMarginPct: number; roiPct: number; aiAnalytics: CommercializationAIAnalytics; summary: CommercializationSummary;
} {
  const fp = input.financialPlanning;
  const cost = fp.manufacturingCostPerUnit || 0;
  const price = fp.sellingPricePerUnit || 0;
  const inv = fp.initialInvestment || 0;
  const rev = fp.revenueProjection5Yr || 0;
  const grossMarginPct = price > 0 && cost > 0 ? Number((((price - cost) / price) * 100).toFixed(2)) : 0;
  const roiPct = inv > 0 && rev > 0 ? Math.round(((rev - inv) / inv) * 100) : 0;

  // Risk control only once every risk has a 1-5 rating.
  const ra = input.riskAssessment;
  const ratings = [ra.technicalRisk, ra.marketRisk, ra.financialRisk, ra.operationalRisk, ra.regulatoryRisk];
  const riskControlScore = ratings.every((r) => r > 0)
    ? 100 - Math.round((ratings.reduce((x, y) => x + y, 0) / 5 / 5) * 60 + 10)
    : 0;

  const { pct, overall, overallPct } = scoreSections(input, {
    product: { label: "Product", fields: ["commercializationProject", "businessUnit", "commercializationManager", "launchTargetDate", "productOverview", "productReadiness"] },
    market: { label: "Market", fields: ["marketAnalysis", "salesMarketing", "partnerships"] },
    financial: { label: "Financial plan", fields: ["financialPlanning", "manufacturingSupplyChain"] },
  });
  const commercializationScore = Math.round((pct.product + pct.market + pct.financial) / 3);
  const recommendation = completionRecommendation(overall, "Proceed to Product Launch");

  return {
    grossMarginPct, roiPct,
    aiAnalytics: {
      aiMarketOpportunityScore: pct.market,
      aiLaunchReadinessScore: overallPct,
      aiRevenueForecast5Yr: rev,
      aiCustomerAdoptionPredictionPct: 0,
      aiCompetitivePositionScore: pct.market,
      aiGrowthStrategy: "",
      aiRecommendations: recommendation,
    },
    summary: {
      productReadinessScore: pct.product,
      marketReadinessScore: pct.market,
      financialReadinessScore: pct.financial,
      commercializationScore,
      riskControlScore,
      overallLaunchReadiness: overallPct,
      recommendedAction: overallPct >= 100 ? "Proceed to Product Launch" : "",
      recommendationText: recommendation,
    },
  };
}

async function getOrDefault(): Promise<CommercializationRecord> {
  const result = withDefaults(DEFAULT_COMMERCIALIZATION_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  return (result as any) ?? DEFAULT_COMMERCIALIZATION_RECORD;
}

async function saveRecord(record: any): Promise<CommercializationRecord> {
  const r = {
    ...record,
    projectName: record.commercializationProject ?? "",
    ownerName: record.commercializationManager ?? "",
    recordCode: record.id ?? record.commercializationPlanId ?? "",
  };
  return ((withDefaults(DEFAULT_COMMERCIALIZATION_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any)) as any;
}

export const getCommercializationLookupsFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<CommercializationLookups> => {
    return {
      productCategories: ["Automotive & Charging Infrastructure", "Industrial Automation", "Clean Energy Systems", "Autonomous Robotics"],
      targetIndustries: ["Electric Mobility / EV Infrastructure", "Commercial Fleet Logistics", "Smart Municipal Transit", "Industrial Ports & Warehousing"],
      marketEntryStrategies: ["Direct Enterprise Sales + OEM Licensing", "Pilot Fleet Deployment", "Channel Partner Distribution", "Joint Venture Launch"],
      certificationStatuses: ["Fully Certified", "In Certification Review", "Testing Phase", "Pending Filing"],
      regulatoryCompliances: ["ISO 26262 & CE Compliant", "Partially Compliant", "Under Audit", "Self-Certified"],
      productValidationStatuses: ["Field Validated", "Lab Validated", "In Field Testing", "Specification Stage"],
      productionReadinesses: ["Pilot Line Ready", "Tooling In Progress", "Prototype Stage", "Mass Production Certified"],
      manufacturingStrategies: ["Contract Manufacturing (CM)", "In-House Assembly", "Hybrid Production", "Licensed Third-Party"],
      procurementStatuses: ["Component Sourced", "Long Lead Items Ordered", "RFQs In Review", "Full Supply Chain Secured"],
      inventoryReadinesses: ["Safety Stock Established", "Buffer Stock In Transit", "Pre-production Sourced", "Just-In-Time Setup"],
      salesModels: ["B2B Enterprise Direct", "B2B2C Platform", "Direct & Channel Hybrid", "Hardware-as-a-Service (HaaS)"],
      pricingStrategies: ["Value-Based Pricing", "Cost-Plus Margin", "Tiered Subscription + Hardware", "Competitive Skimming"],
      partnershipStatuses: ["MoU Executed", "Definitive Agreement", "In Negotiation", "Active Partnership"],
      businessUnits: ["Smart Mobility Division", "Robotics & Mechatronics", "Clean Energy Solutions", "Advanced R&D Center"],
      commercializationManagers: [],
      recommendedActions: ["Proceed to Product Launch", "Refine Go-to-Market Strategy", "Expand Pilot Testing", "Hold / Re-evaluate Strategy"],
    };
  },
);

export const getCommercializationListFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<CommercializationListRow[]> => {
    const records = await listDevelopmentRecordsFn({ data: { moduleType: MODULE_TYPE } });
    if (records.length > 0) {
      return records.map((r: any) => ({
        id: r.id, commercializationPlanId: r.commercializationPlanId ?? r.recordCode,
        commercializationProject: r.commercializationProject ?? r.projectName,
        productName: r.productOverview?.productName ?? "",
        status: r.status ?? r.workflowStatus,
        overallLaunchReadiness: r.summary?.overallLaunchReadiness ?? 0,
        roiPct: r.financialPlanning?.roiPct ?? 0,
        launchTargetDate: r.launchTargetDate ?? "", updatedAt: r.updatedAt ?? "",
      }));
    }
    const d: any = DEFAULT_COMMERCIALIZATION_RECORD;
    return [{
      id: d.id, commercializationPlanId: d.commercializationPlanId,
      commercializationProject: d.commercializationProject,
      productName: d.productOverview.productName, status: d.status,
      overallLaunchReadiness: d.summary.overallLaunchReadiness,
      roiPct: d.financialPlanning.roiPct, launchTargetDate: d.launchTargetDate, updatedAt: d.updatedAt,
    }];
  },
);

export const getCommercializationFn = createServerFn({ method: "GET" })
  .validator((d: string) => d)
  .handler(async (): Promise<CommercializationRecord> => {
    return await getOrDefault();
  });

export const saveCommercializationDraftFn = createServerFn({ method: "POST" })
  .validator((d: { id?: string; input: CommercializationFormInput }) => d)
  .handler(async ({ data: { id, input } }): Promise<CommercializationRecord> => {
    const existing = await getOrDefault();
    const { grossMarginPct, roiPct, aiAnalytics, summary } = computeDerivedFinancialsAndScores(input);
    const updated = {
      ...existing,
      commercializationProject: input.commercializationProject,
      businessUnit: input.businessUnit,
      commercializationManager: input.commercializationManager,
      launchTargetDate: input.launchTargetDate,
      linkedProductId: input.linkedProductId ?? (existing as any).linkedProductId,
      linkedTechnologyId: input.linkedTechnologyId ?? (existing as any).linkedTechnologyId,
      linkedPatentId: input.linkedPatentId ?? (existing as any).linkedPatentId,
      linkedBusinessCaseId: input.linkedBusinessCaseId ?? (existing as any).linkedBusinessCaseId,
      productOverview: input.productOverview,
      marketAnalysis: input.marketAnalysis,
      productReadiness: input.productReadiness,
      manufacturingSupplyChain: input.manufacturingSupplyChain,
      financialPlanning: { ...input.financialPlanning, grossMarginPct, roiPct },
      salesMarketing: input.salesMarketing,
      partnerships: input.partnerships,
      riskAssessment: input.riskAssessment,
      aiAnalytics, summary,
      attachments: input.attachments,
      lastModifiedBy: "",
      updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
    };
    return await saveRecord(updated);
  });

export const completeCommercializationStageFn = createServerFn({ method: "POST" })
  .validator((d: { id: string; stage: CommercializationStage }) => d)
  .handler(async ({ data: { id, stage } }): Promise<CommercializationRecord> => {
    const existing: any = await getOrDefault();
    const stageOrder: CommercializationStage[] = ["product_readiness", "manufacturing_supply_chain", "sales_marketing_planning", "executive_review"];
    const idx = stageOrder.indexOf(stage);
    const nextStage = idx < stageOrder.length - 1 ? stageOrder[idx + 1] : stage;
    const newStages = (existing.stages ?? []).map((st: any) => {
      if (st.stage === stage) return { ...st, completed: true, active: false, completedAt: new Date().toISOString().substring(0, 10) };
      if (st.stage === nextStage) return { ...st, active: true };
      return st;
    });
    const updated = {
      ...existing,
      currentStage: nextStage,
      currentStageLabel: newStages.find((s: any) => s.stage === nextStage)?.label || nextStage,
      status: nextStage as CommercializationStatus,
      stages: newStages,
      updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
    };
    return await saveRecord(updated);
  });

export const submitCommercializationFn = createServerFn({ method: "POST" })
  .validator((d: string) => d)
  .handler(async (): Promise<CommercializationRecord> => {
    const existing: any = await getOrDefault();
    const updated = {
      ...existing,
      status: "executive_review",
      currentStage: "executive_review",
      currentStageLabel: "Executive Review",
      updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
    };
    return await saveRecord(updated);
  });

export const reviewCommercializationFn = createServerFn({ method: "POST" })
  .validator((d: { id: string; decision: CommercializationApprovalDecision; comments?: string; approvalDate?: string }) => d)
  .handler(async ({ data: { id, decision, comments, approvalDate } }): Promise<CommercializationRecord> => {
    const existing: any = await getOrDefault();
    const now = approvalDate || new Date().toISOString().substring(0, 10);
    let nextStatus: CommercializationStatus = "executive_review";
    let launchId: string | undefined;
    let launchCode: string | undefined;

    if (decision === "Approved") {
      nextStatus = "approved";
      launchId = `launch-${Date.now()}`;
      launchCode = "PRJ-LAUNCH-2024-0088";
    } else if (decision === "Approved with Conditions") {
      nextStatus = "approved_with_conditions";
    } else if (decision === "Revision Required") {
      nextStatus = "revision_required";
    } else if (decision === "Rejected") {
      nextStatus = "rejected";
    }

    const updated = {
      ...existing,
      status: nextStatus,
      approvalDecision: decision,
      reviewComments: comments || null,
      approvalDate: now,
      linkedProductLaunchProjectId: launchId || existing.linkedProductLaunchProjectId,
      linkedProductLaunchProjectCode: launchCode || existing.linkedProductLaunchProjectCode,
      updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
    };
    return await saveRecord(updated);
  });

export const generateCommercializationReportFn = createServerFn({ method: "POST" })
  .validator((d: string) => d)
  .handler(async (): Promise<CommercializationRecord> => {
    const existing: any = await getOrDefault();
    const updated = {
      ...existing,
      updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
    };
    return await saveRecord(updated);
  });
