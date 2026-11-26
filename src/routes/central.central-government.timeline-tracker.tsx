import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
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

export const Route = createFileRoute("/central/central-government/timeline-tracker")({
  head: () => ({
    meta: [
      { title: "Timeline Tracker · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track regulatory deadlines, milestones, owners, dependencies, and completion evidence for Magnertia Private Limited.",
      },
    ],
  }),
  component: TimelineTrackerPage,
});

const CHECKLIST_ITEMS = [
  "Timeline objective and scope defined",
  "Applicable authority and jurisdiction identified",
  "Official deadline source recorded where applicable",
  "Planned start and target dates entered",
  "Milestones and dependencies identified",
  "Responsible owner assigned",
  "Responsible department assigned",
  "Priority and stage selected",
  "Linked application / permit / approval record added",
  "Required documents identified",
  "Internal review dates established",
  "Reminder plan reviewed",
  "Actual completion dates recorded when available",
  "Delays and reasons documented where applicable",
  "Revised dates approved and history maintained",
  "Evidence of submission or completion referenced",
  "Follow-up actions assigned",
  "Escalation path identified for critical delays",
  "Timeline reviewed by responsible person",
  "Closure outcome documented",
];

const EVIDENCE_ITEMS = [
  "Official notification / circular",
  "Official portal deadline reference",
  "Application acknowledgement",
  "Submission receipt",
  "Government correspondence",
  "Approval / order document",
  "Inspection notice / report",
  "Renewal / expiry reference",
  "Meeting minutes / action tracker",
  "Internal project plan",
  "Milestone evidence",
  "Follow-up communication",
  "Extension / revised deadline approval",
  "Completion certificate / closure record",
  "Funding / scheme milestone evidence",
  "Other supporting reference",
];

