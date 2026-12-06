import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileText,
  Calendar,
  Clock,
  Building2,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Plus,
  Trash2,
  Tag,
  AlertTriangle,
  ClipboardCheck,
  UserCheck,
  ExternalLink,
  Shield,
  Search,
  Filter,
  HelpCircle,
  CheckCircle,
  IndianRupee,
  Scale,
  Send,
  ArrowRight,
  GitBranch,
  Cpu,
  Workflow,
  Sliders,
  Bell,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/state-government-workflow-automation")({
  head: () => ({
    meta: [
      { title: "State Government Workflow Automation · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage and automate Tamil Nadu state government processes including industrial approvals, EV charging clearances, electricity connections, SLA routing, and audit trails.",
      },
    ],
  }),
  component: StateGovernmentWorkflowAutomationPage,
});

const CHECKLIST_ITEMS = [
  "Workflow trigger and entry conditions defined",
  "Correct government service and authority identified",
  "Application requirements and evidence list prepared",
  "Internal owner and approval roles assigned",
  "Workflow status and routing rules defined",
  "Internal target date and escalation settings configured",
  "Notifications and follow-up responsibilities specified",
  "Rejection and incomplete-document paths defined",
  "Government submission and approval evidence requirements defined",
  "Audit and record-retention requirements reviewed",
];

const SERVICE_CATEGORIES = [
  "Business & Industrial Approvals",
  "EV Charging Infrastructure Permissions",
  "Utility Connections (TANGEDCO / TWAD)",
  "Environmental Clearances (TNPCB)",
  "Capital Subsidies & Incentive Claims",
  "Statutory Registrations & Trade Licenses",
  "Government Procurement & e-Tenders",
];

const GOV_SERVICES = [
  "Factory / Industrial Approval",
  "Single Window Clearance Dossier",
  "11kV Dedicated EV Substation Energisation",
  "Consent to Establish (CTE) / Operate (CTO)",
  "State EV Capital Subsidy Sanction",
  "Fire Safety NOC & Inspection",
  "Local Body Trade License & Property Tax",
];

const ROUTING_MODES = [
  "Sequential — each stage waits for the previous stage",
  "Parallel — assigned reviewers can review concurrently",
  "Conditional — routing depends on configured conditions",
  "Manual routing — workflow owner assigns each stage",
];

