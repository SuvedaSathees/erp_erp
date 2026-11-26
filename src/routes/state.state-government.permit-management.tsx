import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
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
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/permit-management")({
  head: () => ({
    meta: [
      { title: "Permit Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage business premises, EVSE manufacturing, electrical installations, environmental, construction, fire safety, and EV charging station deployment permits.",
      },
    ],
  }),
  component: PermitManagementPage,
});

const CHECKLIST_ITEMS = [
  "Permit requirement and applicability verified",
  "Correct legal entity and project site confirmed",
  "Authority and current application procedure verified",
  "Site ownership / lease or consent evidence collected where required",
  "Drawings, plans and technical documents prepared where required",
  "Safety / environmental assessments completed where applicable",
  "Internal approval and authorised signatory confirmed",
  "Application and fee submission evidence retained",
  "Approval scope and conditions checked after issuance",
  "Inspection and commissioning requirements reviewed",
  "Expiry / renewal date and responsible owner recorded",
  "Permit conditions communicated to operating teams",
  "Supporting records stored in the controlled repository",
  "Closure / surrender documented when permit is no longer required",
];

const PERMIT_CATEGORIES = [
  "Factory / Industrial",
  "Electrical Installation & Substation",
  "Environmental & Pollution Control",
  "Construction & Building Safety",
  "Fire & Life Safety",
  "Equipment & Boiler Operation",
  "EV Charging Station Deployment",
  "Hazardous Materials Storage",
];

const SITES = [
  "Namakkal Headquarters",
  "Namakkal Manufacturing Facility",
  "Chennai R&D Centre",
  "Hosur Testing Facility",
  "Commercial EVSE Deployment Sites",
];