export function TimelineTrackerPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "TIME-CG-2026-0001",
    activityTitle: "",
    timelineType: "Regulatory Compliance",
    jurisdiction: "Central Government",
    authority: "Central Electricity Authority / Ministry of Heavy Industries",
    officialRef: "CEA-REG-2026/881",
    description: "End-to-end statutory clearance and compliance timeline for 100kW wireless EVSE commercial rollout.",
    linkedRecord: "APP-CG-2026-0001",
    // Section 2
    plannedStartDate: "",
    targetDeadline: "",
    actualCompletionDate: "",
    nextReminderDate: "",
    nextReviewDate: "",
    priority: "High",
    // Section 3
    owner: "Vignesh Rajan (Compliance Lead)",
    department: "Government Affairs",
    stage: "Not Started",
    progress: 0,
    dependencies: "Requires BIS test lab clearance before submitting final CEA grid safety dossier.",
    delayReason: "",
    escalationNote: "Notify Chief Technology Officer if lab test report is delayed beyond 14 days.",
    notes: "Official deadline governed by Central Electricity Authority Safety Regulation 2026.",
  };

  const [form, setForm] = useState(initialForm);
  const [milestones, setMilestones] = useState([
    { id: 1, name: "Technical dossier and circuit layout compilation", date: "", status: "In Progress", owner: "Hardware Team" },
    { id: 2, name: "Third-party lab EMC and safety testing submission", date: "", status: "Not Started", owner: "Testing Lead" },
    { id: 3, name: "CEA single window application lodgement", date: "", status: "Not Started", owner: "Regulatory Head" },
    { id: 4, name: "Site inspection and grid interlock demonstration", date: "", status: "Not Started", owner: "Site Operations" },
    { id: 5, name: "Final operating consent grant & closure", date: "", status: "Not Started", owner: "Government Affairs" },
  ]);

  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "milestones" | "checklist">("register");

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const completedEvidenceCount = Object.values(checkedEvidence).filter(Boolean).length;

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleEvidence = (idx: number) => {
    setCheckedEvidence((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, milestones, checklist: checkedItems, evidence: checkedEvidence }, null, 2));
    toast.success("Timeline record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Timeline Tracker"
      breadcrumb="Central Government › Timeline Tracker"
      description="Track regulatory deadlines, milestones, owners, dependencies, and completion evidence."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Timeline ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Stage: {form.stage}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Milestones</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Controls satisfied</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Milestone receipts</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Progress</span>
            <div className="text-lg font-bold text-emerald-600 mt-1">{form.progress}%</div>
            <div className="text-xs text-muted-foreground mt-1">{form.priority} Priority</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Timeline Identification & Dates
          </button>
          <button
            onClick={() => setActiveTab("milestones")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "milestones" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Milestone Schedule (5 Steps)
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
            <h3 className="text-base font-bold text-foreground">1. Timeline Identification & Dates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Company / Legal Entity *</label>
                <input
                  type="text"
                  value={form.legalEntity}
                  onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Internal Timeline Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Timeline / Activity Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Commercial Wireless EVSE Grid Interconnection & Type Approval Tracker"
                  value={form.activityTitle}
                  onChange={(e) => setForm({ ...form, activityTitle: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Authority / Department</label>
                <input
                  type="text"
                  value={form.authority}
                  onChange={(e) => setForm({ ...form, authority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Reference / Order No.</label>
                <input
                  type="text"
                  value={form.officialRef}
                  onChange={(e) => setForm({ ...form, officialRef: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Planned Start Date</label>
                <input
                  type="date"
                  value={form.plannedStartDate}
                  onChange={(e) => setForm({ ...form, plannedStartDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Target Completion / Deadline *</label>
                <input
                  type="date"
                  value={form.targetDeadline}
                  onChange={(e) => setForm({ ...form, targetDeadline: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Responsible Owner</label>
                <input
                  type="text"
                  value={form.owner}
                  onChange={(e) => setForm({ ...form, owner: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Priority *</label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Critical</option>
                  <option>Normal</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Dependencies / Prerequisite Activities</label>
                <textarea
                  rows={2}
                  value={form.dependencies}
                  onChange={(e) => setForm({ ...form, dependencies: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Milestones */}
        {activeTab === "milestones" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Milestone Schedule</h3>
            <p className="text-xs text-muted-foreground">Track 5 progressive milestones from preparation to formal closure.</p>
            <div className="space-y-3">
              {milestones.map((m, idx) => (
                <div key={m.id} className="p-3 bg-muted/30 border border-border/70 rounded-lg grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
                  <div className="md:col-span-2">
                    <span className="text-[11px] font-bold text-primary">Milestone {idx + 1}</span>
                    <input
                      type="text"
                      value={m.name}
                      onChange={(e) => {
                        const updated = [...milestones];
                        updated[idx].name = e.target.value;
                        setMilestones(updated);
                      }}
                      className="w-full mt-0.5 px-2 py-1 text-xs bg-background border border-border rounded"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium text-muted-foreground">Target Date</span>
                    <input
                      type="date"
                      value={m.date}
                      onChange={(e) => {
                        const updated = [...milestones];
                        updated[idx].date = e.target.value;
                        setMilestones(updated);
                      }}
                      className="w-full mt-0.5 px-2 py-1 text-xs bg-background border border-border rounded"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium text-muted-foreground">Status / Owner</span>
                    <div className="flex gap-2 mt-0.5">
                      <select
                        value={m.status}
                        onChange={(e) => {
                          const updated = [...milestones];
                          updated[idx].status = e.target.value;
                          setMilestones(updated);
                        }}
                        className="w-1/2 px-1 py-1 text-xs bg-background border border-border rounded"
                      >
                        <option>Not Started</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                      <input
                        type="text"
                        value={m.owner}
                        onChange={(e) => {
                          const updated = [...milestones];
                          updated[idx].owner = e.target.value;
                          setMilestones(updated);
                        }}
                        className="w-1/2 px-1 py-1 text-xs bg-background border border-border rounded"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Checklist */}
        {activeTab === "checklist" && (
          <div className="space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">3. Timeline Control Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Select completed items supported by official records.</p>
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
              <h3 className="text-base font-bold text-foreground mb-4">4. Supporting Evidence</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark evidence items available in repository.</p>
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
            Prototype only: dates and milestones entered here do not update external portals.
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
              <Copy className="h-3.5 w-3.5" /> Copy Timeline Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

