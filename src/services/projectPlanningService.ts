export interface WbsActivity {
  id: string;
  name: string;
  start: string;
  finish: string;
  duration: string;
  percent: number;
  status: "Planned" | "In Progress" | "Completed";
  owner?: string;
}

export interface WbsDeliverable {
  id: string;
  name: string;
  status: "Complete" | "In Progress" | "Pending";
  acceptanceCriteria?: string;
}

export interface WbsElement {
  id: string;
  code: string;
  name: string;
  type: "Phase" | "Deliverable" | "Work Package" | "Activity" | "Task" | "Milestone";
  level: number;
  parentCode: string | null;
  parentName?: string;
  version: string;
  status: "Planned" | "In Progress" | "Completed" | "On Hold";
  percent: number;
  owner: string;
  ownerRole?: string;
  ownerAvatarText?: string;
  department: string;
  businessUnit: string;
  plannedStart: string;
  plannedFinish: string;
  duration: string;
  calendar: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  critical: boolean;
  budget: string;
  budgetValue: number;
  committed: string;
  actual: string;
  remaining: string;
  description: string;
  deliverables: WbsDeliverable[];
  activities: WbsActivity[];
  weightage: number;
}

export interface ProjectPlanningRecord {
  projectPlanId: string;
  projectCode: string;
  projectName: string;
  customer: string;
  businessUnit: string;
  projectSponsor: string;
  projectType: "Customer Project" | "Internal R&D" | "EPC Project" | "Product Development";
  projectPriority: "Critical" | "High" | "Medium" | "Low";
  projectManager: string;
  department: string;
  plannedStartDate: string;
  plannedEndDate: string;
  projectDuration: string;
  projectPhase: "Initiation" | "Planning" | "Execution" | "Monitoring" | "Closure";
  planningStatus: "Draft" | "Under Review" | "Baseline Approved" | "Active";
  contractValue: string;
  budgetPlanned: string;
  lastUpdated: string;
  totalProjectsCount: number;
  onScheduleCount: number;
  atRiskCount: number;
  delayedCount: number;
  budgetUtilizationPct: number;
  budgetSpentFormatted: string;
  resourcesAllocatedCount: number;
  overallCompletionPct: number;
  wbsElementsCount: number;
  wbsCompletedCount: number;
  wbsInProgressCount: number;
  scope: {
    objective: string;
    businessCase: string;
    inScope: string[];
    outOfScope: string[];
    deliverables: string[];
    acceptanceCriteria: string[];
    constraints: string[];
    assumptions: string[];
  };
  wbsList: WbsElement[];
}

export const INITIAL_WBS_ELEMENTS: WbsElement[] = [];

export const INITIAL_PLANNING_RECORD: ProjectPlanningRecord = {
  projectPlanId: "",
  projectCode: "",
  projectName: "",
  customer: "",
  businessUnit: "",
  projectSponsor: "",
  projectType: "",
  projectPriority: "",
  projectManager: "",
  department: "",
  plannedStartDate: "",
  plannedEndDate: "",
  projectDuration: "",
  projectPhase: "Planning",
  planningStatus: "Draft",
  contractValue: "",
  budgetPlanned: "",
  lastUpdated: "",
  totalProjectsCount: 0,
  onScheduleCount: 0,
  atRiskCount: 0,
  delayedCount: 0,
  budgetUtilizationPct: 0,
  budgetSpentFormatted: "",
  resourcesAllocatedCount: 0,
  overallCompletionPct: 0,
  wbsElementsCount: 0,
  wbsCompletedCount: 0,
  wbsInProgressCount: 0,
  scope: {
    objective: "",
    businessCase: "",
    inScope: [],
    outOfScope: [],
    deliverables: [],
    acceptanceCriteria: [],
    constraints: [],
    assumptions: [],
  },
  wbsList: [],
};

class ProjectPlanningService {
  private record: ProjectPlanningRecord = INITIAL_PLANNING_RECORD;

  async getRecord(): Promise<ProjectPlanningRecord> {
    return { ...this.record };
  }

  async updateRecord(updated: Partial<ProjectPlanningRecord>): Promise<ProjectPlanningRecord> {
    this.record = {
      ...this.record,
      ...updated,
      lastUpdated: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }) + " " + new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    };
    return { ...this.record };
  }

  async getWbsElement(code: string): Promise<WbsElement | undefined> {
    return this.record.wbsList.find((w) => w.code === code);
  }

  async updateWbsElement(code: string, updates: Partial<WbsElement>): Promise<WbsElement> {
    const idx = this.record.wbsList.findIndex((w) => w.code === code);
    if (idx >= 0) {
      this.record.wbsList[idx] = {
        ...this.record.wbsList[idx],
        ...updates,
      };
      return { ...this.record.wbsList[idx] };
    }
    throw new Error(`WBS code ${code} not found`);
  }

  async addWbsElement(element: WbsElement): Promise<WbsElement> {
    this.record.wbsList.push(element);
    this.record.wbsElementsCount = this.record.wbsList.length;
    return element;
  }
}

export const projectPlanningService = new ProjectPlanningService();
