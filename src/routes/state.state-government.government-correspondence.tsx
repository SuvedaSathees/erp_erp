import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Mail,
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
  Send,
  Inbox,
  FileText,
  FileCheck2,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/government-correspondence")({
  head: () => ({
    meta: [
      { title: "Government Correspondence Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain an auditable record of correspondence with government departments, regulatory authorities, StartupTN, MSME, grant agencies, and procurement bodies for Magnertia Private Limited.",
      },
    ],
  }),
  component: GovernmentCorrespondencePage,
});

const CHECKLIST_ITEMS = [
  "Correct department and official channel verified",
  "Subject and reference numbers checked",
  "Facts and requested outcome clearly documented",
  "Supporting documents and enclosures checked",
  "Confidentiality and access level assigned",
  "Internal review completed",
  "Authorised signatory approval obtained where required",
  "Sent / received date and proof recorded",
  "Official acknowledgement or tracking reference saved",
  "Response deadline and follow-up owner assigned",
  "Response and resulting actions recorded",
  "Closure decision and evidence documented",
];

const CORRESPONDENCE_CATEGORIES = [
  "Application / Approval",
  "Clarification / Representation",
  "Statutory Notice / Order",
  "Scheme / Grant Inquiry",
  "Meeting Follow-up",
  "Inspection Report / Response",
  "Grievance / Appeal",
  "General Government Relations",
];

const COMMUNICATION_CHANNELS = [
  "Email",
  "Physical Letter / Speed Post",
  "Government Single Window Portal",
  "In-person Submission",
  "Official Portal / Grievance Cell",
];

