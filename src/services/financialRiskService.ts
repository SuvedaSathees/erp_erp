// Magnertia ERP - Financial Risk Service
// Financial Risk Form - MAICW Classification & Capital Protection Engine

export type FinancialRiskCategory =
  | "Liquidity Risk"
  | "Credit Risk"
  | "Market Risk"
  | "Profitability Risk"
  | "Capital Risk"
  | "Tax Risk"
  | "Treasury Risk"
  | "Investment Risk"
  | "Cost Risk"
  | "Funding Risk";

export type FinancialRiskType = "Existing" | "Emerging" | "Event" | "Residual";
export type FinancialRiskPriority = "Critical" | "High" | "Medium" | "Low";
export type FinancialRiskStatus =
  | "Draft"
  | "Under Assessment"
  | "Open"
  | "Monitoring"
  | "Treatment Required"
  | "Escalated"
  | "Accepted"
  | "Verified"
  | "Closed"
  | "Archived";

export interface FinancialExposureItem {
  id: string; // Auto Number (A) e.g. EXP-001
  type:
    | "Revenue Exposure"
    | "Cost Exposure"
    | "Cash Exposure"
    | "Receivable Exposure"
    | "Payable Exposure"
    | "Debt Exposure"
    | "FX Exposure"
    | "Interest Exposure"
    | "Inventory Exposure"
    | "Investment Exposure"
    | "Tax Exposure"
    | "Contract Exposure";
  account: string;
  counterparty: string;
  grossExposure: number; // in INR Cr
  currency: string;
  currentValue: number; // in INR Cr
  potentialLoss: number; // in INR Cr
  exposureDate: string;
  maturityDate: string;
  status: "Active" | "Hedged" | "Mitigated" | "Settled";
}

export interface FinancialRiskRecord {
  id: string; // Auto Number (A) e.g. FR-2026-001
  riskCode: string; // Controlled Ref (A) e.g. RK-FIN-LIQ-01
  title: string; // Mandatory (M)
  category: FinancialRiskCategory; // Dropdown (M)
  subCategory?: string;
  type: FinancialRiskType; // Dropdown (M)
  businessFunction: string; // Lookup (M)
  department: string; // Lookup (M)
  financialProcess: string; // Lookup (M)
  businessUnit: string; // Lookup (M)
  costCenter?: string; // Lookup (I)
  project?: string; // Lookup (I)
  owner: string; // Lookup (M)
  ownerRole?: string;
  ownerAvatar?: string;
  coordinator?: string; // Lookup (I)
  coordinatorAvatar?: string;
  identificationDate: string; // Date (M)
  reviewDate: string; // Date (M)
  status: FinancialRiskStatus; // Workflow (W)
  priority: FinancialRiskPriority; // Dropdown (M)
  currency: string; // Lookup (M)
  version: string; // Number (A)
  confidentiality: "Internal" | "Confidential" | "Restricted"; // (C)

  // Risk Statement
  statement: string; // Because of [FINANCIAL CAUSE], [FINANCIAL EVENT] may occur, resulting in [FINANCIAL / BUSINESS IMPACT].
  cause: string;
  event: string;
  financialExposure: number; // in INR Cr
  potentialLoss: number; // in INR Cr
  immediateEffect?: string;
  businessImpactSummary?: string;

  // Impact Breakdown
  impacts: {
    potentialLossValue: string; // e.g. "₹ 5.0 Cr"
    revenueImpact: "Critical" | "High" | "Medium" | "Low";
    cashFlowImpact: "Critical" | "High" | "Medium" | "Low";
    supplierImpact: "Critical" | "High" | "Medium" | "Low";
  };

  // Assessment & Scores
  likelihood: number; // 1-5
  impact: number; // 1-5
  inherentScore: number; // Likelihood x Impact (1-25)
  inherentLevel: "Low" | "Moderate" | "High" | "Critical";

  residualLikelihood: number; // 1-5
  residualImpact: number; // 1-5
  residualScore: number; // 1-25
  residualLevel: "Low" | "Moderate" | "High" | "Critical";

