import { QualityAnalyticsDataset } from "./qualityAnalyticsTypes";

export const INITIAL_ANALYTICS_DATASET: QualityAnalyticsDataset = {
  filters: {
    dateFrom: "",
    dateTo: "",
    plant: "",
    department: "",
    process: "",
    product: "",
    productFamily: "",
    supplier: "",
    customer: "",
    machine: "",
    shift: "",
    qualityCategory: "",
    defectCategory: "",
  },
  executiveKpis: [],
  defectTrend6Months: [],
  defectPareto: [],
  processPerformance: [],
  supplierQuality: [],
  aiInsights: [],
  spcParameters: [],
  copqComponents: [],
  actionTracker: [],
};
