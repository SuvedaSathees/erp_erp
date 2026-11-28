// Magnertia ERP - Predictive Analytics Domain Service
// Machine Learning Models, Forecast Horizons, Feature Importance, Drift Monitoring & Telemetry

export interface PredictiveKpi {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
  iconName: string;
}

export interface PredictiveUseCase {
  id: number;
  name: string;
  domain: string;
  modelType: string;
  status: "Active" | "Deployed" | "Testing" | "Development";
  accuracy: string;
}

export interface RecentPrediction {
  id: string;
  useCase: string;
  period: string;
  predictedValue: string;
  confidence: string;
  status: "Generated" | "Validated" | "Flagged";
}

export interface ModelAlert {
  id: number;
  alert: string;
  severity: "High" | "Medium" | "Low";
  date: string;
  status: "Open" | "In Progress" | "Closed";
}

export interface FeatureImportanceItem {
  feature: string;
  weight: number;
  color: string;
}

export const PREDICTIVE_KPIS: PredictiveKpi[] = [
  {
    id: "pred-use",
    label: "Active Use Cases",
    value: "10",
    change: "↑ 25%",
    isPositive: true,
    subtext: "vs. last quarter",
    iconName: "Target",
  },
  {
    id: "pred-dep",
    label: "Models Deployed",
    value: "6",
    change: "↑ 50%",
    isPositive: true,
    subtext: "vs. last quarter",
    iconName: "Cpu",
  },
  {
    id: "pred-acc",
    label: "Avg Model Accuracy",
    value: "92.3%",
    change: "↑ 4.8%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "CheckCircle",
  },
  {
    id: "pred-gen",
    label: "Predictions Generated",
    value: "1.8M",
    change: "↑ 32%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "Database",
  },
  {
    id: "pred-alert",
    label: "Active Alerts",
    value: "8",
    change: "↓ 20%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "Bell",
  },
  {
    id: "pred-drift",
    label: "Model Drift Detected",
    value: "2",
    change: "↓ 50%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "Activity",
  },
  {
    id: "pred-val",
    label: "Estimated Value",
    value: "₹3.6 Cr",
    change: "↑ 28%",
    isPositive: true,
    subtext: "vs. last quarter",
    iconName: "TrendingUp",
  },
];

export const PREDICTIVE_FEATURE_IMPORTANCE: FeatureImportanceItem[] = [];

export const PREDICTIVE_USE_CASES: PredictiveUseCase[] = [];

export const PREDICTIVE_RECENT_PREDICTIONS: RecentPrediction[] = [];

export const PREDICTIVE_ALERTS: ModelAlert[] = [];