  controlEffectiveness: "Effective" | "Partially Effective" | "Ineffective" | "Not Tested";
  treatmentStrategy: "Avoid" | "Reduce" | "Transfer" | "Accept" | "Hedge" | "Diversify";
}

export interface FinancialKRI {
  id: string;
  name: string;
  category: "Liquidity" | "Credit" | "Profitability" | "Debt" | "Working Capital" | "Market";
  current: string;
  threshold: string;
  status: "Red" | "Amber" | "Green";
  trend: "up" | "down" | "neutral";
  metric: string;
  owner: string;
  dataSource: string;
}

export interface FinancialActionItem {
  id: string;
  action: string;
  category: string;
  owner: string;
  dueDate: string;
  budget: string;
  status: "In Progress" | "Open" | "Not Started" | "Completed" | "Verified";
  evidence?: string;
}

export interface FinancialStressScenario {
  id: string;
  name: string;
  assumptions: string;
  revenueImpact: string;
  costImpact: string;
  cashImpact: string;
  ebitdaImpact: string;
  workingCapitalImpact: string;
  fundingImpact: string;
  covenantStatus: "Safe" | "Approaching Limit" | "Breach Warning";
  recoveryPlan: string;
}

export interface FinancialControlItem {
  id: string;
  controlName: string;
  type: "Preventive" | "Detective" | "Corrective" | "Compensating";
  nature: "Automated" | "Manual" | "Hybrid";
  frequency: "Real-time" | "Daily" | "Weekly" | "Monthly" | "Quarterly";
  owner: string;
  designEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  operatingEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  result: "Pass" | "Exception" | "Under Remediation";
  relatedSOP: string;
}

// PRIMARY MASTER RECORD MATCHING SCREENSHOT EXACTLY
export const PRIMARY_FINANCIAL_RISK: FinancialRiskRecord = {
  id: "",
  riskCode: "",
  title: "",
  category: "",
  subCategory: "",
  type: "",
  businessFunction: "",
  department: "",
  financialProcess: "",
  businessUnit: "",
  costCenter: "",
  project: "",
  owner: "",
  ownerRole: "",
  ownerAvatar: "",
  coordinator: "",
  coordinatorAvatar: "",
  identificationDate: "",
  reviewDate: "",
  status: "Draft",
  priority: "Medium",
  currency: "INR (₹)",
  version: "1.0",
  confidentiality: "",
  statement: "",
  cause: "",
  event: "",
  financialExposure: 0,
  potentialLoss: 0,
  immediateEffect: "",
  businessImpactSummary: "",
  impacts: {
    potentialLossValue: "",
    revenueImpact: "",
    cashFlowImpact: "",
    supplierImpact: "",
  },
  likelihood: 0,
  impact: 0,
  inherentScore: 0,
  inherentLevel: "",
  residualLikelihood: 0,
  residualImpact: 0,
  residualScore: 0,
  residualLevel: "",
  controlEffectiveness: "Not Tested",
  treatmentStrategy: "",
};

// TOP 5 FINANCIAL RISKS TABLE (SCREENSHOT MATCH)
export const TOP_FINANCIAL_RISKS: { id: string; title: string; category: string; inherent: number; residual: number; trend: string; trendColor: string; status: string }[] = [];

// KEY RISK INDICATORS TABLE (SCREENSHOT MATCH)
export const FINANCIAL_KRIS: FinancialKRI[] = [];

// RISK TREATMENT ACTIONS TABLE (SCREENSHOT MATCH)
export const FINANCIAL_TREATMENT_ACTIONS: FinancialActionItem[] = [];

// EXPOSURE TREND (₹ Cr) OVER 6 MONTHS (SCREENSHOT MATCH)
export const FINANCIAL_EXPOSURE_TREND: { month: string; totalExposure: number; potentialLoss: number; recoveredMitigated: number }[] = [];

// RISK BY CATEGORY DONUT DISTRIBUTION (SCREENSHOT MATCH: 52 TOTAL RISKS)
export const FINANCIAL_CATEGORY_DISTRIBUTION: { name: string; percentage: number; count: number; color: string }[] = [];