export function StateGovernmentWorkflowAutomationPage() {
  const initialForm = {
    companyEntity: "Magnertia Private Limited",
    workflowId: "SGW-2026-0001",
    workflowName: "SIPCOT Namakkal Factory Plan Approval & TANGEDCO 100kW Feeder Sanction",
    stateGovernment: "Tamil Nadu",
    serviceCategory: "Business & Industrial Approvals",
    governmentAuthority: "Directorate of Industrial Safety & Health (DISH) / TANGEDCO",
    governmentService: "Factory / Industrial Approval",
    workflowTrigger: "Manual Initiation",
    processingChannel: "Internal ERP + Single Window Portal",
    // Section 2
    applicantUnit: "Namakkal Manufacturing & Testing Facility (EVSE Plant)",
    govAppReference: "TN-SWP-2026-FACT-89012",
    internalOwner: "Head of Industrial Compliance & Government Relations",
    responsibleDept: "Government Relations",
    priority: "High",
    workflowStatus: "Draft",
    // Section 3
    startDate: "2026-11-01",
    targetDate: "2026-12-15",
    targetSlaDays: "45",
    escalationAfterDays: "10",
    escalationTo: "Managing Director & Chief Operating Officer",
    notificationChannel: "Email + ERP Notification",
    // Section 4
    approvalRoutingMode: "Sequential — each stage waits for the previous stage",
    approvalStages: "Stage 1: Electrical Safety Review → Stage 2: Factory Civil Inspection → Stage 3: Executive Approval",
    routingConditions: "If Connected Load > 50 kW, route to Chief Electrical Inspectorate (CEIG) before DISH filing.",
    requiredDocuments: "Site Plan, Structural Stability Certificate, CEIG Drawings, Pollution NOC, Allotment Letter",
    nextAction: "Upload signed electrical single-line diagram and submit through Tamil Nadu Single Window Portal.",
    expectedOutcome: "Receipt of Form 1 Factory Approval and Sanction Order for 100 kW HT supply.",
    additionalRemarks: "Strict 45-day statutory SLA tracked; automated email notification dispatched at Day 30.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      workflowId: "SGW-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Workflow details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.workflowId.trim() || !form.workflowName.trim() || !form.governmentAuthority.trim()) {
      toast.error("Please enter Workflow ID, Workflow Name, and Authority.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Workflow ${form.workflowId} added to active automation register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active workflow register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="State Workflow Automation"
      description="Workflow Automation · Automated approval routing, SLA alerts & escalation rules"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>ERP</span>
              <span>/</span>
              <span>Government Relations</span>
              <span>/</span>
              <span>State Government Workflow Automation</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 66</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Workflow className="h-6 w-6 text-primary" />
              State Government Workflow Automation Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Configure and automate Tamil Nadu state government processes: industrial clearances, CEIG inspections, power connections, subsidy disbursements, and multi-tier approval escalations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {form.workflowStatus} · SLA: {form.targetSlaDays} Days
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.stateGovernment}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Workflow Automation Banner */}
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 text-xs text-primary-foreground flex items-start gap-3 shadow-sm">
          <GitBranch className="h-4 w-4 shrink-0 text-primary mt-0.5" />
          <div className="text-foreground">
            <span className="font-semibold">Automation Engine & SLA Orchestration:</span> Configure multi-stage routing, automated escalations, document pre-requisite validation, and milestone reminders for Tamil Nadu Single Window Portal and utility filings.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Workflow Configuration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company / Applicant Entity</label>
                  <input
                    type="text"
                    value={form.companyEntity}
                    onChange={(e) => setForm({ ...form, companyEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Workflow ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.workflowId}
                    onChange={(e) => setForm({ ...form, workflowId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Workflow Name<RequiredMark /></label>
                <input
                  type="text"
                  value={form.workflowName}
                  onChange={(e) => setForm({ ...form, workflowName: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">State Government</label>
                  <input
                    type="text"
                    value={form.stateGovernment}
                    onChange={(e) => setForm({ ...form, stateGovernment: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Service Category</label>
                  <select
                    value={form.serviceCategory}
                    onChange={(e) => setForm({ ...form, serviceCategory: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Government Authority / Department<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.governmentAuthority}
                    onChange={(e) => setForm({ ...form, governmentAuthority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Government Service / Approval</label>
                  <select
                    value={form.governmentService}
                    onChange={(e) => setForm({ ...form, governmentService: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {GOV_SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Building2 className="h-4 w-4 text-primary" />
                2. Application & Responsibility Assignment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Applicant / Business Unit</label>
                  <input
                    type="text"
                    value={form.applicantUnit}
                    onChange={(e) => setForm({ ...form, applicantUnit: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Government App / Ack Reference</label>
                  <input
                    type="text"
                    value={form.govAppReference}
                    onChange={(e) => setForm({ ...form, govAppReference: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Workflow Owner</label>
                  <input
                    type="text"
                    value={form.internalOwner}
                    onChange={(e) => setForm({ ...form, internalOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Responsible Department</label>
                  <input
                    type="text"
                    value={form.responsibleDept}
                    onChange={(e) => setForm({ ...form, responsibleDept: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Workflow Status</label>
                  <select
                    value={form.workflowStatus}
                    onChange={(e) => setForm({ ...form, workflowStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Submitted to Authority">Submitted to Authority</option>
                    <option value="Query Pending Response">Query Pending Response</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Clock className="h-4 w-4 text-primary" />
                3. Workflow Timeline & SLA
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Start Date</label>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Target Date</label>
                  <input
                    type="date"
                    value={form.targetDate}
                    onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Target SLA (Days)</label>
                  <input
                    type="number"
                    value={form.targetSlaDays}
                    onChange={(e) => setForm({ ...form, targetSlaDays: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Escalation After (Days)</label>
                  <input
                    type="number"
                    value={form.escalationAfterDays}
                    onChange={(e) => setForm({ ...form, escalationAfterDays: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Escalation To</label>
                  <input
                    type="text"
                    value={form.escalationTo}
                    onChange={(e) => setForm({ ...form, escalationTo: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Notification Channel</label>
                  <input
                    type="text"
                    value={form.notificationChannel}
                    onChange={(e) => setForm({ ...form, notificationChannel: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Sliders className="h-4 w-4 text-primary" />
                4. Approval Routing & Automation Rules
              </h2>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Approval Routing Mode</label>
                <select
                  value={form.approvalRoutingMode}
                  onChange={(e) => setForm({ ...form, approvalRoutingMode: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  {ROUTING_MODES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Approval Stages / Roles</label>
                <input
                  type="text"
                  value={form.approvalStages}
                  onChange={(e) => setForm({ ...form, approvalStages: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Routing Conditions / Business Rules</label>
                <textarea
                  rows={2}
                  value={form.routingConditions}
                  onChange={(e) => setForm({ ...form, routingConditions: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Required Documents / Supporting Evidence</label>
                <input
                  type="text"
                  value={form.requiredDocuments}
                  onChange={(e) => setForm({ ...form, requiredDocuments: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Next Action</label>
                  <input
                    type="text"
                    value={form.nextAction}
                    onChange={(e) => setForm({ ...form, nextAction: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Expected Workflow Outcome</label>
                  <input
                    type="text"
                    value={form.expectedOutcome}
                    onChange={(e) => setForm({ ...form, expectedOutcome: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Additional Remarks</label>
                <textarea
                  rows={2}
                  value={form.additionalRemarks}
                  onChange={(e) => setForm({ ...form, additionalRemarks: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Checklist */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4 text-primary" />
                  5. Automation Readiness Checklist
                </h3>
                <span className="text-xs font-bold font-mono text-primary">{progressPercent}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-secondary/40 text-xs text-foreground cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[idx])}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded border-border text-primary focus:ring-primary shrink-0"
                    />
                    <span className={cn(checklist[idx] && "line-through text-muted-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Live Workflow Preview */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                6. Live Workflow Preview & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Workflow ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.workflowId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Workflow:</span>
                  <span className="text-foreground font-semibold truncate max-w-[180px]">{form.workflowName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">State / Service:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.stateGovernment} · {form.governmentService}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Authority:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.governmentAuthority}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Owner / Dept:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.internalOwner}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Target Date:</span>
                  <span className="text-primary font-bold">{form.targetDate || "Not set"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Routing Mode:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.approvalRoutingMode.split("—")[0]}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Status / Priority:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{form.workflowStatus} / {form.priority}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleAddToRegister}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Register
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyRegister}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Register
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:bg-destructive/10 hover:text-destructive text-xs font-medium transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Form & Register
                </button>
              </div>
            </div>

            {/* Recommended Workflow */}
            <div className="bg-card rounded-xl border border-border p-4 space-y-3 text-xs shadow-sm">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
                State Workflow Lifecycle
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">01. Initiate:</strong> Create workflow, identify service & official authority.</li>
                <li><strong className="text-foreground">02. Validate:</strong> Check prerequisites, drawings & fee payment.</li>
                <li><strong className="text-foreground">03. Route:</strong> Internal peer review and MD sign-off.</li>
                <li><strong className="text-foreground">04. Submit:</strong> Lodge application via Single Window Portal.</li>
                <li><strong className="text-foreground">05. Monitor:</strong> Track 45-day statutory SLA & queries.</li>
                <li><strong className="text-foreground">06. Archive:</strong> Preserve final sanction order in central DMS.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> State Government Service Catalogue Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Workflow Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Workflow className="h-4 w-4 text-primary" />
                Active State Government Workflow Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Multi-tier approval workflows, single-window filings, and statutory SLA escalations
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyRegister}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary text-xs font-medium transition-colors"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy Register Data
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-secondary/40 text-muted-foreground uppercase font-semibold border-b border-border">
                <tr>
                  <th className="py-2.5 px-3">Workflow ID</th>
                  <th className="py-2.5 px-3">Workflow Name & Service</th>
                  <th className="py-2.5 px-3">Authority & Ref</th>
                  <th className="py-2.5 px-3">Target Date</th>
                  <th className="py-2.5 px-3">SLA (Days)</th>
                  <th className="py-2.5 px-3">Owner</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.workflowId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.workflowId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground truncate max-w-[220px]">{item.workflowName}</div>
                      <div className="text-[10px] text-muted-foreground">{item.governmentService}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium truncate max-w-[180px]">{item.governmentAuthority}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{item.govAppReference}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">{item.targetDate}</div>
                      <div className="text-[10px] text-muted-foreground">Start: {item.startDate}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground">{item.targetSlaDays} days</div>
                      <div className="text-[10px] text-amber-500">Escalate: {item.escalationAfterDays}d</div>
                    </td>
                    <td className="py-2.5 px-3 text-foreground truncate max-w-[140px]">
                      {item.internalOwner}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-secondary text-secondary-foreground">
                        {item.workflowStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.workflowId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove workflow"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
