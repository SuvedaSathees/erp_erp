import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Users,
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
  Video,
  FileCheck2,
  FileText,
  Briefcase,
  Compass,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/meetings-visits")({
  head: () => ({
    meta: [
      { title: "Meetings & Visits Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage government meetings, stakeholder consultations, visitor registrations, site inspections, and minutes of meeting (MoM) for Magnertia Private Limited.",
      },
    ],
  }),
  component: MeetingsVisitsPage,
});

const CHECKLIST_ITEMS = [
  "Meeting invitation / visit schedule recorded",
  "Agenda and required documents prepared",
  "Attendee list and organisations recorded",
  "Meeting / visit actually conducted confirmed",
  "Minutes or visit report prepared",
  "Decisions and commitments documented",
  "Action owners and due dates assigned",
  "Supporting evidence stored in controlled location",
  "Follow-up communication completed where required",
  "Open issues escalated to the appropriate owner",
  "Minutes / visit report reviewed where required",
  "Closure approval and record status updated",
];

const MEETING_TYPES = [
  "Government Meeting",
  "Regulatory Inspection",
  "Delegated Site Visit",
  "Stakeholder Consultation",
  "Single Window Clearance Hearing",
  "Investor / Agency Presentation",
];

const VISIT_TYPES = [
  "Official / Regulatory Visit",
  "Technical Audit",
  "Site Assessment",
  "Delegation & Courtesy Visit",
  "Safety & Environmental Inspection",
];