// AI FINANCIAL RISK INSIGHTS (SCREENSHOT MATCH: 6 POINTS)
export const FINANCIAL_AI_INSIGHTS: { num: number; color: string; text: string }[] = [];

// FULL REGISTER DATASET (52 FINANCIAL RISKS)
export const FULL_FINANCIAL_RISKS: FinancialRiskRecord[] = [];

// FINANCIAL EXPOSURES REGISTER (SECTION 5)
export const FINANCIAL_EXPOSURE_REGISTER: FinancialExposureItem[] = [];

// FINANCIAL CONTROLS MASTER (SECTION 27 & 28)
export const FINANCIAL_CONTROLS_MASTER: FinancialControlItem[] = [];

// FINANCIAL STRESS TEST SCENARIOS (SECTIONS 36 & 37)
export const FINANCIAL_STRESS_SCENARIOS: FinancialStressScenario[] = [];

// MAICW FIELD TAXONOMY (SECTION 1)
export const FINANCIAL_MAICW_FIELDS = [
  { field: "Financial Risk ID", type: "Auto Number", maicw: "A", description: "Unique ERP financial risk code (FR-YYYY-XXX)" },
  { field: "Risk Code", type: "Text", maicw: "A", description: "Controlled reference e.g. RK-FIN-LIQ-01" },
  { field: "Risk Title", type: "Text", maicw: "M", description: "Short descriptive risk title (Mandatory)" },
  { field: "Risk Category", type: "Dropdown", maicw: "M", description: "Liquidity, Credit, Market, Profitability, Capital, etc." },
  { field: "Risk Type", type: "Dropdown", maicw: "M", description: "Existing, Emerging, Event, Residual" },
  { field: "Business Function", type: "Lookup", maicw: "M", description: "Affected organizational function (Finance)" },
  { field: "Department", type: "Lookup", maicw: "M", description: "Responsible department (Finance & Accounts)" },
  { field: "Financial Process", type: "Lookup", maicw: "M", description: "Cash Flow, AR, AP, Treasury, FP&A, Pricing" },
  { field: "Business Unit", type: "Lookup", maicw: "M", description: "Operating business unit or subsidiary" },
  { field: "Cost Center", type: "Lookup", maicw: "I", description: "Assigned cost center (FIN-001)" },
  { field: "Project", type: "Lookup", maicw: "I", description: "Related project code (Public Charging Stations)" },
  { field: "Risk Owner", type: "Lookup", maicw: "M", description: "Accountable owner (CFO / Finance Controller)" },
  { field: "Finance Coordinator", type: "Lookup", maicw: "I", description: "Designated finance risk manager" },
  { field: "Identification Date", type: "Date", maicw: "M", description: "Date risk was initially cataloged" },
  { field: "Review Date", type: "Date", maicw: "M", description: "Scheduled periodic review date" },
  { field: "Status", type: "Workflow", maicw: "W", description: "Draft, Under Assessment, Open, Monitoring, Escalated, Closed" },
  { field: "Priority", type: "Dropdown", maicw: "M", description: "Critical, High, Medium, Low" },
  { field: "Currency", type: "Lookup", maicw: "M", description: "INR, USD, EUR, GBP, JPY" },
  { field: "Version", type: "Number", maicw: "A", description: "Automated version control tracking" },
  { field: "Confidentiality", type: "Dropdown", maicw: "C", description: "Internal, Confidential, Restricted" },
];

