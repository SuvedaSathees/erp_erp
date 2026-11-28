// Magnertia ERP - SOP Library Service
// Management -> Knowledge Management -> SOP Library
// SOP Library Form — MAICW Classification Master & Data Service

export interface SOPRecord {
  sopId: string;
  sopNumber: string;
  sopTitle: string;
  sopType: "Corporate SOP" | "Department SOP" | "Process SOP" | "Work Process SOP" | "Operational SOP" | "Technical SOP" | "Quality SOP" | "Safety SOP";
  sopCategory: "Management" | "Engineering" | "Product Development" | "Manufacturing" | "Quality" | "Supply Chain" | "Safety" | "Compliance";
  department: string;
  process: string;
  subProcess?: string;
  processOwner: string;
  sopOwner: string;
  organization: string;
  plantSite: string;
  effectiveDate: string;
  reviewDate: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  status: "Draft" | "Review" | "Approved" | "Published" | "Revision" | "Obsolete" | "Archived";
  version: string;
  confidentiality: "Public" | "Internal" | "Confidential" | "Restricted";
  description?: string;
}

export interface SOPKPIs {
  totalSops: number;
  totalChange: number;
  published: number;
  publishedChange: number;
  underReview: number;
  underReviewChange: number;
  dueForReview: number;
  dueForReviewChange: number;
  obsolete: number;
  obsoleteChange: number;
  acknowledgementRate: number;
  acknowledgementRateChange: number;
}

export interface RelatedDocumentItem {
  id: string;
  documentName: string;
  type: string;
  version: string;
  status: "Active" | "Pending" | "Archived";
}

export interface TrainingCompetencyItem {
  id: string;
  trainingModule: string;
  mandatory: boolean;
  trained: string;
  completion: number;
}

export interface SOPRevisionItem {
  version: string;
  date: string;
  changedBy: string;
  changeDescription: string;
}

export interface SOPDistributionData {
  acknowledged: number;
  pending: number;
  overdue: number;
  acknowledgementRate: number;
}

export const PRIMARY_SOP_RECORD: SOPRecord = {
  sopId: "",
  sopNumber: "",
  sopTitle: "",
  sopType: "",
  sopCategory: "",
  department: "",
  process: "",
  subProcess: "",
  processOwner: "",
  sopOwner: "",
  organization: "",
  plantSite: "",
  effectiveDate: "",
  reviewDate: "",
  priority: "Medium",
  status: "Draft",
  version: "1.0",
  confidentiality: "",
  description: "",
};

export const SOP_EXECUTIVE_KPIS: SOPKPIs = {
  totalSops: 0,
  totalChange: 0,
  published: 0,
  publishedChange: 0,
  underReview: 0,
  underReviewChange: 0,
  dueForReview: 0,
  dueForReviewChange: 0,
  obsolete: 0,
  obsoleteChange: 0,
  acknowledgementRate: 0,
  acknowledgementRateChange: 0,
};

export const SOP_DISTRIBUTION_DATA: SOPDistributionData = {
  acknowledged: 0,
  pending: 0,
  overdue: 0,
  acknowledgementRate: 0,
};

export const SOP_RELATED_DOCUMENTS: RelatedDocumentItem[] = [];

export const SOP_TRAINING_MODULES: TrainingCompetencyItem[] = [];

export const SOP_COMPLIANCE_LINKS = {
  isoClause: "",
  regulatoryRequirement: "",
  legalRequirement: "",
  riskReference: "",
  relatedPolicies: "",
};

export const SOP_REVISIONS: SOPRevisionItem[] = [];

export const SOP_AI_INSIGHTS: string[] = [];

export const SOP_MASTER_REGISTER: SOPRecord[] = [];
