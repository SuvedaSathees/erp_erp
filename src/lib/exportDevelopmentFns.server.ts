import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "export-development";

const DEFAULT_RECORD: any = {
  exportId: "",
  formCode: "",
  exportProject: "",
  exportNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  productCategory: "",
  exportManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  exportObjective: "",
  targetCountry: "",
  countryFlag: "",
  targetCustomerSegments: [],
  exportBusinessModel: "",
  exportStrategy: "",
  strategicPriority: "",
  lifecycleStage: "",
  marketResearchRef: "",
  marketSize: 0,
  exportDemand: 0,
  competitionLevel: "",
  importRegulations: "",
  tradeAgreement: "",
  marketReadinessScore: 0,
  customerType: "",
  buyerDatabase: "",
  distributorDealer: "",
  channelPartner: "",
  rfqReceived: false,
  exportOrderProbability: 0,
  customerReadinessScore: 0,
  productCertifications: [],
  hsCode: "",
  countryCompliance: false,
  exportInspectionRequired: false,
  certificateOfOrigin: false,
  productLocalization: false,
  complianceReadinessScore: 0,
  pricingStrategy: "",
  incoterms: "",
  exportCurrency: "",
  paymentTerms: "",
  exportPrice: 0,
  grossMargin: 0,
  commercialReadinessScore: 0,
  shippingMode: "",
  freightForwarder: "",
  cha: "",
  portOfLoading: "",
  portOfDestination: "",
  packingListReady: false,
  commercialInvoiceReady: false,
  shippingBillReady: false,
  logisticsReadinessScore: 0,
  adBank: "",
  iecNumber: "",
  letterOfCredit: false,
  advancePayment: false,
  ecgcInsurance: false,
  marineInsurance: false,
  paymentTracking: "",
  financialReadinessScore: 0,
  shipmentDate: "",
  containerNumber: "",
  billOfLadingAWB: "",
  customsClearance: false,
  shipmentTracking: "",
  deliveryStatus: "",
  deliveryPerformanceScore: 0,
  aiExportOpportunity: "",
  aiCountryRecommendation: "",
  aiPricingOptimization: "",
  aiLogisticsOptimization: "",
  aiRiskPrediction: "",
  aiExportRecommendation: "",
  aiExportScore: 0,
  marketScore: 0,
  customerScore: 0,
  complianceScore: 0,
  commercialScore: 0,
  logisticsScore: 0,
  financialScore: 0,
  deliveryScore: 0,
  recommendation: "",
  approvals: [{ role: "Export Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Intl Sales Head", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Logistics Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Compliance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.exportProject ?? "",
    ownerName: record.exportManager ?? "",
    recordCode: record.id ?? record.exportId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getExportDevelopmentFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveExportDevelopmentDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitExportDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewExportDevelopmentFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const c = await getOrDefault();
    c.approvalDecision = data.decision;
    c.reviewComments = data.comments ?? "";
    c.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : c.workflowStatus;
    return await saveRecord(c);
  });