// REPORTS SUITE (SECTION 47)
export const FINANCIAL_REPORT_DEFINITIONS = [
  { id: "FR-REP-01", name: "Financial Risk Register", category: "Portfolio", desc: "Complete financial risk portfolio with inherent and residual scores" },
  { id: "FR-REP-02", name: "Financial Risk Executive Dashboard", category: "Executive", desc: "CFO-level exposure snapshot, risk velocity, and KRIs" },
  { id: "FR-REP-03", name: "Liquidity & Cash Runway Exposure", category: "Liquidity", desc: "Cash burn, liquidity buffers, and 90-day cash conversion forecast" },
  { id: "FR-REP-04", name: "Cash Flow Risk & Variance Dossier", category: "Cash Flow", desc: "Collections vs obligations, operating cash gaps, and burn indicators" },
  { id: "FR-REP-05", name: "Credit Risk & Customer Aging Matrix", category: "Credit", desc: "DSO, overdue receivables, ECL provisioning, and top customer exposure" },
  { id: "FR-REP-06", name: "Accounts Payable & Supplier Concentration", category: "Payables", desc: "Critical vendor aging, concentration risk, and supply chain continuity" },
  { id: "FR-REP-07", name: "Working Capital Optimization Report", category: "Working Capital", desc: "DIO, DSO, DPO, and cash conversion cycle efficiency" },
  { id: "FR-REP-08", name: "Foreign Exchange Exposure & Hedging", category: "Market", desc: "Open import/export contracts, forward cover %, and FX sensitivity" },
  { id: "FR-REP-09", name: "Interest Rate Risk & Debt Sensitivity", category: "Market", desc: "Floating debt exposure, +100/200/300 bps impact on finance costs" },
  { id: "FR-REP-10", name: "Corporate Debt & Covenant Compliance", category: "Debt", desc: "Total debt, DSCR, Interest Coverage Ratio, and maturity schedules" },
  { id: "FR-REP-11", name: "Capital Strategy & Funding Gap Report", category: "Funding", desc: "Equity fundraising tranches, debt facilities, and runway projections" },
  { id: "FR-REP-12", name: "Revenue Risk & Pipeline Sensitivity", category: "Revenue", desc: "Customer concentration, churn risks, and order backlog conversion" },
  { id: "FR-REP-13", name: "Gross Margin & Cost Escalation Analysis", category: "Profitability", desc: "Standard cost variances, bill of materials inflation, and margin leakage" },
  { id: "FR-REP-14", name: "Customer Concentration Risk Audit", category: "Credit", desc: "Top 1, Top 5, Top 10 customer revenue dependency and default risk" },
  { id: "FR-REP-15", name: "Tax Risk & Statutory Exposure Dossier", category: "Tax", desc: "GST input tax credit reconciliations, pending appeals, and TDS audits" },
  { id: "FR-REP-16", name: "Internal Financial Controls & Fraud Prevention", category: "Governance", desc: "Segregation of duties, maker-checker audits, and authorization trails" },
  { id: "FR-REP-17", name: "Financial Key Risk Indicators (KRI) Log", category: "Monitoring", desc: "Full tracking of 35 financial indicators against tolerance limits" },
  { id: "FR-REP-18", name: "Macroeconomic Financial Stress Test", category: "Stress Test", desc: "Comprehensive simulation of revenue, FX, and cost shocks on liquidity" },
  { id: "FR-REP-19", name: "Financial Risk Treatment Action Plan", category: "Mitigation", desc: "Status, budgets, owners, and evidence for active treatment initiatives" },
  { id: "FR-REP-20", name: "AI Financial Risk Intelligence Digest", category: "AI Analytics", desc: "Automated anomaly detection, predictive cash burn, and margin trends" },
];

export const financialRiskService = {
  getPrimaryRisk: () => PRIMARY_FINANCIAL_RISK,
  getTopRisks: () => TOP_FINANCIAL_RISKS,
  getKRIs: () => FINANCIAL_KRIS,
  getTreatmentActions: () => FINANCIAL_TREATMENT_ACTIONS,
  getExposureTrend: () => FINANCIAL_EXPOSURE_TREND,
  getCategoryDistribution: () => FINANCIAL_CATEGORY_DISTRIBUTION,
  getAIInsights: () => FINANCIAL_AI_INSIGHTS,
  getFullRisks: () => FULL_FINANCIAL_RISKS,
  getExposures: () => FINANCIAL_EXPOSURE_REGISTER,
  getControls: () => FINANCIAL_CONTROLS_MASTER,
  getStressScenarios: () => FINANCIAL_STRESS_SCENARIOS,
  getMAICWFields: () => FINANCIAL_MAICW_FIELDS,
  getReports: () => FINANCIAL_REPORT_DEFINITIONS,
};
