// Magnertia ERP - Decision Support Domain Service
// Structured Decision Intelligence, Options Evaluation, Risk Matrix, and Action Outcomes

export interface DecisionKpi {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
  iconName: string;
}

export interface DecisionRecord {
  id: string;
  topic: string;
  businessArea: string;
  priority: "High" | "Medium" | "Low";
  status: "In Progress" | "Pending Approval" | "Analysis" | "Draft" | "Review" | "Completed";
  dueDate: string;
  owner: string;
  investment: string;
  expectedBenefit: string;
}

export interface DecisionOption {
  name: string;
  investment: string;
  expectedBenefit: string;
  roi: string;
  risk: "Low" | "Medium" | "High";
  score: number;
}

export interface DecisionRiskItem {
  id: number;
  risk: string;
  category: string;
  probability: "High" | "Medium" | "Low";
  impact: "High" | "Medium" | "Low";
  score: number;
  mitigation: string;
}

export interface DecisionActionItem {
  id: number;
  action: string;
  owner: string;
  dueDate: string;
  status: "In Progress" | "Not Started" | "Completed";
}

export const DSS_KPIS: DecisionKpi[] = [
  {
    id: "dss-open",
    label: "Open Decisions",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dss-appr",
    label: "Pending Approval",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dss-overdue",
    label: "Overdue Decisions",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dss-act",
    label: "Actions in Progress",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dss-comp",
    label: "Completed Decisions",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dss-benefit",
    label: "Estimated Benefit",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
];

export const DSS_RECENT_DECISIONS: DecisionRecord[] = [];

export const DSS_OPTIONS: DecisionOption[] = [];

export const DSS_RISKS: DecisionRiskItem[] = [];

export const DSS_ACTIONS: DecisionActionItem[] = [];
