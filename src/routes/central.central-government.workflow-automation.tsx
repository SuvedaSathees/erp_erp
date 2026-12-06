import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  Play,
  Settings2,
  Calendar,
  Clock,
  Building2,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Plus,
  Trash2,
  Tag,
  AlertTriangle,
  UserCheck,
  ExternalLink,
  Shield,
  Search,
  Filter,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/workflow-automation")({
  head: () => ({
    meta: [
      { title: "Workflow Automation · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Configure triggers, conditions, actions, task routing, notifications and escalation rules for Magnertia Private Limited.",
      },
    ],
  }),
  component: WorkflowAutomationPage,
});

const CHECKLIST_ITEMS = [
  "Workflow purpose and scope defined",
  "Workflow name and unique code assigned",
  "Trigger event selected",
  "Triggering module identified",
  "Conditions documented",
  "Actions ordered and configured",
  "Task owner or routing rule defined",
  "Approval authority identified if required",
  "Notification channel reviewed",
  "Due date and timing rule defined",
  "Escalation conditions defined",
  "Duplicate execution prevention considered",
  "Failure handling and retry policy defined",
  "Permissions and access controls reviewed",
  "Sensitive data exposure minimized",
  "Audit logging requirement defined",
  "Test cases prepared",
  "Test execution reviewed",
  "Workflow owner approval recorded",
  "Activation and rollback plan reviewed",
];

const EVIDENCE_ITEMS = [
  "Workflow specification",
  "Process map / sequence diagram",
  "Trigger and condition matrix",
  "Approval matrix",
  "Role and permission matrix",
  "Notification template",
  "Test case record",
  "Test execution result",
  "Failure / exception test result",
  "Audit log sample",
  "Owner approval record",
  "Change request",
  "Version history",
  "Rollback procedure",
  "Linked ERP record reference",
  "Other supporting evidence",
];