export function MeetingsVisitsPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    meetingVisitId: "MVM-2026-0001",
    meetingType: "Government Meeting",
    meetingTitle: "",
    meetingDate: "",
    priority: "Normal",
    startTime: "10:00",
    endTime: "11:00",
    meetingMode: "In-person",
    venueAddress: "Namakkal Headquarters / Secretariat, Chennai",
    meetingOrganizer: "",
    internalHost: "",
    externalOrganisation: "",
    meetingPurpose: "",
    // Section 2
    attendeesContact: "",
    meetingAgenda: "",
    preMeetingPreparation: "",
    meetingStatus: "Planned",
    // Section 3: MoM
    discussionSummary: "",
    decisionsCommitments: "",
    formalMoMReference: "",
    attachmentsEvidence: "",
    // Section 4: Site Visit
    visitType: "Official / Regulatory Visit",
    visitSite: "Namakkal Headquarters",
    visitDate: "",
    visitorNames: "",
    visitPurposeScope: "",
    observationsFindings: "",
    visitFollowUpActions: "",
    visitActionOwner: "",
    visitActionDueDate: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  const [register, setRegister] = useState<Array<typeof initialForm & { id: string; completedChecklist: number }>>([
    {
      ...initialForm,
      meetingVisitId: "MVM-2026-0001",
      meetingType: "Government Meeting",
      meetingTitle: "State High-Power Committee Review on EV Manufacturing Subsidies",
      meetingDate: "2026-01-28",
      priority: "High",
      startTime: "11:00",
      endTime: "12:30",
      meetingMode: "In-person",
      venueAddress: "Guidance Tamil Nadu Conference Hall, Chennai",
      meetingOrganizer: "Guidance Tamil Nadu",
      internalHost: "S. Natesan (Director) & P. R. Krishnan (CTO)",
      externalOrganisation: "Industries Department, Govt. of Tamil Nadu",
      meetingPurpose: "Review capital subsidy sanction & green power wheeling tariff concessions",
      meetingStatus: "Completed",
      discussionSummary: "Presented Namakkal 100kW high-speed charger production roadmap and R&D lab investment.",
      decisionsCommitments: "Guidance TN agreed to process 25% capital subsidy recommendation to Finance Department.",
      formalMoMReference: "MOM-IND-TN-2026-019",
      id: "MVM-2026-0001",
      completedChecklist: 12,
    },
    {
      ...initialForm,
      meetingVisitId: "MVM-2026-0002",
      meetingType: "Regulatory Inspection",
      meetingTitle: "Statutory Factory Safety & Electrical Test Bay Joint Inspection",
      meetingDate: "2026-02-14",
      priority: "Critical",
      startTime: "09:30",
      endTime: "14:00",
      meetingMode: "In-person",
      venueAddress: "Survey No. 128/2, Industrial Corridor, Namakkal",
      meetingOrganizer: "Directorate of Industrial Safety & Health (DISH)",
      internalHost: "V. R. Balaji (Plant Head) & K. Mohan (Chief Electrical Engineer)",
      externalOrganisation: "DISH Joint Directorate & CEIG Inspectorate",
      meetingPurpose: "Verify factory machinery layout, test bay interlocks, and earthing pit resistance.",
      meetingStatus: "Completed",
      visitType: "Official / Regulatory Visit",
      visitSite: "Namakkal Headquarters",
      visitDate: "2026-02-14",
      visitorNames: "Er. M. Senthil Kumar (Joint Director, DISH) + 2 Deputy Inspectors",
      observationsFindings: "All safety interlocks compliant; requested calibration certificates for 3 digital multimeters.",
      visitFollowUpActions: "Submitted calibration certificates within 48 hours; final compliance cleared.",
      id: "MVM-2026-0002",
      completedChecklist: 12,
    },
    {
      ...initialForm,
      meetingVisitId: "MVM-2026-0003",
      meetingType: "Delegated Site Visit",
      meetingTitle: "StartupTN Technical Evaluation Delegation Facility Tour",
      meetingDate: "2026-02-25",
      priority: "High",
      startTime: "14:00",
      endTime: "16:30",
      meetingMode: "In-person",
      venueAddress: "Namakkal EVSE R&D Testing Center",
      meetingOrganizer: "StartupTN Regional Hub",
      internalHost: "P. R. Krishnan (CTO)",
      externalOrganisation: "Tamil Nadu Startup and Innovation Mission (TANSIM)",
      meetingPurpose: "Verify TANSEED Milestone 2 deliverables and live wireless EV charging demonstration.",
      meetingStatus: "Completed",
      id: "MVM-2026-0003",
      completedChecklist: 12,
    },
  ]);

  const toggleCheck = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(checklist).filter(Boolean).length;
  const readinessScore = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJSON = () => {
    const payload = {
      ...form,
      completedChecklistItems: completedCount,
      readinessScore: `${readinessScore}%`,
      checklist: CHECKLIST_ITEMS.map((item, idx) => ({ item, verified: !!checklist[idx] })),
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Meeting & visit record copied to clipboard as JSON!");
  };

  const handleAddToRegister = () => {
    if (!form.meetingTitle.trim()) {
      toast.error("Please enter the Meeting Title");
      return;
    }
    const newEntry = {
      ...form,
      id: form.meetingVisitId || `MVM-2026-${String(register.length + 1).padStart(4, "0")}`,
      completedChecklist: completedCount,
    };
    setRegister([newEntry, ...register]);
    toast.success(`Meeting record ${newEntry.id} added to the register!`);
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default values.");
  };

  const filteredRegister = register.filter((item) => {
    const matchSearch =
      item.meetingTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.meetingVisitId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.externalOrganisation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = filterType === "All" || item.meetingType === filterType;
    return matchSearch && matchType;
  });

  return (
    <AppShell
      breadcrumb="State Government"
      title="Meetings & Visits"
      description="Official Meetings & Delegations · Department meetings, minister appointments & site visits"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex-1 bg-background min-h-screen">
        {/* Module Header */}
        <div className="border-b border-border/70 bg-card px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Government Relations</span>
                <span>/</span>
                <span>Meetings & Visits Management</span>
                <span>/</span>
                <span className="text-primary">State Government</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground mt-1 flex items-center gap-2.5">
                <Users className="h-6 w-6 text-primary" />
                Meetings & Visits Register
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Scheduling · Agenda · Attendance · Minutes of Meeting (MoM) · Inspection Follow-ups & Closure
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Stakeholder Engagement
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Official Engagements
              </span>
            </div>
          </div>
        </div>

        {/* Global Tab Bar for State Government */}
<div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Top Live Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Record ID</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.meetingVisitId}</p>
              <span className="text-[10px] text-muted-foreground">Serial reference</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Closure Readiness</span>
              <p className="text-base font-bold text-primary mt-1">
                {completedCount}/12 <span className="text-xs font-normal text-muted-foreground">({readinessScore}%)</span>
              </p>
              <div className="w-full bg-muted rounded-full h-1.5 mt-1.5">
                <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${readinessScore}%` }} />
              </div>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Meeting Mode</span>
              <p className="text-base font-bold text-foreground mt-1 truncate flex items-center gap-1">
                {form.meetingMode === "Online" ? (
                  <Video className="h-4 w-4 text-primary" />
                ) : (
                  <MapPin className="h-4 w-4 text-primary" />
                )}
                {form.meetingMode}
              </p>
              <span className="text-[10px] text-muted-foreground">{form.startTime} - {form.endTime}</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Priority</span>
              <p className="text-base font-bold text-foreground mt-1">
                <span
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-bold",
                    form.priority === "Urgent" && "bg-destructive/15 text-destructive",
                    form.priority === "High" && "bg-amber-500/15 text-amber-500",
                    form.priority === "Normal" && "bg-blue-500/15 text-blue-500",
                    form.priority === "Low" && "bg-muted text-muted-foreground"
                  )}
                >
                  {form.priority}
                </span>
              </p>
              <span className="text-[10px] text-muted-foreground">{form.meetingType}</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Status</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.meetingStatus}</p>
              <span className="text-[10px] text-muted-foreground">{form.meetingDate || "Date not set"}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: Form Fields */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Meeting Identification & Scheduling */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Building2 className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    1. Meeting Identification & Scheduling
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Legal Entity *</label>
                    <input
                      type="text"
                      value={form.legalEntity}
                      onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Meeting / Visit ID *</label>
                    <input
                      type="text"
                      value={form.meetingVisitId}
                      onChange={(e) => setForm({ ...form, meetingVisitId: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Meeting Type *</label>
                    <select
                      value={form.meetingType}
                      onChange={(e) => setForm({ ...form, meetingType: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {MEETING_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Priority</label>
                    <select
                      value={form.priority}
                      onChange={(e) => setForm({ ...form, priority: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["Urgent", "High", "Normal", "Low"].map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Meeting Title *</label>
                    <input
                      type="text"
                      placeholder="e.g. State High-Power Committee Review on EV Subsidies"
                      value={form.meetingTitle}
                      onChange={(e) => setForm({ ...form, meetingTitle: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Meeting Date</label>
                    <input
                      type="date"
                      value={form.meetingDate}
                      onChange={(e) => setForm({ ...form, meetingDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Meeting Mode</label>
                    <select
                      value={form.meetingMode}
                      onChange={(e) => setForm({ ...form, meetingMode: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["In-person", "Online", "Hybrid"].map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Start Time</label>
                    <input
                      type="time"
                      value={form.startTime}
                      onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">End Time</label>
                    <input
                      type="time"
                      value={form.endTime}
                      onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Venue / Site Address</label>
                    <input
                      type="text"
                      value={form.venueAddress}
                      onChange={(e) => setForm({ ...form, venueAddress: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Meeting Organizer</label>
                    <input
                      type="text"
                      placeholder="e.g. Guidance Tamil Nadu"
                      value={form.meetingOrganizer}
                      onChange={(e) => setForm({ ...form, meetingOrganizer: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Internal Host</label>
                    <input
                      type="text"
                      placeholder="e.g. S. Natesan (Director)"
                      value={form.internalHost}
                      onChange={(e) => setForm({ ...form, internalHost: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">External Organisation / Department</label>
                    <input
                      type="text"
                      placeholder="e.g. Industries Department / DISH / StartupTN"
                      value={form.externalOrganisation}
                      onChange={(e) => setForm({ ...form, externalOrganisation: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Meeting Purpose</label>
                  <textarea
                    rows={2}
                    placeholder="State primary objective, desired outcome, statutory or policy interface..."
                    value={form.meetingPurpose}
                    onChange={(e) => setForm({ ...form, meetingPurpose: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 2: Attendees & Agenda */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Users className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    2. Attendees & Agenda
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Attendees & Contact Details</label>
                    <textarea
                      rows={2}
                      placeholder="List participants (Name, Designation, Email, Mobile)..."
                      value={form.attendeesContact}
                      onChange={(e) => setForm({ ...form, attendeesContact: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-foreground">Meeting Agenda</label>
                    <textarea
                      rows={2}
                      placeholder="1. Presentation of technical parameters\n2. Power evacuation approval\n3. Single-window fast-track clearance"
                      value={form.meetingAgenda}
                      onChange={(e) => setForm({ ...form, meetingAgenda: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-foreground">Pre-meeting Preparation / Documents</label>
                      <input
                        type="text"
                        placeholder="DPR, Presentation slide deck, Single Window file"
                        value={form.preMeetingPreparation}
                        onChange={(e) => setForm({ ...form, preMeetingPreparation: e.target.value })}
                        className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground">Meeting Status</label>
                      <select
                        value={form.meetingStatus}
                        onChange={(e) => setForm({ ...form, meetingStatus: e.target.value })}
                        className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        {["Planned", "Confirmed", "In Progress", "Completed", "Rescheduled", "Cancelled"].map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Minutes of Meeting (MoM) */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <FileText className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    3. Minutes of Meeting (MoM)
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Discussion Summary</label>
                    <textarea
                      rows={2}
                      placeholder="Record key discussion points, official questions raised, and company clarifications provided..."
                      value={form.discussionSummary}
                      onChange={(e) => setForm({ ...form, discussionSummary: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-foreground">Decisions / Commitments</label>
                    <textarea
                      rows={2}
                      placeholder="Commitments made by company or government (e.g. subsidy sanction timeline, submission of revised drawings)..."
                      value={form.decisionsCommitments}
                      onChange={(e) => setForm({ ...form, decisionsCommitments: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-foreground">Formal Minutes / MoM Reference</label>
                      <input
                        type="text"
                        placeholder="e.g. MOM-IND-TN-2026-019"
                        value={form.formalMoMReference}
                        onChange={(e) => setForm({ ...form, formalMoMReference: e.target.value })}
                        className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground">Attachments / Evidence</label>
                      <input
                        type="text"
                        placeholder="Signed attendance sheet, photo evidence, audio memo"
                        value={form.attachmentsEvidence}
                        onChange={(e) => setForm({ ...form, attachmentsEvidence: e.target.value })}
                        className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Visit & Site Inspection Record */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Compass className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    4. Visit & Site Inspection Record
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Visit Type</label>
                    <select
                      value={form.visitType}
                      onChange={(e) => setForm({ ...form, visitType: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {VISIT_TYPES.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Visit Site</label>
                    <select
                      value={form.visitSite}
                      onChange={(e) => setForm({ ...form, visitSite: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Namakkal Headquarters",
                        "Chennai R&D Facility",
                        "Hosur Testing Facility",
                        "Deployable Field Site",
                      ].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Visit Date</label>
                    <input
                      type="date"
                      value={form.visitDate}
                      onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Visitor Names / Organisations</label>
                    <input
                      type="text"
                      placeholder="e.g. Joint Director DISH, Electrical Inspectors"
                      value={form.visitorNames}
                      onChange={(e) => setForm({ ...form, visitorNames: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Visit Purpose & Scope</label>
                    <textarea
                      rows={2}
                      placeholder="Physical inspection of power transformers, fire suppression systems, worker safety protocols..."
                      value={form.visitPurposeScope}
                      onChange={(e) => setForm({ ...form, visitPurposeScope: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Observations / Findings</label>
                    <textarea
                      rows={2}
                      placeholder="Inspector remarks, compliance verification, or observations..."
                      value={form.observationsFindings}
                      onChange={(e) => setForm({ ...form, observationsFindings: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Visit Follow-up Actions</label>
                    <textarea
                      rows={2}
                      placeholder="Actions required to address inspector findings or submit compliance certificate..."
                      value={form.visitFollowUpActions}
                      onChange={(e) => setForm({ ...form, visitFollowUpActions: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Visit Action Owner</label>
                    <input
                      type="text"
                      placeholder="Person accountable"
                      value={form.visitActionOwner}
                      onChange={(e) => setForm({ ...form, visitActionOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Visit Action Due Date</label>
                    <input
                      type="date"
                      value={form.visitActionDueDate}
                      onChange={(e) => setForm({ ...form, visitActionDueDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 5: Meeting & Visit Closure Checklist */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                      5. Meeting & Visit Closure Checklist
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-primary">
                    {completedCount}/12 ({readinessScore}%)
                  </span>
                </div>

                <div className="space-y-2">
                  {CHECKLIST_ITEMS.map((item, idx) => (
                    <label
                      key={idx}
                      className={cn(
                        "flex items-center gap-3 p-2.5 rounded-md border text-xs cursor-pointer transition-colors",
                        checklist[idx]
                          ? "bg-primary/5 border-primary/40 text-foreground font-medium"
                          : "border-border/60 hover:bg-muted/30 text-muted-foreground"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={!!checklist[idx]}
                        onChange={() => toggleCheck(idx)}
                        className="h-3.5 w-3.5 rounded border-input text-primary focus:ring-primary"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Live Summary & Actions */}
            <div className="space-y-6">
              {/* Section 6: Live Meeting & Visit Summary Card */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4 sticky top-6">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Shield className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    6. Live Meeting & Visit Summary
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Record ID</span>
                    <span className="font-mono font-bold text-foreground">{form.meetingVisitId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Title</span>
                    <span className="font-semibold text-foreground text-right max-w-[170px] truncate">
                      {form.meetingTitle || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Meeting Type</span>
                    <span className="text-foreground text-right">{form.meetingType}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Dept / Organisation</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.externalOrganisation || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Date / Time</span>
                    <span className="text-foreground text-right">
                      {form.meetingDate || "Not scheduled"} · {form.startTime}-{form.endTime}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Mode / Venue</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.meetingMode} · {form.venueAddress || "Venue not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Status / Priority</span>
                    <span className="font-semibold text-foreground">
                      {form.meetingStatus} / {form.priority}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Organizer / Host</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.meetingOrganizer || "Unassigned"} / {form.internalHost || "Unassigned"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Visit Type / Site</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.visitType} / {form.visitSite}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Visit Date</span>
                    <span className="text-foreground">{form.visitDate || "Not recorded"}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Checklist</span>
                    <span className="font-bold text-primary">{completedCount}/12 complete</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 space-y-2">
                  <button
                    type="button"
                    onClick={handleAddToRegister}
                    className="w-full flex items-center justify-center gap-1.5 bg-primary text-primary-foreground font-semibold py-2 px-3 rounded-md text-xs hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Register
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleCopyJSON}
                      className="flex items-center justify-center gap-1 border border-border bg-background py-1.5 px-2.5 rounded-md text-xs font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy JSON
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex items-center justify-center gap-1 border border-border bg-background py-1.5 px-2.5 rounded-md text-xs font-medium text-muted-foreground hover:bg-muted transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                {/* Recommended Workflow Guide */}
                <div className="text-[11px] text-muted-foreground p-3 rounded-md bg-muted/40 border border-border/50 space-y-1.5">
                  <p className="font-semibold text-foreground">Recommended Meeting Workflow</p>
                  <ul className="list-disc pl-3 space-y-1 text-[10.5px]">
                    <li>
                      <strong>Plan:</strong> Define objective, participants, agenda & venue.
                    </li>
                    <li>
                      <strong>Prepare:</strong> Obtain internal sign-off & prepare technical evidence.
                    </li>
                    <li>
                      <strong>Conduct:</strong> Record attendance, discussion points & commitments.
                    </li>
                    <li>
                      <strong>Document:</strong> Finalise minutes of meeting (MoM) or visit report.
                    </li>
                    <li>
                      <strong>Follow up & Close:</strong> Assign action owners, verify completion & retain evidence.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Master Register Table */}
          <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/60">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Meetings & Inspections Master Register ({filteredRegister.length})
                </h3>
                <p className="text-xs text-muted-foreground">
                  Audited register of high-level government meetings, regulatory inspections, and site visits
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search meetings..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 pr-3 py-1 bg-background border border-input rounded-md text-xs focus:ring-1 focus:ring-primary focus:outline-none w-48"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="bg-background border border-input rounded-md px-2.5 py-1 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="All">All Types</option>
                  {MEETING_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/60 text-muted-foreground uppercase text-[10px]">
                    <th className="py-2.5 px-3">Record ID</th>
                    <th className="py-2.5 px-3">Meeting Title</th>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3">Organisation</th>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Mode</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Checklist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {filteredRegister.map((reg) => (
                    <tr key={reg.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-foreground">{reg.meetingVisitId}</td>
                      <td className="py-2.5 px-3 font-medium text-foreground max-w-xs truncate">{reg.meetingTitle}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{reg.meetingType}</td>
                      <td className="py-2.5 px-3 text-foreground max-w-[180px] truncate">
                        {reg.externalOrganisation}
                      </td>
                      <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">{reg.meetingDate || "—"}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{reg.meetingMode}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          {reg.meetingStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-primary">{reg.completedChecklist}/12</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
