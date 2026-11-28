// Magnertia ERP - AI Insights Domain Service
// Enterprise Natural Language Analytics, Anomaly Intelligence, Model Performance & Workflow

export interface AiInsightKpi {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
  iconName: string;
}

export interface AiTopInsight {
  id: number;
  title: string;
  domain: string;
  impact: "Critical" | "High" | "Medium" | "Low";
  confidence: number;
  status: "New" | "Reviewed" | "Action" | "Resolved";
  recommendation: string;
}

export interface AiAnomalyItem {
  id: number;
  metric: string;
  currentValue: string;
  expectedValue: string;
  deviation: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  rootCause: string;
}

export interface AiModelMonitoringItem {
  id: number;
  model: string;
  type: string;
  accuracy: string;
  drift: "Low" | "Medium" | "High";
  status: "Active" | "Retrain" | "Review";
}

export interface AiInsightRequest {
  id: number;
  question: string;
  domain: string;
  status: "Completed" | "In Progress" | "Pending";
}

export const AI_INSIGHT_KPIS: AiInsightKpi[] = [
  {
    id: "ai-total",
    label: "Total Insights",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "ai-impact",
    label: "High Impact",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "ai-alerts",
    label: "Critical Alerts",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "ai-conf",
    label: "Avg. Confidence",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "ai-recs",
    label: "Recommendations",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "ai-act-cr",
    label: "Actions Created",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "ai-act-comp",
    label: "Actions Completed",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "ai-value",
    label: "Business Impact",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
];

export const AI_TOP_INSIGHTS: AiTopInsight[] = [];

export const AI_ANOMALIES: AiAnomalyItem[] = [];

export const AI_MODELS_MONITORING: AiModelMonitoringItem[] = [];

export const AI_RECENT_REQUESTS: AiInsightRequest[] = [];