export function WorkflowAutomationPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "WF-CG-2026-0001",
    workflowName: "",
    workflowCode: "WFC-CG-EV-01",
    workflowCategory: "Approval Workflow",
    sourceModule: "Government Affairs",
    executionFrequency: "Event-Based",
    description: "Automate technical dossier review, notification dispatch, and management sign-off upon receiving central regulatory notices.",
    // Section 2
    triggerEvent: "Record Created",
    conditionOperator: "Always",
    conditionField: "priority == 'High'",
    effectiveFrom: "",
    effectiveUntil: "",
    // Section 3
    primaryAction: "Create Task",
    defaultPriority: "Medium",
    assignedOwner: "Regulatory Compliance Lead",
    department: "Government Affairs",
    approvalAuthority: "Head of Legal & Regulatory",
    dueOffsetDays: "3",
    notificationChannel: "In-App Notification",
    // Section 4
    escalationRule: "Notify Workflow Owner",
    escalateAfterDays: "2",
    exceptionNotes: "If assignee is unavailable, auto-escalate to Chief Operating Officer queue.",
    status: "Draft",
    testMode: true,
  };

  const [form, setForm] = useState(initialForm);
  const [steps, setSteps] = useState([
    { id: 1, name: "Validate mandatory statutory documents", type: "Validation", executor: "", enabled: true },
    { id: 2, name: "Generate technical review task for engineering team", type: "Task Creation", executor: "", enabled: true },
    { id: 3, name: "Send high-priority notification to legal counsel", type: "Notification", executor: "", enabled: true },
    { id: 4, name: "Write immutable event record to compliance audit log", type: "Audit Log", executor: "", enabled: true },
  ]);

  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "steps" | "checklist">("register");

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const completedEvidenceCount = Object.values(checkedEvidence).filter(Boolean).length;

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleEvidence = (idx: number) => {
    setCheckedEvidence((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, steps, checklist: checkedItems, evidence: checkedEvidence }, null, 2));
    toast.success("Workflow rule copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Workflow Automation"
      breadcrumb="Central Government › Workflow Automation"
      description="Configure triggers, conditions, actions, task routing, notifications and escalation rules."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Workflow ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">{form.workflowCategory}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Validation Checklist</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Rules validated</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Enabled Steps</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {steps.filter((s) => s.enabled).length} / {steps.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Active step pipeline</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Execution Mode</span>
            <div className="text-lg font-bold text-amber-600 mt-1">{form.testMode ? "Test Mode" : "Live Active"}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.status}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Trigger, Action & Escalation
          </button>
          <button
            onClick={() => setActiveTab("steps")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "steps" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Step Designer (4 Steps)
          </button>
          <button
            onClick={() => setActiveTab("checklist")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "checklist" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Checklist & Evidence
          </button>
        </div>

        {/* Tab 1 */}
        {activeTab === "register" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">1. Workflow Identification & Routing</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Company / Legal Entity<RequiredMark /></label>
                <input
                  type="text"
                  value={form.legalEntity}
                  onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Internal Workflow Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Workflow Name<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Central Authority Notice Escalation and Task Routing Rule"
                  value={form.workflowName}
                  onChange={(e) => setForm({ ...form, workflowName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Workflow Code</label>
                <input
                  type="text"
                  value={form.workflowCode}
                  onChange={(e) => setForm({ ...form, workflowCode: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Trigger Event<RequiredMark /></label>
                <select
                  value={form.triggerEvent}
                  onChange={(e) => setForm({ ...form, triggerEvent: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Record Created</option>
                  <option>Deadline Approaching (&lt;= 7 days)</option>
                  <option>Status Changed to Inspection Scheduled</option>
                  <option>Non-Conformity Raised in Audit</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Primary Action<RequiredMark /></label>
                <select
                  value={form.primaryAction}
                  onChange={(e) => setForm({ ...form, primaryAction: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Create Task</option>
                  <option>Send Multi-channel Alert</option>
                  <option>Request Approver Sign-off</option>
                  <option>Escalate Overdue Status</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Assigned Owner / Role<RequiredMark /></label>
                <input
                  type="text"
                  value={form.assignedOwner}
                  onChange={(e) => setForm({ ...form, assignedOwner: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Escalation Rule</label>
                <input
                  type="text"
                  value={form.escalationRule}
                  onChange={(e) => setForm({ ...form, escalationRule: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Workflow Description / Objective</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Step Designer */}
        {activeTab === "steps" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Workflow Step Designer</h3>
            <p className="text-xs text-muted-foreground">Configured sequence of automated execution operations.</p>
            <div className="space-y-3">
              {steps.map((st, idx) => (
                <div key={st.id} className="p-3 bg-muted/30 border border-border/70 rounded-lg flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <input
                        type="text"
                        value={st.name}
                        onChange={(e) => {
                          const updated = [...steps];
                          updated[idx].name = e.target.value;
                          setSteps(updated);
                        }}
                        className="w-full px-2 py-1 text-xs bg-background border border-border rounded font-medium"
                      />
                      <div className="flex gap-4 mt-1 text-[11px] text-muted-foreground">
                        <span>Type: <strong>{st.type}</strong></span>
                        <span>Executor: <strong>{st.executor}</strong></span>
                      </div>
                    </div>
                  </div>
                  <label className="flex items-center gap-1.5 text-xs cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={st.enabled}
                      onChange={() => {
                        const updated = [...steps];
                        updated[idx].enabled = !updated[idx].enabled;
                        setSteps(updated);
                      }}
                      className="rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span>Enabled</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Checklist */}
        {activeTab === "checklist" && (
          <div className="space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">3. Workflow Validation Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Select items supported by testing and architectural approval.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedItems[idx]}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className={cn(checkedItems[idx] && "font-semibold text-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">4. Workflow Supporting Evidence</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark configuration artifacts attached in vault.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {EVIDENCE_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedEvidence[idx]}
                      onChange={() => toggleEvidence(idx)}
                      className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className={cn(checkedEvidence[idx] && "font-semibold text-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-border/60">
          <div className="text-xs text-muted-foreground">
            Prototype only: no live automation daemon is executed by this view.
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-medium border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Form
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" /> Copy Workflow Data
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

