// Magnertia ERP - Legal Register Service
// Management -> Risk Management -> Legal Register
// Master Data, Legal Obligations, Regulatory Authorities, Compliance Assessments & Controlled Audit Reports

export interface LegalRegisterRecord {
  legalRegisterId: string;
  legalCode: string;
  legalRequirementTitle: string;
  legalCategory: "Labour" | "Corporate" | "Tax" | "Environmental" | "Product" | "Safety" | "Cyber" | "Customs";
  jurisdiction: "Central" | "State" | "Local" | "International";
  country: string;
  stateRegion: string;
  regulatoryAuthority: string;
  lawRegulationNo: string;
  versionAmendment: string;
  businessFunction: string;
  department: string;
  process: string;
  legalOwner: {
    name: string;
    initials: string;
    email: string;
  };
  complianceCoordinator: {
    name: string;
    initials: string;
    email: string;
  };
  siteLocation: string;
  effectiveDate: string;
  reviewDate: string;
  status: "Active" | "Under Review" | "Repealed" | "Superseded";
  applicability: "Applicable" | "Partially Applicable" | "Not Applicable";
  complianceStatus: "Compliant" | "Partial" | "Gap" | "Non-Compliant";
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  requirementDescription: string;
  applicabilityDetail: string;
  complianceDeadline: string;
  scope: string;
  keyComplianceActions: string[];
  currentStatus: string;
}

export interface LegalObligationItem {
  id: string;
  obligation: string;
  frequency: "One Time" | "Daily" | "Weekly" | "Monthly" | "Annual" | "Continuous";
  dueDate: string;
  status: "Closed" | "Compliant" | "Due Soon" | "In Progress" | "Overdue";
}

export interface LegalAssessmentItem {
  id: string;
  date: string;
  assessor: string;
  result: "Compliant" | "Partial" | "Non-Compliant";
  findings: number;
}

export interface LegalRiskItem {
  id: string;
  risk: string;
  likelihood: number;
  impact: number;
  score: number;
  level: "Critical" | "High" | "Medium" | "Low";
}

export interface RegulatoryUpdateItem {
  id: string;
  date: string;
  title: string;
  authority: string;
  impact: "Critical" | "High" | "Medium" | "Low";
  status: "Review" | "Action Required" | "Implemented";
}

export interface LegalDocumentItem {
  id: string;
  documentName: string;
  type: "Certificate" | "Document" | "Filing" | "Audit Report" | "License";
  version: string;
  uploadDate: string;
  status: "Valid" | "Expiring" | "Expired";
}

export interface ComplianceTrendPoint {
  date: string;
  compliance: number;
}

export interface ControlledLegalReport {
  id: string;
  code: string;
  title: string;
  category: "Inventory & Laws" | "Obligations & Deadlines" | "Audit & Inspection" | "CAPA & Gaps" | "Risk & Permits" | "AI & Governance";
  purpose: string;
  periodicity: "Real-time" | "Monthly" | "Quarterly" | "Annual";
  recordsCount: number;
  lastGenerated: string;
  downloadFormat: "PDF / Excel / CSV";
  status: "Certified" | "Active";
}

export interface LegalKPIMetric {
  id: string;
  domain: "Compliance" | "Obligations" | "Licenses" | "Audits" | "CAPA" | "Risk";
  metric: string;
  target: string;
  actual: string;
  variance: string;
  trend: "up" | "down" | "neutral";
  status: "Optimal" | "Good" | "Attention" | "Critical";
}

// Primary Record from Screenshot
export const PRIMARY_LEGAL_RECORD: LegalRegisterRecord = {
  legalRegisterId: "",
  legalCode: "",
  legalRequirementTitle: "",
  legalCategory: "",
  jurisdiction: "",
  country: "",
  stateRegion: "",
  regulatoryAuthority: "",
  lawRegulationNo: "",
  versionAmendment: "",
  businessFunction: "",
  department: "",
  process: "",
  legalOwner: {
    name: "",
    initials: "",
    email: "",
  },
  complianceCoordinator: {
    name: "",
    initials: "",
    email: "",
  },
  siteLocation: "",
  effectiveDate: "",
  reviewDate: "",
  status: "",
  applicability: "Not Applicable",
  complianceStatus: "",
  riskLevel: "",
  requirementDescription: "",
  applicabilityDetail: "",
  complianceDeadline: "",
  scope: "",
  keyComplianceActions: [],
  currentStatus: "",
};

// Executive Top KPI Widgets (from Screenshot)
export const LEGAL_EXECUTIVE_KPIS = [
  {
    id: "total",
    label: "Total Requirements",
    value: 0,
    change: "",
    trend: "",
    color: "blue",
    subtext: "",
  },
  {
    id: "compliant",
    label: "Compliant",
    value: 0,
    change: "",
    trend: "",
    color: "emerald",
    subtext: "",
  },
  {
    id: "partial",
    label: "Partial Compliance",
    value: 0,
    change: "",
    trend: "",
    color: "amber",
    subtext: "",
  },
  {
    id: "non-compliant",
    label: "Non-Compliant",
    value: 0,
    change: "",
    trend: "",
    color: "red",
    subtext: "",
  },
  {
    id: "due",
    label: "Due in 30 Days",
    value: 0,
    change: "",
    trend: "",
    color: "purple",
    subtext: "",
  },
  {
    id: "risks",
    label: "Open Legal Risks",
    value: 0,
    change: "",
    trend: "",
    color: "teal",
    subtext: "",
  },
];

