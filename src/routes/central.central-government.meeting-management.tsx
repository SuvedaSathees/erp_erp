import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Users,
  Video,
  MapPin,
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

export const Route = createFileRoute("/central/central-government/meeting-management")({
  head: () => ({
    meta: [
      { title: "Meeting Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Schedule government meetings, document decisions, and track commitments through closure for Magnertia Private Limited.",
      },
    ],
  }),
  component: MeetingManagementPage,
});

const CHECKLIST_ITEMS = [
  "Meeting purpose and expected outcome defined",
  "Authority / department identified",
  "Official invitation or request recorded",
  "Date, time and time zone confirmed",
  "Venue or online meeting link verified",
  "Agenda prepared and circulated",
  "Internal participants assigned",
  "External attendees confirmed where applicable",
  "Required documents and presentations prepared",
  "Technical / financial data validated",
  "Internal review completed",
  "Authorized representative confirmed",
  "Meeting conducted or formally cancelled",
  "Attendance recorded",
  "Minutes / discussion notes prepared",
  "Decisions and commitments documented",
  "Action owners assigned",
  "Action deadlines agreed or verified",
  "Follow-up communication sent if required",
  "Minutes and supporting evidence archived",
  "Open actions updated in ERP",
  "Meeting closure reviewed",
];

const EVIDENCE_ITEMS = [
  "Official invitation / meeting request",
  "Agenda and meeting brief",
  "Attendee list / attendance proof",
  "Presentation / technical documents",
  "Financial / scheme documents",
  "Product specifications / test reports",
  "Discussion notes",
  "Formal meeting minutes",
  "Decisions / action log",
  "Authority letter / email",
  "Approval or direction, if issued",
  "Follow-up letter / email",
  "Action completion evidence",
  "Next meeting invitation",
  "Travel / meeting expense records, if applicable",
  "Other supporting attachments",
];

const MEETING_TYPES = [
  "Government Consultation",
  "Policy Round Table / Pre-Legislative",
  "Scheme / Grant Review Committee",
  "Technical Working Group / Standards",
  "Hearing / Regulatory Representation",
  "Delegation & Factory Visit Coordination",
];