export function PermitManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    permitRecordId: "PRM-2026-0001",
    permitCategory: "Factory / Industrial",
    permitName: "",
    issuingAuthority: "",
    jurisdiction: "Tamil Nadu",
    siteFacility: "Namakkal Headquarters",
    siteAddress: "Survey No. 128/2, Industrial Corridor, Namakkal, Tamil Nadu",
    permitPurpose: "",
    applicability: "To be verified",
    // Section 2
    issuedPermitNumber: "",
    applicationNumber: "",
    applicationDate: "",
    approvalDate: "",
    expiryDate: "",
    renewalDate: "",
    permitStatus: "Not started",
    riskPriority: "Medium",
    inspectionStatus: "Not scheduled",
    inspectionDate: "",
    // Section 3
    responsibleOwner: "",
    reviewer: "",
    conditions: "",
    supportingDocs: "",
    // Section 5
    inspectionFinding: "",
    correctiveAction: "",
    actionOwner: "",
    actionDueDate: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const [register, setRegister] = useState<Array<typeof initialForm & { id: string; completedChecklist: number }>>([
    {
      ...initialForm,
      permitRecordId: "PRM-2026-0001",
      permitName: "Factory Plan Approval & Power Sanction Permit",
      issuingAuthority: "Directorate of Industrial Safety and Health (DISH)",
      permitCategory: "Factory / Industrial",
      applicability: "Applicable — requirement verified",
      issuedPermitNumber: "TN-DISH-NKL-2026-0842",
      applicationNumber: "APP-DISH-2026-9041",
      applicationDate: "2026-01-15",
      approvalDate: "2026-02-28",
      expiryDate: "2027-02-27",
      renewalDate: "2027-01-15",
      permitStatus: "Approved / Active",
      riskPriority: "High",
      inspectionStatus: "Completed — satisfactory",
      inspectionDate: "2026-02-20",
      responsibleOwner: "V. R. Balaji (Plant Head)",
      reviewer: "S. Natesan (VP Operations)",
      id: "PRM-2026-0001",
      completedChecklist: 14,
    },
    {
      ...initialForm,
      permitRecordId: "PRM-2026-0002",
      permitName: "EV Fast Charger High Voltage Grid Synchronization Permit",
      issuingAuthority: "Tamil Nadu Generation and Distribution Corporation (TANGEDCO)",
      permitCategory: "Electrical Installation & Substation",
      applicability: "Applicable — requirement verified",
      issuedPermitNumber: "TANGEDCO-HT-NKL-4410",
      applicationNumber: "APP-TG-2026-3390",
      applicationDate: "2026-02-05",
      approvalDate: "2026-03-12",
      expiryDate: "2027-03-11",
      renewalDate: "2027-02-01",
      permitStatus: "Approved / Active",
      riskPriority: "Critical",
      inspectionStatus: "Completed — satisfactory",
      inspectionDate: "2026-03-08",
      responsibleOwner: "K. Mohan (Chief Electrical Engineer)",
      reviewer: "P. R. Krishnan (Technical Director)",
      id: "PRM-2026-0002",
      completedChecklist: 13,
    },
    {
      ...initialForm,
      permitRecordId: "PRM-2026-0003",
      permitName: "Consent to Operate (CTO - Green Category PCB)",
      issuingAuthority: "Tamil Nadu Pollution Control Board (TNPCB)",
      permitCategory: "Environmental & Pollution Control",
      applicability: "Applicable — requirement verified",
      issuedPermitNumber: "TNPCB-CTO-2026-1904",
      applicationNumber: "APP-PCB-2026-0081",
      applicationDate: "2026-02-18",
      approvalDate: "2026-04-02",
      expiryDate: "2031-03-31",
      renewalDate: "2030-12-01",
      permitStatus: "Approved / Active",
      riskPriority: "High",
      inspectionStatus: "Completed — satisfactory",
      inspectionDate: "2026-03-25",
      responsibleOwner: "M. Priya (EHS Manager)",
      reviewer: "S. Natesan (VP Operations)",
      id: "PRM-2026-0003",
      completedChecklist: 14,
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
    toast.success("Permit record copied to clipboard as JSON!");
  };

  const handleAddToRegister = () => {
    if (!form.permitName.trim()) {
      toast.error("Please enter the Permit / Permission Name");
      return;
    }
    const newEntry = {
      ...form,
      id: form.permitRecordId || `PRM-2026-${String(register.length + 1).padStart(4, "0")}`,
      completedChecklist: completedCount,
    };
    setRegister([newEntry, ...register]);
    toast.success(`Permit record ${newEntry.id} added to the register!`);
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default values.");
  };

  const filteredRegister = register.filter((item) => {
    const matchSearch =
      item.permitName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.permitRecordId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.issuingAuthority.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = filterCategory === "All" || item.permitCategory === filterCategory;
    return matchSearch && matchCategory;
  });

  return (
    <AppShell
      breadcrumb="State Government"
      title="Permit Management"
      description="Industrial & Operational Permits · Application, approval, site conditions & renewals"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex-1 bg-background min-h-screen">
        {/* Module Header */}
        <div className="border-b border-border/70 bg-card px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Governance, Risk & Compliance</span>
                <span>/</span>
                <span>Permit Management</span>
                <span>/</span>
                <span className="text-primary">State Government</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground mt-1 flex items-center gap-2.5">
                <ShieldCheck className="h-6 w-6 text-primary" />
                Permit Register
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Application · Approval · Site conditions · Inspection & Renewal Management for Magnertia Private Limited
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                State Level Active
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Tamil Nadu Jurisdiction
              </span>
            </div>
          </div>
        </div>

        {/* Global Tab Bar for State Government */}
<div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Top Live Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Permit ID</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.permitRecordId}</p>
              <span className="text-[10px] text-muted-foreground">Controlled sequence</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Checklist Readiness</span>
              <p className="text-base font-bold text-primary mt-1">
                {completedCount}/14 <span className="text-xs font-normal text-muted-foreground">({readinessScore}%)</span>
              </p>
              <div className="w-full bg-muted rounded-full h-1.5 mt-1.5">
                <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${readinessScore}%` }} />
              </div>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Expiry Tracking</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.expiryDate || "Not set"}</p>
              <span className="text-[10px] text-muted-foreground">Target validity deadline</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Priority</span>
              <p className="text-base font-bold text-foreground mt-1">
                <span
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-bold",
                    form.riskPriority === "Critical" && "bg-destructive/15 text-destructive",
                    form.riskPriority === "High" && "bg-amber-500/15 text-amber-500",
                    form.riskPriority === "Medium" && "bg-blue-500/15 text-blue-500",
                    form.riskPriority === "Low" && "bg-muted text-muted-foreground"
                  )}
                >
                  {form.riskPriority}
                </span>
              </p>
              <span className="text-[10px] text-muted-foreground">Operational impact</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Workflow Status</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.permitStatus}</p>
              <span className="text-[10px] text-muted-foreground">{form.inspectionStatus}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: The 6 Sections Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Permit Identification & Applicability */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Building2 className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    1. Permit Identification & Applicability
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
                    <label className="text-xs font-semibold text-foreground">Permit Record ID *</label>
                    <input
                      type="text"
                      value={form.permitRecordId}
                      onChange={(e) => setForm({ ...form, permitRecordId: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Permit Category *</label>
                    <select
                      value={form.permitCategory}
                      onChange={(e) => setForm({ ...form, permitCategory: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {PERMIT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Permit / Permission Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Factory Plan Approval & Power Sanction"
                      value={form.permitName}
                      onChange={(e) => setForm({ ...form, permitName: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Issuing Authority</label>
                    <input
                      type="text"
                      placeholder="e.g. DISH / TANGEDCO / TNPCB"
                      value={form.issuingAuthority}
                      onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Jurisdiction</label>
                    <input
                      type="text"
                      value={form.jurisdiction}
                      onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Site / Facility</label>
                    <select
                      value={form.siteFacility}
                      onChange={(e) => setForm({ ...form, siteFacility: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {SITES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Site Address / Survey Reference</label>
                    <input
                      type="text"
                      value={form.siteAddress}
                      onChange={(e) => setForm({ ...form, siteAddress: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Permit Purpose & Scope</label>
                  <textarea
                    rows={2}
                    placeholder="Describe operational scope, equipment installed, voltage levels, or premises coverage..."
                    value={form.permitPurpose}
                    onChange={(e) => setForm({ ...form, permitPurpose: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Applicability Assessment</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1.5">
                    {[
                      "Applicable — requirement verified",
                      "To be verified",
                      "Not applicable — rationale documented",
                      "Professional / authority review required",
                    ].map((opt) => (
                      <label
                        key={opt}
                        className={cn(
                          "flex items-center gap-2 p-2 border rounded-md cursor-pointer text-xs transition-colors",
                          form.applicability === opt
                            ? "border-primary bg-primary/5 text-primary font-semibold"
                            : "border-border/70 hover:bg-muted/30 text-foreground"
                        )}
                      >
                        <input
                          type="radio"
                          name="applicability"
                          checked={form.applicability === opt}
                          onChange={() => setForm({ ...form, applicability: opt })}
                          className="h-3 w-3 text-primary"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 2: Application & Permit Validity */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Calendar className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    2. Application & Permit Validity
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Issued Permit Number</label>
                    <input
                      type="text"
                      placeholder="e.g. TN-DISH-NKL-2026-0842"
                      value={form.issuedPermitNumber}
                      onChange={(e) => setForm({ ...form, issuedPermitNumber: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Application / Ack Number</label>
                    <input
                      type="text"
                      placeholder="e.g. APP-DISH-2026-9041"
                      value={form.applicationNumber}
                      onChange={(e) => setForm({ ...form, applicationNumber: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Application Date</label>
                    <input
                      type="date"
                      value={form.applicationDate}
                      onChange={(e) => setForm({ ...form, applicationDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Approval / Issue Date</label>
                    <input
                      type="date"
                      value={form.approvalDate}
                      onChange={(e) => setForm({ ...form, approvalDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Permit Expiry Date</label>
                    <input
                      type="date"
                      value={form.expiryDate}
                      onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Planned Renewal Date</label>
                    <input
                      type="date"
                      value={form.renewalDate}
                      onChange={(e) => setForm({ ...form, renewalDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Permit Status</label>
                    <select
                      value={form.permitStatus}
                      onChange={(e) => setForm({ ...form, permitStatus: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Not started",
                        "Application in preparation",
                        "Submitted / Under review",
                        "Query raised",
                        "Approved / Active",
                        "Conditional approval",
                        "Expired",
                        "Revoked / Suspended",
                        "Surrendered",
                      ].map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Risk Priority</label>
                    <select
                      value={form.riskPriority}
                      onChange={(e) => setForm({ ...form, riskPriority: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["Critical", "High", "Medium", "Low"].map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Inspection Status</label>
                    <select
                      value={form.inspectionStatus}
                      onChange={(e) => setForm({ ...form, inspectionStatus: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Not scheduled",
                        "Scheduled",
                        "Completed — satisfactory",
                        "Findings pending resolution",
                        "Re-inspection required",
                      ].map((is) => (
                        <option key={is} value={is}>
                          {is}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Inspection Date</label>
                    <input
                      type="date"
                      value={form.inspectionDate}
                      onChange={(e) => setForm({ ...form, inspectionDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Ownership & Permit Conditions */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <UserCheck className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    3. Ownership & Permit Conditions
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Responsible Owner</label>
                    <input
                      type="text"
                      placeholder="e.g. V. R. Balaji (Plant Head)"
                      value={form.responsibleOwner}
                      onChange={(e) => setForm({ ...form, responsibleOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reviewer / Approver</label>
                    <input
                      type="text"
                      placeholder="e.g. S. Natesan (VP Operations)"
                      value={form.reviewer}
                      onChange={(e) => setForm({ ...form, reviewer: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Conditions, Restrictions & Obligations</label>
                  <textarea
                    rows={2}
                    placeholder="List specific conditions imposed by the authority (e.g. acoustic enclosures, maximum connected load 100kW, periodic emissions reports)..."
                    value={form.conditions}
                    onChange={(e) => setForm({ ...form, conditions: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Supporting Documents & Evidence Location</label>
                  <input
                    type="text"
                    placeholder="e.g. //sec-share/grc/permits/2026/DISH-TN-0842.pdf"
                    value={form.supportingDocs}
                    onChange={(e) => setForm({ ...form, supportingDocs: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 4: Permit Readiness Checklist */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                      4. Permit Readiness Checklist
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-primary">
                    {completedCount}/14 ({readinessScore}%)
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

              {/* Section 5: Non-compliance & Corrective Action */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    5. Non-compliance & Corrective Action
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Inspection Finding / Permit Deviation</label>
                    <textarea
                      rows={2}
                      placeholder="Note any observation, query, or audit non-conformance..."
                      value={form.inspectionFinding}
                      onChange={(e) => setForm({ ...form, inspectionFinding: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Corrective Action / Containment Plan</label>
                    <textarea
                      rows={2}
                      placeholder="Actions planned to rectify deviation and satisfy permit conditions..."
                      value={form.correctiveAction}
                      onChange={(e) => setForm({ ...form, correctiveAction: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Action Owner</label>
                    <input
                      type="text"
                      placeholder="Person responsible for closure"
                      value={form.actionOwner}
                      onChange={(e) => setForm({ ...form, actionOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Action Due Date</label>
                    <input
                      type="date"
                      value={form.actionDueDate}
                      onChange={(e) => setForm({ ...form, actionDueDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Summary, Actions & Recommended Workflow */}
            <div className="space-y-6">
              {/* Section 6: Live Permit Summary Card */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4 sticky top-6">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Shield className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">6. Live Permit Summary</h3>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Permit ID</span>
                    <span className="font-mono font-bold text-foreground">{form.permitRecordId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Permit Name</span>
                    <span className="font-semibold text-foreground text-right max-w-[170px] truncate">
                      {form.permitName || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Category</span>
                    <span className="text-foreground text-right">{form.permitCategory}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Issuing Authority</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.issuingAuthority || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Site / Jurisdiction</span>
                    <span className="text-foreground text-right">
                      {form.siteFacility} / {form.jurisdiction}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Applicability</span>
                    <span className="text-foreground text-right">{form.applicability}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Permit Number</span>
                    <span className="font-mono text-foreground">{form.issuedPermitNumber || "Pending / not entered"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Status / Priority</span>
                    <span className="font-semibold text-foreground">
                      {form.permitStatus} / {form.riskPriority}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Issue / Expiry</span>
                    <span className="text-foreground">
                      {form.approvalDate || "—"} / {form.expiryDate || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Inspection</span>
                    <span className="text-foreground">{form.inspectionStatus}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Readiness Checklist</span>
                    <span className="font-bold text-primary">
                      {completedCount}/14 ({readinessScore}%)
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Action Owner / Due</span>
                    <span className="text-foreground">
                      {form.actionOwner || "Unassigned"} / {form.actionDueDate || "Not scheduled"}
                    </span>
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

                <div className="text-[11px] text-muted-foreground p-3 rounded-md bg-muted/40 border border-border/50">
                  <p className="font-semibold text-foreground mb-1">Recommended Permit Workflow</p>
                  <ol className="list-decimal pl-3 space-y-1">
                    <li>
                      <strong>Identify:</strong> Determine requirement & applicability.
                    </li>
                    <li>
                      <strong>Apply:</strong> Gather evidence, obtain sign-off & file.
                    </li>
                    <li>
                      <strong>Verify & operate:</strong> Confirm conditions & inspections.
                    </li>
                    <li>
                      <strong>Monitor & renew:</strong> Track expiry & milestones.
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
                  Active State Permits Register ({filteredRegister.length})
                </h3>
                <p className="text-xs text-muted-foreground">
                  Centralized records of permits, licenses, inspection findings, and renewals
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search permits..."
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
                  {PERMIT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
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
                    <th className="py-2.5 px-3">Permit Name</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Authority</th>
                    <th className="py-2.5 px-3">Permit Number</th>
                    <th className="py-2.5 px-3">Validity</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Checklist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {filteredRegister.map((reg) => (
                    <tr key={reg.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-foreground">{reg.permitRecordId}</td>
                      <td className="py-2.5 px-3 font-medium text-foreground">{reg.permitName}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{reg.permitCategory}</td>
                      <td className="py-2.5 px-3 text-foreground">{reg.issuingAuthority}</td>
                      <td className="py-2.5 px-3 font-mono text-muted-foreground">{reg.issuedPermitNumber || "—"}</td>
                      <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">
                        {reg.approvalDate} to {reg.expiryDate}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          {reg.permitStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-primary">{reg.completedChecklist}/14</td>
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