// Key Dates (Section 4)
export const LEGAL_KEY_DATES: { label: string; date: string }[] = [];

// Related Legal Obligations (Section 6)
export const RELATED_OBLIGATIONS: LegalObligationItem[] = [];

// Recent Compliance Assessments (Section 7)
export const RECENT_ASSESSMENTS: LegalAssessmentItem[] = [];

// Legal Risk Matrix (Section 8)
export const LEGAL_RISK_ITEMS: LegalRiskItem[] = [];

// Regulatory Updates (Section 9)
export const REGULATORY_UPDATES: RegulatoryUpdateItem[] = [];

// Documents & Evidence (Section 10)
export const LEGAL_DOCUMENTS: LegalDocumentItem[] = [];

// Compliance Trend (Section 11)
export const COMPLIANCE_TREND_DATA: ComplianceTrendPoint[] = [];

// 18 Controlled Reports from Section 32
export const CONTROLLED_LEGAL_REPORTS: ControlledLegalReport[] = [
  {
    id: "REP-LEG-001",
    code: "LR-001",
    title: "Legal Register",
    category: "Inventory & Laws",
    purpose: "Master inventory of all central, state, and local statutes, acts, rules, and statutory notifications",
    periodicity: "Real-time",
    recordsCount: 128,
    lastGenerated: "25-Sep-2026 14:00",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-002",
    code: "ALR-002",
    title: "Applicable Law Register",
    category: "Inventory & Laws",
    purpose: "Filter of directly enforceable acts mapped across manufacturing, labour, EHS, and tax domains",
    periodicity: "Monthly",
    recordsCount: 84,
    lastGenerated: "20-Sep-2026 11:30",
    downloadFormat: "PDF / Excel / CSV",
    status: "Active",
  },
  {
    id: "REP-LEG-003",
    code: "LOR-003",
    title: "Legal Obligation Register",
    category: "Obligations & Deadlines",
    purpose: "Detailed record of 240+ recurring, periodic, and transactional compliance obligations",
    periodicity: "Real-time",
    recordsCount: 242,
    lastGenerated: "25-Sep-2026 10:15",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-004",
    code: "RAR-004",
    title: "Regulatory Authority Register",
    category: "Inventory & Laws",
    purpose: "Directory of issuing authorities, submission portals, regional offices, and designated nodal officers",
    periodicity: "Quarterly",
    recordsCount: 28,
    lastGenerated: "18-Sep-2026 10:20",
    downloadFormat: "PDF / Excel / CSV",
    status: "Active",
  },
  {
    id: "REP-LEG-005",
    code: "LCR-005",
    title: "Legal Compliance Report",
    category: "Inventory & Laws",
    purpose: "Executive summary of statutory compliance percentages, compliant obligations, and risk levels",
    periodicity: "Monthly",
    recordsCount: 128,
    lastGenerated: "22-Sep-2026 16:45",
    downloadFormat: "PDF / Excel / CSV",
    status: "Active",
  },
  {
    id: "REP-LEG-006",
    code: "LGR-006",
    title: "Legal Gap Report",
    category: "CAPA & Gaps",
    purpose: "Identification and action tracking for 12 non-compliant conditions and 14 partial requirements",
    periodicity: "Real-time",
    recordsCount: 26,
    lastGenerated: "25-Sep-2026 09:30",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-007",
    code: "LRR-007",
    title: "Legal Risk Report",
    category: "Risk & Permits",
    purpose: "5×5 risk assessments detailing legal exposure, potential penalty calculations, and mitigations",
    periodicity: "Monthly",
    recordsCount: 18,
    lastGenerated: "19-Sep-2026 15:10",
    downloadFormat: "PDF / Excel / CSV",
    status: "Active",
  },
  {
    id: "REP-LEG-008",
    code: "LPR-008",
    title: "License & Permit Report",
    category: "Risk & Permits",
    purpose: "Current status, validity windows, conditions, and renewal pipelines for all factory & commercial permits",
    periodicity: "Real-time",
    recordsCount: 28,
    lastGenerated: "24-Sep-2026 11:00",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-009",
    code: "FCR-009",
    title: "Filing Compliance Report",
    category: "Obligations & Deadlines",
    purpose: "Statutory returns, tax filings, environmental manifests, and labour returns filed with authorities",
    periodicity: "Monthly",
    recordsCount: 52,
    lastGenerated: "21-Sep-2026 13:45",
    downloadFormat: "PDF / Excel / CSV",
    status: "Active",
  },
  {
    id: "REP-LEG-010",
    code: "RIR-010",
    title: "Regulatory Inspection Report",
    category: "Audit & Inspection",
    purpose: "Logs of government inspectorate visits, documents scrutinized, formal findings, and closure notices",
    periodicity: "Quarterly",
    recordsCount: 8,
    lastGenerated: "15-Sep-2026 14:00",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-011",
    code: "LAR-011",
    title: "Legal Audit Report",
    category: "Audit & Inspection",
    purpose: "Internal and external statutory compliance audit results, sample testing, and legal opinions",
    periodicity: "Quarterly",
    recordsCount: 4,
    lastGenerated: "12-Sep-2026 16:30",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-012",
    code: "NCR-012",
    title: "Non-Compliance Report",
    category: "CAPA & Gaps",
    purpose: "Escalated non-compliance notices, penalty notices, and root cause investigations",
    periodicity: "Real-time",
    recordsCount: 3,
    lastGenerated: "22-Sep-2026 12:15",
    downloadFormat: "PDF / Excel / CSV",
    status: "Active",
  },
  {
    id: "REP-LEG-013",
    code: "CAPAR-013",
    title: "CAPA Report",
    category: "CAPA & Gaps",
    purpose: "Corrective and preventive action tracking for legal findings with target dates and evidence links",
    periodicity: "Real-time",
    recordsCount: 14,
    lastGenerated: "25-Sep-2026 12:15",
    downloadFormat: "PDF / Excel / CSV",
    status: "Active",
  },
  {
    id: "REP-LEG-014",
    code: "RCR-014",
    title: "Regulatory Change Report",
    category: "Inventory & Laws",
    purpose: "Impact assessments for newly gazetted laws, rule amendments, and statutory circulars",
    periodicity: "Monthly",
    recordsCount: 11,
    lastGenerated: "20-Sep-2026 17:30",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-015",
    code: "LC-015",
    title: "Legal Calendar",
    category: "Obligations & Deadlines",
    purpose: "Chronological schedule of statutory filings, inspections, renewals, and legal reviews",
    periodicity: "Real-time",
    recordsCount: 64,
    lastGenerated: "25-Sep-2026 09:00",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-016",
    code: "ECR-016",
    title: "Evidence Coverage Report",
    category: "Audit & Inspection",
    purpose: "Audit trail verifying that every statutory obligation is backed by valid, unexpired documentary proof",
    periodicity: "Monthly",
    recordsCount: 128,
    lastGenerated: "22-Sep-2026 15:20",
    downloadFormat: "PDF / Excel / CSV",
    status: "Active",
  },
  {
    id: "REP-LEG-017",
    code: "MLCR-017",
    title: "Management Legal Compliance Report",
    category: "AI & Governance",
    purpose: "Board of Directors compliance certificate and executive summary of legal risk posture",
    periodicity: "Quarterly",
    recordsCount: 1,
    lastGenerated: "14-Sep-2026 10:00",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
  {
    id: "REP-LEG-018",
    code: "ALIR-018",
    title: "AI Legal Intelligence Report",
    category: "AI & Governance",
    purpose: "Automated legal change impact analysis, predictive non-compliance detection, and case law updates",
    periodicity: "Real-time",
    recordsCount: 128,
    lastGenerated: "25-Sep-2026 16:00",
    downloadFormat: "PDF / Excel / CSV",
    status: "Certified",
  },
];

// Section 33: Legal Compliance KPI Master
export const LEGAL_KPI_MASTER: LegalKPIMetric[] = [
  {
    id: "KPI-001",
    domain: "Compliance",
    metric: "Overall Legal Compliance %",
    target: "100%",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-002",
    domain: "Compliance",
    metric: "Applicable Requirements Conformance",
    target: "100%",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-003",
    domain: "Compliance",
    metric: "Critical Legal Non-Compliance Count",
    target: "0",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-004",
    domain: "Obligations",
    metric: "On-Time Statutory Filing Rate",
    target: "100%",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-005",
    domain: "Obligations",
    metric: "Overdue Statutory Obligations",
    target: "0",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-006",
    domain: "Obligations",
    metric: "Obligations Due in Next 30 Days",
    target: "< 25",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-007",
    domain: "Licenses",
    metric: "Active Statutory License Validity Ratio",
    target: "100%",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-008",
    domain: "Licenses",
    metric: "Expiring Licenses Under Renewal",
    target: "100%",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-009",
    domain: "Audits",
    metric: "Statutory Audit Plan Execution %",
    target: "100%",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-010",
    domain: "Audits",
    metric: "Repeat Legal Findings Ratio",
    target: "0%",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-011",
    domain: "CAPA",
    metric: "Legal CAPA On-Time Closure Rate",
    target: "≥ 90%",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-012",
    domain: "CAPA",
    metric: "Overdue Corrective Actions",
    target: "0",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-013",
    domain: "Risk",
    metric: "High / Critical Legal Risk Exposures",
    target: "≤ 3",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
  {
    id: "KPI-014",
    domain: "Risk",
    metric: "Statutory Surcharge or Penalty Incurred",
    target: "₹0",
    actual: "",
    variance: "",
    trend: "neutral",
    status: "",
  },
];

// Sample Inventory for Live Table View
export const SAMPLE_LEGAL_REGISTER: { id: string; code: string; name: string; category: string; authority: string; location: string; risk: string; status: string }[] = [];