export function MeetingManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "MTG-CG-2026-0001",
    meetingType: "Government Consultation",
    meetingTitle: "",
    authority: "Ministry of Heavy Industries / NITI Aayog EV Mission",
    division: "Electric Mobility & Charging Infrastructure Division",
    meetingMode: "Online",
    officialRef: "INV-MHI-2026/3091",
    linkedRecord: "SCH-CG-2026-0001",
    // Section 2
    meetingDate: "",
    priority: "Medium",
    startTime: "11:00 AM",
    endTime: "12:30 PM",
    venueOrLink: "NIC Video Conference Portal / New Delhi Udyog Bhawan Room 14",
    organizer: "Joint Secretary (Auto & Heavy Industries)",
    internalOwner: "Dr. Arvind Ramesh (Chief Technology Officer)",
    // Section 3
    agenda: "Presentation of Magnertia autonomous robotic wireless EV charging prototype and standardization inputs.",
    attendees: "Magnertia: CTO, Head of Regulatory, Lead Hardware Architect; Govt: Joint Secretary, Senior Technical Directors.",
    preMeetingDocs: "10-slide technical briefing deck, safety test overview, ARAI certification roadmap.",
    // Section 4
    minutes: "Discussion on robotic alignment tolerances and magnetic field containment standards.",
    decisions: "Invited to submit formal written inputs to the BIS committee on inductive wireless power transfer.",
    actionItems: "Submit technical annexure on alignment safety interlocks by next Friday.",
    nextMeetingDate: "",
    minutesStatus: "Approved by Internal Attendees",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "schedule" | "minutes" | "checklist">("register");

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const completedEvidenceCount = Object.values(checkedEvidence).filter(Boolean).length;

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleEvidence = (idx: number) => {
    setCheckedEvidence((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, checklist: checkedItems, evidence: checkedEvidence }, null, 2));
    toast.success("Meeting record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Meeting Management"
      breadcrumb="Central Government › Meeting Management"
      description="Schedule government meetings, document decisions, and track commitments through closure."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Meeting ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Mode: {form.meetingMode}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Milestones</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Preparation & follow-up</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Minutes & materials</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Priority</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.priority}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.meetingType}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Meeting Identification
          </button>
          <button
            onClick={() => setActiveTab("schedule")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "schedule" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Schedule & Venue
          </button>
          <button
            onClick={() => setActiveTab("minutes")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "minutes" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Minutes & Commitments
          </button>
          <button
            onClick={() => setActiveTab("checklist")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "checklist" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            4. Checklist & Evidence
          </button>
        </div>

        {/* Tab 1 */}
        {activeTab === "register" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">1. Meeting Identification</h3>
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
                <label className="text-xs font-medium text-muted-foreground">Internal Meeting Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Meeting Title / Subject<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Stakeholder Consultation on EV Inductive Wireless Charging Subsidies"
                  value={form.meetingTitle}
                  onChange={(e) => setForm({ ...form, meetingTitle: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Meeting Type<RequiredMark /></label>
                <select
                  value={form.meetingType}
                  onChange={(e) => setForm({ ...form, meetingType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {MEETING_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Government Authority / Organization<RequiredMark /></label>
                <input
                  type="text"
                  value={form.authority}
                  onChange={(e) => setForm({ ...form, authority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Department / Division</label>
                <input
                  type="text"
                  value={form.division}
                  onChange={(e) => setForm({ ...form, division: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Meeting Mode<RequiredMark /></label>
                <select
                  value={form.meetingMode}
                  onChange={(e) => setForm({ ...form, meetingMode: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Online</option>
                  <option>In-Person (Ministry Office)</option>
                  <option>Hybrid</option>
                  <option>Site / Factory Delegation</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Reference / Invitation ID</label>
                <input
                  type="text"
                  value={form.officialRef}
                  onChange={(e) => setForm({ ...form, officialRef: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "schedule" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Schedule & Venue</h3>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-700 dark:text-blue-300">
              <strong>Scheduling control:</strong> Confirm date, time zone, venue or official meeting link, attendee access, and requested presentations.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Meeting Date<RequiredMark /></label>
                <input
                  type="date"
                  value={form.meetingDate}
                  onChange={(e) => setForm({ ...form, meetingDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Business Priority<RequiredMark /></label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Medium</option>
                  <option>High</option>
                  <option>Urgent</option>
                  <option>Routine</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Start Time</label>
                <input
                  type="text"
                  value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">End Time</label>
                <input
                  type="text"
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Venue / Meeting Link / Address</label>
                <input
                  type="text"
                  value={form.venueOrLink}
                  onChange={(e) => setForm({ ...form, venueOrLink: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Meeting Organizer</label>
                <input
                  type="text"
                  value={form.organizer}
                  onChange={(e) => setForm({ ...form, organizer: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Internal Meeting Owner</label>
                <input
                  type="text"
                  value={form.internalOwner}
                  onChange={(e) => setForm({ ...form, internalOwner: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "minutes" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Minutes, Decisions & Commitments</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Meeting Agenda / Objectives</label>
                <textarea
                  rows={2}
                  value={form.agenda}
                  onChange={(e) => setForm({ ...form, agenda: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Meeting Minutes / Discussion Summary</label>
                <textarea
                  rows={3}
                  value={form.minutes}
                  onChange={(e) => setForm({ ...form, minutes: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Decisions / Outcomes</label>
                <textarea
                  rows={2}
                  value={form.decisions}
                  onChange={(e) => setForm({ ...form, decisions: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Action Items / Follow-up</label>
                <textarea
                  rows={2}
                  value={form.actionItems}
                  onChange={(e) => setForm({ ...form, actionItems: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4 */}
        {activeTab === "checklist" && (
          <div className="space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">5. Meeting Execution Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark items complete only when supported by the meeting record.</p>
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
              <h3 className="text-base font-bold text-foreground mb-4">6. Supporting Documents & Evidence</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark evidence categories verified and archived.</p>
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
            Prototype only: values and checklist selections are local to this conversation view.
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
              <Copy className="h-3.5 w-3.5" /> Copy Meeting Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

