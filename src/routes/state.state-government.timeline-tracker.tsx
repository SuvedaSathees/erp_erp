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
  Layers,
  Milestone,
  Kanban,
  Flag,
  Activity,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/timeline-tracker")({
  head: () => ({
    meta: [
      { title: "Project Timeline Tracker · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track project timelines across EVSE hardware engineering, prototyping, CEIG safety testing, factory setup, government grants, and highway deployment milestones.",
      },
    ],
  }),
  component: TimelineTrackerPage,
});

const CHECKLIST_ITEMS = [
  "Task and milestone IDs are unique",
  "Task scope and deliverable are defined",
  "Owner and department are assigned",
  "Planned dates and dependencies are recorded",
  "Baseline status is identified",
  "Progress reflects evidence-based completion",
  "Acceptance criteria are documented",
  "Risks, blockers and recovery actions are reviewed",
  "Next review date is scheduled",
];

const WORKSTREAMS = [
  "Engineering & R&D",
  "Industrial Land & Factory Setup",
  "Statutory Approvals & CEIG Licensing",
  "Prototyping & Power Testing",
  "Government Grants & Subsidies",
  "Commercial Highway EVSE Deployment",
  "Quality, HSE & ISO Compliance",
];

const TASK_STATUSES = [
  "Not Started",
  "In Progress",
  "Under Review / Testing",
  "Blocked / On Hold",
  "Completed",
  "Deferred",
];

const BASELINE_STATUSES = [
  "Baseline Not Approved",
  "On Schedule (Within Baseline)",
  "Minor Schedule Variance (< 7 Days)",
  "Critical Schedule Delay (> 14 Days)",
  "Baseline Revised & Approved",
];