export function GovernmentCorrespondencePage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    correspondenceId: "GOV-COR-2026-0001",
    direction: "Outward — sent by company",
    category: "Application / Approval",
    subject: "",
    correspondenceDate: "",
    dateReceivedSent: "",
    department: "",
    officerContact: "",
    designation: "",
    officialReference: "",
    // Section 2
    channel: "Email",
    priority: "Normal",
    confidentiality: "Internal",
    workflowStatus: "Draft",
    summaryPurpose: "",
    attachmentReferences: "",
    externalTracking: "",
    // Section 3
    internalOwner: "",
    reviewerSignatory: "",
    responseDueDate: "",
    actualResponseDate: "",
    requiredFollowUp: "",
    followUpOwner: "",
    followUpDueDate: "",
    outcomeSummary: "",
    internalRemarks: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const [register, setRegister] = useState<Array<typeof initialForm & { id: string; completedChecklist: number }>>([
    {
      ...initialForm,
      correspondenceId: "GOV-COR-2026-0001",
      direction: "Outward — sent by company",
      category: "Application / Approval",
      subject: "Application for Industrial Subsidy & Capital Grant under TN EV Policy 2023",
      department: "Guidance Tamil Nadu / Industries Department",
      officerContact: "Thiru K. Ramasamy, IAS (Executive Director)",
      designation: "Executive Director - EV Sector Promotion",
      officialReference: "IND-TN-EVP-2026-081",
      correspondenceDate: "2026-01-20",
      dateReceivedSent: "2026-01-20",
      channel: "Government Single Window Portal",
      priority: "High",
      confidentiality: "Confidential",
      workflowStatus: "Dispatched / Sent",
      internalOwner: "S. Natesan (Director)",
      reviewerSignatory: "P. R. Krishnan (CTO)",
      responseDueDate: "2026-02-28",
      followUpOwner: "S. Natesan (Director)",
      followUpDueDate: "2026-02-15",
      id: "GOV-COR-2026-0001",
      completedChecklist: 12,
    },
    {
      ...initialForm,
      correspondenceId: "GOV-COR-2026-0002",
      direction: "Inward — received from government",
      category: "Clarification / Representation",
      subject: "Query on High Voltage Test Bay Earthing Protocol for Namakkal Facility",
      department: "Directorate of Industrial Safety & Health (Namakkal Region)",
      officerContact: "Er. M. Senthil Kumar (Joint Director)",
      designation: "Joint Director of Industrial Safety",
      officialReference: "DISH-NKL-QRY-2026-0442",
      correspondenceDate: "2026-02-02",
      dateReceivedSent: "2026-02-03",
      channel: "Email",
      priority: "Critical",
      confidentiality: "Internal",
      workflowStatus: "Action underway",
      internalOwner: "K. Mohan (Chief Electrical Engineer)",
      reviewerSignatory: "V. R. Balaji (Plant Head)",
      responseDueDate: "2026-02-17",
      actualResponseDate: "2026-02-14",
      followUpOwner: "K. Mohan",
      followUpDueDate: "2026-02-17",
      outcomeSummary: "Technical calculations and earthing diagram submitted. Satisfactory reply recorded.",
      id: "GOV-COR-2026-0002",
      completedChecklist: 12,
    },
    {
      ...initialForm,
      correspondenceId: "GOV-COR-2026-0003",
      direction: "Outward — sent by company",
      category: "Scheme / Grant Inquiry",
      subject: "Submission of TANSEED 6.0 Seed Grant Milestone-2 Completion Report",
      department: "Tamil Nadu Startup and Innovation Mission (StartupTN)",
      officerContact: "Dr. S. Karthikeyan (Mission Director)",
      designation: "Head - Sectoral Incubation",
      officialReference: "ST-SEED-M2-2026-118",
      correspondenceDate: "2026-02-10",
      dateReceivedSent: "2026-02-10",
      channel: "Official Portal / Grievance Cell",
      priority: "High",
      confidentiality: "Internal",
      workflowStatus: "Acknowledged",
      internalOwner: "P. R. Krishnan (CTO)",
      reviewerSignatory: "S. Natesan (Director)",
      responseDueDate: "2026-03-01",
      followUpOwner: "P. R. Krishnan",
      followUpDueDate: "2026-02-25",
      outcomeSummary: "Portal status moved to 'Verified by Technical Scrutiny Committee'.",
      id: "GOV-COR-2026-0003",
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
    toast.success("Correspondence record copied to clipboard as JSON!");
  };

  const handleAddToRegister = () => {
    if (!form.subject.trim()) {
      toast.error("Please enter the Subject / Letter Title");
      return;
    }
    if (!form.department.trim()) {
      toast.error("Please enter the Department / Government Organisation");
      return;
    }
    const newEntry = {
      ...form,
      id: form.correspondenceId || `GOV-COR-2026-${String(register.length + 1).padStart(4, "0")}`,
      completedChecklist: completedCount,
    };
    setRegister([newEntry, ...register]);
    toast.success(`Correspondence record ${newEntry.id} added to the register!`);
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default values.");
  };

  const filteredRegister = register.filter((item) => {
    const matchSearch =
      item.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.correspondenceId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.officialReference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = filterCategory === "All" || item.category === filterCategory;
    return matchSearch && matchCategory;
  });

  return (
    <AppShell
      breadcrumb="State Government"
      title="Government Correspondence"
      description="Official Correspondence · Inward/outward letters, representations & file tracking"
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
                <span>Correspondence Management</span>
                <span>/</span>
                <span className="text-primary">State Government</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground mt-1 flex items-center gap-2.5">
                <Mail className="h-6 w-6 text-primary" />
                Government Correspondence Register
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Inward · Outward · Follow-up · Official Responses & Document Audit Trail for Magnertia Private Limited
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Communications Log Active
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Official Records
              </span>
            </div>
          </div>
        </div>

        {/* Global Tab Bar for State Government */}
<div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Top Live Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Correspondence ID</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.correspondenceId}</p>
              <span className="text-[10px] text-muted-foreground">Serial reference</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Control Readiness</span>
              <p className="text-base font-bold text-primary mt-1">
                {completedCount}/12 <span className="text-xs font-normal text-muted-foreground">({readinessScore}%)</span>
              </p>
              <div className="w-full bg-muted rounded-full h-1.5 mt-1.5">
                <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${readinessScore}%` }} />
              </div>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Direction</span>
              <p className="text-base font-bold text-foreground mt-1 truncate flex items-center gap-1.5">
                {form.direction.includes("Outward") ? (
                  <Send className="h-4 w-4 text-primary" />
                ) : (
                  <Inbox className="h-4 w-4 text-emerald-500" />
                )}
                {form.direction.split("—")[0].trim()}
              </p>
              <span className="text-[10px] text-muted-foreground">{form.channel}</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Priority</span>
              <p className="text-base font-bold text-foreground mt-1">
                <span
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-bold",
                    form.priority === "Critical" && "bg-destructive/15 text-destructive",
                    form.priority === "High" && "bg-amber-500/15 text-amber-500",
                    form.priority === "Normal" && "bg-blue-500/15 text-blue-500",
                    form.priority === "Low" && "bg-muted text-muted-foreground"
                  )}
                >
                  {form.priority}
                </span>
              </p>
              <span className="text-[10px] text-muted-foreground">{form.confidentiality}</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Status</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.workflowStatus}</p>
              <span className="text-[10px] text-muted-foreground">Due: {form.responseDueDate || "—"}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: Form Fields */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Correspondence Identification */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Building2 className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    1. Correspondence Identification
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
                    <label className="text-xs font-semibold text-foreground">Correspondence ID *</label>
                    <input
                      type="text"
                      value={form.correspondenceId}
                      onChange={(e) => setForm({ ...form, correspondenceId: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Direction *</label>
                    <select
                      value={form.direction}
                      onChange={(e) => setForm({ ...form, direction: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Outward — sent by company",
                        "Inward — received from government",
                        "Internal memo / Note",
                      ].map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Correspondence Category *</label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {CORRESPONDENCE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Subject / Letter Title *</label>
                    <input
                      type="text"
                      placeholder="e.g. Application for Industrial Subsidy & Capital Grant under TN EV Policy"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Correspondence Date</label>
                    <input
                      type="date"
                      value={form.correspondenceDate}
                      onChange={(e) => setForm({ ...form, correspondenceDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Date Received / Sent</label>
                    <input
                      type="date"
                      value={form.dateReceivedSent}
                      onChange={(e) => setForm({ ...form, dateReceivedSent: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Department / Government Organisation *</label>
                    <input
                      type="text"
                      placeholder="e.g. Guidance Tamil Nadu / TANGEDCO / StartupTN"
                      value={form.department}
                      onChange={(e) => setForm({ ...form, department: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Officer / Contact Person</label>
                    <input
                      type="text"
                      placeholder="e.g. Thiru K. Ramasamy, IAS"
                      value={form.officerContact}
                      onChange={(e) => setForm({ ...form, officerContact: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Designation / Department Unit</label>
                    <input
                      type="text"
                      placeholder="e.g. Executive Director - EV Sector Promotion"
                      value={form.designation}
                      onChange={(e) => setForm({ ...form, designation: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Official Reference / File Number</label>
                    <input
                      type="text"
                      placeholder="e.g. IND-TN-EVP-2026-081"
                      value={form.officialReference}
                      onChange={(e) => setForm({ ...form, officialReference: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Communication Details */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Send className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    2. Communication Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Communication Channel</label>
                    <select
                      value={form.channel}
                      onChange={(e) => setForm({ ...form, channel: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {COMMUNICATION_CHANNELS.map((ch) => (
                        <option key={ch} value={ch}>
                          {ch}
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
                      {["Critical", "High", "Normal", "Low"].map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Confidentiality</label>
                    <select
                      value={form.confidentiality}
                      onChange={(e) => setForm({ ...form, confidentiality: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["Public", "Internal", "Confidential", "Restricted / Secret"].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Workflow Status</label>
                    <select
                      value={form.workflowStatus}
                      onChange={(e) => setForm({ ...form, workflowStatus: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Draft",
                        "Under internal review",
                        "Dispatched / Sent",
                        "Received / Logged",
                        "Acknowledged",
                        "Action underway",
                        "Closed / Concluded",
                      ].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Correspondence Summary / Purpose</label>
                  <textarea
                    rows={2}
                    placeholder="Briefly state facts, legal grounds, request details, or response to official notice..."
                    value={form.summaryPurpose}
                    onChange={(e) => setForm({ ...form, summaryPurpose: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Attachment / Evidence References</label>
                    <input
                      type="text"
                      placeholder="e.g. Annexures 1-4, DPR, Chartered Accountant Certificate"
                      value={form.attachmentReferences}
                      onChange={(e) => setForm({ ...form, attachmentReferences: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">External Tracking / Portal Ref</label>
                    <input
                      type="text"
                      placeholder="e.g. TN-SWC-APP-88421 / SpeedPost ED94821039IN"
                      value={form.externalTracking}
                      onChange={(e) => setForm({ ...form, externalTracking: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Ownership & Follow-up Calendar */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <UserCheck className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    3. Ownership & Follow-up Calendar
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Internal Owner</label>
                    <input
                      type="text"
                      placeholder="e.g. S. Natesan (Director)"
                      value={form.internalOwner}
                      onChange={(e) => setForm({ ...form, internalOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reviewer / Authorised Signatory</label>
                    <input
                      type="text"
                      placeholder="e.g. P. R. Krishnan (CTO)"
                      value={form.reviewerSignatory}
                      onChange={(e) => setForm({ ...form, reviewerSignatory: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Response / Action Due Date</label>
                    <input
                      type="date"
                      value={form.responseDueDate}
                      onChange={(e) => setForm({ ...form, responseDueDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-semibold text-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Actual Response Date</label>
                    <input
                      type="date"
                      value={form.actualResponseDate}
                      onChange={(e) => setForm({ ...form, actualResponseDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Follow-up Owner</label>
                    <input
                      type="text"
                      placeholder="Person tracking official reply"
                      value={form.followUpOwner}
                      onChange={(e) => setForm({ ...form, followUpOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Follow-up Due Date</label>
                    <input
                      type="date"
                      value={form.followUpDueDate}
                      onChange={(e) => setForm({ ...form, followUpDueDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Required Follow-up / Next Action</label>
                  <textarea
                    rows={2}
                    placeholder="Schedule departmental representation, attend hearing, provide technical data, or send reminder..."
                    value={form.requiredFollowUp}
                    onChange={(e) => setForm({ ...form, requiredFollowUp: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Outcome / Official Response Summary</label>
                  <textarea
                    rows={2}
                    placeholder="Official decision, approval grant, sanction letter received, or committee resolution..."
                    value={form.outcomeSummary}
                    onChange={(e) => setForm({ ...form, outcomeSummary: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Remarks</label>
                  <input
                    type="text"
                    placeholder="Legal counsel advice, confidential notes, or board updates"
                    value={form.internalRemarks}
                    onChange={(e) => setForm({ ...form, internalRemarks: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 4: Correspondence Control Checklist */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                      4. Correspondence Control Checklist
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
              {/* Section 5: Live Correspondence Summary Card */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4 sticky top-6">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Shield className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    5. Live Correspondence Summary
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Record ID</span>
                    <span className="font-mono font-bold text-foreground">{form.correspondenceId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Direction / Category</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.direction.split("—")[0].trim()} / {form.category}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Subject</span>
                    <span className="font-semibold text-foreground text-right max-w-[170px] truncate">
                      {form.subject || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Department</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.department || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Reference Number</span>
                    <span className="font-mono text-foreground text-right max-w-[170px] truncate">
                      {form.officialReference || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Channel / Status</span>
                    <span className="font-semibold text-foreground">
                      {form.channel} / {form.workflowStatus}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Internal Owner</span>
                    <span className="text-foreground">{form.internalOwner || "Unassigned"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Response Due Date</span>
                    <span className="font-semibold text-primary">{form.responseDueDate || "Not scheduled"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Follow-up Due Date</span>
                    <span className="text-foreground">{form.followUpDueDate || "Not scheduled"}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Control Checklist</span>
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

                {/* Recommended Workflow */}
                <div className="text-[11px] text-muted-foreground p-3 rounded-md bg-muted/40 border border-border/50 space-y-1.5">
                  <p className="font-semibold text-foreground">Recommended Correspondence Workflow</p>
                  <ol className="list-decimal pl-3 space-y-1 text-[10.5px]">
                    <li>
                      <strong>Register:</strong> Assign ID, capture dept, subject & official reference.
                    </li>
                    <li>
                      <strong>Review:</strong> Check factual accuracy, enclosures & signatory authorization.
                    </li>
                    <li>
                      <strong>Dispatch / Acknowledge:</strong> Record sent/received date & transmission proof.
                    </li>
                    <li>
                      <strong>Track:</strong> Assign owner, response deadline & escalate overdue matters.
                    </li>
                    <li>
                      <strong>Resolve & Close:</strong> Record response, follow-up actions & archive full trail.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Master Register Table */}
          <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/60">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Government Correspondence Master Register ({filteredRegister.length})
                </h3>
                <p className="text-xs text-muted-foreground">
                  Audited register of letters, single-window filings, official responses, and escalation follow-ups
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search correspondence..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 pr-3 py-1 bg-background border border-input rounded-md text-xs focus:ring-1 focus:ring-primary focus:outline-none w-48"
                  />
                </div>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="bg-background border border-input rounded-md px-2.5 py-1 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {CORRESPONDENCE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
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
                    <th className="py-2.5 px-3">Direction</th>
                    <th className="py-2.5 px-3">Subject</th>
                    <th className="py-2.5 px-3">Department</th>
                    <th className="py-2.5 px-3">Reference No.</th>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Checklist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {filteredRegister.map((reg) => (
                    <tr key={reg.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-foreground">{reg.correspondenceId}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-bold",
                            reg.direction.includes("Outward")
                              ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                              : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                          )}
                        >
                          {reg.direction.split("—")[0].trim()}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-medium text-foreground max-w-xs truncate">{reg.subject}</td>
                      <td className="py-2.5 px-3 text-foreground max-w-[180px] truncate">{reg.department}</td>
                      <td className="py-2.5 px-3 font-mono text-muted-foreground">{reg.officialReference || "—"}</td>
                      <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">{reg.correspondenceDate || "—"}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary border border-primary/20">
                          {reg.workflowStatus}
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
