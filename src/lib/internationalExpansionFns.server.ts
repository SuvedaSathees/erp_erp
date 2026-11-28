import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "international-expansion";

const DEFAULT_RECORD: any = {
  expansionId: "",
  formCode: "",
  expansionProject: "",
  expansionNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  countryRegion: "",
  countryFlag: "",
  expansionManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  expansionObjective: "",
  targetCountry: "",
  region: "",
  marketEntryStrategy: "",
  expansionPhase: "",
  strategicPriority: "",
  estimatedLaunchDate: "",
  marketSize: 0,
  tam: 0,
  sam: 0,
  som: 0,
  customerSegments: [],
  marketGrowthRate: 0,
  competitionLevel: "",
  marketAttractivenessScore: 0,
  easeOfDoingBusiness: 0,
  politicalStability: 0,
  economicStability: 0,
  currencyRisk: "",
  taxEnvironment: "",
  laborAvailability: "",
  infrastructureReadiness: 0,
  countryReadinessScore: 0,
  companyRegistration: false,
  businessLicense: false,
  importLicense: false,
  exportLicense: false,
  productCertification: false,
  localTaxRegistration: false,
  customsCompliance: false,
  regulatoryReadinessScore: 0,
  revenueModel: "",
  pricingStrategy: "",
  salesChannel: "",
  distributionStrategy: "",
  partnershipStrategy: "",
  localizationStrategy: "",
  commercialReadinessScore: 0,
  manufacturingSource: "",
  warehouseStrategy: "",
  logisticsNetwork: "",
  inventoryStrategy: "",
  localServicePartner: "",
  erpLocalization: false,
  supplyChainReadinessScore: 0,
  initialInvestment: 0,
  operatingBudget: 0,
  revenueProjection: 0,
  breakEvenPeriod: 0,
  roi: 0,
  fundingSource: "",
  financialReadinessScore: 0,
  politicalRisk: "",
  economicRisk: "",
  currencyRiskVal: "",
  supplyChainRisk: "",
  legalRisk: "",
  cybersecurityRisk: "",
  riskMitigationPlan: "",
  overallRiskScore: 0,
  aiCountryRanking: "",
  aiMarketOpportunity: "",
  aiEntryStrategyRecommendation: "",
  aiPricingRecommendation: "",
  aiDemandForecast: "",
  aiRiskPrediction: "",
  aiExpansionScore: 0,
  recommendation: "",
  approvals: [{ role: "Expansion Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Intl Business Head", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Head", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Head", user: "", status: "Pending", date: "", comments: "" }, { role: "Supply Chain Head", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }, { role: "Board of Directors", user: "", status: "Pending", date: "", comments: "" }],
  userDecision: "",
  userReviewComments: "",
  userApprovalDate: "",
  attachments: [],
  activityHistory: [],
};

async function getOrDefault(): Promise<any> {
  const result = await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } });
  return (withDefaults(DEFAULT_RECORD, result) as any) ?? DEFAULT_RECORD;
}

async function saveRecord(record: any): Promise<any> {
  const r = {
    ...record,
    projectName: record.expansionProject ?? "",
    ownerName: record.expansionManager ?? "",
    recordCode: record.id ?? record.expansionId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getInternationalExpansionFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveInternationalExpansionDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitInternationalExpansionFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewInternationalExpansionFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const c = await getOrDefault();
    c.approvalDecision = data.decision;
    c.reviewComments = data.comments ?? "";
    c.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : c.workflowStatus;
    return await saveRecord(c);
  });