export function TimelineTrackerPage() {
  const initialForm = {
    companyEntity: "Magnertia Private Limited",
    projectId: "PRJ-2026-0001",
    milestoneId: "MS-001",
    projectName: "Autonomous Wireless EV Charging Highway Corridor — Namakkal Pilot",
    workstream: "Engineering & R&D",
    milestoneName: "Phase 1: 22 kW Ground Transmitter & Receiver Coil Design Freeze",
    taskActivity: "High-Frequency Resonance Coil Fabrication & Thermal Bench Validation",
    // Section 2
    taskOwner: "P. Vignesh (Lead Electromagnetic Systems Engineer)",
    responsibleDept: "R&D / Engineering",
    priority: "High",
    taskStatus: "In Progress",
    baselineStatus: "On Schedule (Within Baseline)",
    // Section 3
    plannedStartDate: "2026-11-01",
    plannedEndDate: "2026-12-15",
    actualStartDate: "2026-11-03",
    actualCompletionDate: "",
    completionProgress: 50,
    nextReviewDate: "2026-11-25",
    dependencyPredecessor: "MS-000: Power Electronics Inverter Simulation Sign-Off",
    // Section 4
    expectedDeliverable:
      "Fully fabricated 22 kW magnetic transmitter assembly with thermal test report and efficiency measurement data (>93% target).",
    acceptanceCriteria:
      "Continuous 4-hour power transfer test at 22 kW without exceeding 65°C core coil temperature; FOD sensor trigger under 50ms.",
    blockerIssue: "Specialized Litz wire delivery from European supplier delayed by 4 days due to customs clearance.",
    recoveryPlan: "Air-freighted secondary batch; assembly team on split shifts to absorb 4-day variance.",
    riskLevel: "Medium",
    progressNotes:
      "Thermal sensor arrays calibrated. Baseline on schedule for December 15 milestone freeze.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      milestoneId: "MS-001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Timeline task details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.projectId.trim() || !form.milestoneId.trim() || !form.taskActivity.trim()) {
      toast.error("Please enter Project ID, Milestone ID, and Task Activity.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Task ${form.milestoneId} added to project timeline!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active timeline register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Timeline Tracker"
      description="State Project Timelines · Approval milestones, statutory deadlines & critical path"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>ERP</span>
              <span>/</span>
              <span>Project Management</span>
              <span>/</span>
              <span>Timeline Tracker</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 65</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Milestone className="h-6 w-6 text-primary" />
              Timeline Tracker Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Track project timelines across EVSE hardware engineering, prototyping, CEIG testing, factory licensing, government subsidies, and commercial highway rollout milestones.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {form.taskStatus} ({form.completionProgress}%)
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.baselineStatus}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Progress Bar Ribbon */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-foreground flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              Task Completion Progress: {form.completionProgress}%
            </span>
            <span className="text-muted-foreground">
              Planned: {form.plannedStartDate} to {form.plannedEndDate}
            </span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-primary h-full transition-all duration-300 rounded-full"
              style={{ width: `${form.completionProgress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Project & Workstream Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company / Entity</label>
                  <input
                    type="text"
                    value={form.companyEntity}
                    onChange={(e) => setForm({ ...form, companyEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Project ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.projectId}
                    onChange={(e) => setForm({ ...form, projectId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Milestone ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.milestoneId}
                    onChange={(e) => setForm({ ...form, milestoneId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono font-bold text-foreground focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Project Name<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.projectName}
                    onChange={(e) => setForm({ ...form, projectName: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Workstream</label>
                  <select
                    value={form.workstream}
                    onChange={(e) => setForm({ ...form, workstream: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {WORKSTREAMS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Milestone Name</label>
                  <input
                    type="text"
                    value={form.milestoneName}
                    onChange={(e) => setForm({ ...form, milestoneName: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Task / Activity<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.taskActivity}
                    onChange={(e) => setForm({ ...form, taskActivity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Flag className="h-4 w-4 text-primary" />
                2. Task Ownership & Priority
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Task Owner / Responsible</label>
                  <input
                    type="text"
                    value={form.taskOwner}
                    onChange={(e) => setForm({ ...form, taskOwner: e.target.value })}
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
                    <option value="Critical Path">Critical Path</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Task Status</label>
                  <select
                    value={form.taskStatus}
                    onChange={(e) => setForm({ ...form, taskStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {TASK_STATUSES.map((ts) => (
                      <option key={ts} value={ts}>
                        {ts}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Baseline Schedule Status</label>
                  <select
                    value={form.baselineStatus}
                    onChange={(e) => setForm({ ...form, baselineStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {BASELINE_STATUSES.map((bs) => (
                      <option key={bs} value={bs}>
                        {bs}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Calendar className="h-4 w-4 text-primary" />
                3. Timeline & Progress
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Planned Start Date</label>
                  <input
                    type="date"
                    value={form.plannedStartDate}
                    onChange={(e) => setForm({ ...form, plannedStartDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Planned End Date</label>
                  <input
                    type="date"
                    value={form.plannedEndDate}
                    onChange={(e) => setForm({ ...form, plannedEndDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Actual Start Date</label>
                  <input
                    type="date"
                    value={form.actualStartDate}
                    onChange={(e) => setForm({ ...form, actualStartDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Actual Completion Date</label>
                  <input
                    type="date"
                    value={form.actualCompletionDate}
                    onChange={(e) => setForm({ ...form, actualCompletionDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                  Completion Progress ({form.completionProgress}%)
                </label>
                <div className="flex items-center gap-3">
                  {[0, 25, 50, 75, 100].map((val) => (
                    <button
                      type="button"
                      key={val}
                      onClick={() => setForm({ ...form, completionProgress: val })}
                      className={cn(
                        "px-3 py-1 rounded text-xs font-semibold border transition-colors",
                        form.completionProgress === val
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-border hover:bg-secondary text-muted-foreground"
                      )}
                    >
                      {val}%
                    </button>
                  ))}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={form.completionProgress}
                    onChange={(e) => setForm({ ...form, completionProgress: Number(e.target.value) })}
                    className="flex-1 accent-primary cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Next Review Date</label>
                  <input
                    type="date"
                    value={form.nextReviewDate}
                    onChange={(e) => setForm({ ...form, nextReviewDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Dependency / Predecessor Task</label>
                  <input
                    type="text"
                    value={form.dependencyPredecessor}
                    onChange={(e) => setForm({ ...form, dependencyPredecessor: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                4. Deliverables, Acceptance & Risk Monitoring
              </h2>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Expected Deliverable</label>
                <textarea
                  rows={2}
                  value={form.expectedDeliverable}
                  onChange={(e) => setForm({ ...form, expectedDeliverable: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Acceptance Criteria</label>
                <textarea
                  rows={2}
                  value={form.acceptanceCriteria}
                  onChange={(e) => setForm({ ...form, acceptanceCriteria: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Blocker / Issue</label>
                  <textarea
                    rows={2}
                    value={form.blockerIssue}
                    onChange={(e) => setForm({ ...form, blockerIssue: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Next Action / Recovery Plan</label>
                  <textarea
                    rows={2}
                    value={form.recoveryPlan}
                    onChange={(e) => setForm({ ...form, recoveryPlan: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">Risk Level</label>
                  <div className="flex items-center gap-4 mt-2">
                    {["Low", "Medium", "High", "Critical"].map((val) => (
                      <label key={val} className="flex items-center gap-1.5 text-xs cursor-pointer">
                        <input
                          type="radio"
                          name="riskLevel"
                          value={val}
                          checked={form.riskLevel === val}
                          onChange={(e) => setForm({ ...form, riskLevel: val })}
                          className="text-primary focus:ring-primary"
                        />
                        <span className={cn(val === "Critical" && "font-bold text-red-500")}>{val}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Progress Notes / Remarks</label>
                  <input
                    type="text"
                    value={form.progressNotes}
                    onChange={(e) => setForm({ ...form, progressNotes: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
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
                  5. Timeline Governance Checklist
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

            {/* Live Timeline Preview */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                6. Live Timeline Preview & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Project:</span>
                  <span className="text-foreground font-semibold truncate max-w-[180px]">{form.projectName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Milestone ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.milestoneId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Task:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.taskActivity}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Owner / Dept:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.taskOwner}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Planned Period:</span>
                  <span className="text-foreground font-mono">{form.plannedStartDate} → {form.plannedEndDate}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Status / Progress:</span>
                  <span className="text-primary font-bold">{form.taskStatus} ({form.completionProgress}%)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Risk / Baseline:</span>
                  <span className="text-foreground font-medium">{form.riskLevel} · {form.baselineStatus.split("(")[0]}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Next Review:</span>
                  <span className="text-foreground">{form.nextReviewDate || "Not set"}</span>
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
                Timeline Governance Cadence
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">Project:</strong> Prototype freeze, testing, factory setup & site rollout.</li>
                <li><strong className="text-foreground">Milestone:</strong> Gates for CEIG certification, funding & production.</li>
                <li><strong className="text-foreground">Review:</strong> Weekly project standup with blocker escalation.</li>
                <li><strong className="text-foreground">Change Control:</strong> Baseline shift approvals preserved with audit trail.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Project Milestone & Dependency Management Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Timeline Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Milestone className="h-4 w-4 text-primary" />
                Active Project Timeline Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                EVSE hardware milestones, CEIG safety inspection dates, and procurement deliverables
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
                  <th className="py-2.5 px-3">Milestone ID</th>
                  <th className="py-2.5 px-3">Task & Project</th>
                  <th className="py-2.5 px-3">Workstream</th>
                  <th className="py-2.5 px-3">Planned Period</th>
                  <th className="py-2.5 px-3">Progress</th>
                  <th className="py-2.5 px-3">Baseline Status</th>
                  <th className="py-2.5 px-3">Owner</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.milestoneId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.milestoneId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground truncate max-w-[220px]">{item.taskActivity}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[200px]">{item.projectName}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground">{item.workstream}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[150px]">{item.milestoneName}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-mono text-foreground font-medium">{item.plannedStartDate}</div>
                      <div className="text-[10px] text-primary font-bold">to {item.plannedEndDate}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-12 bg-secondary rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-primary h-full rounded-full"
                            style={{ width: `${item.completionProgress}%` }}
                          />
                        </div>
                        <span className="font-bold text-primary">{item.completionProgress}%</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-secondary text-secondary-foreground">
                        {item.baselineStatus.split("(")[0]}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-foreground truncate max-w-[140px]">
                      {item.taskOwner}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.milestoneId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove task"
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
