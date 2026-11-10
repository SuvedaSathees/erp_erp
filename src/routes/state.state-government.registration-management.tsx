import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileCheck,
  Building2,
  Calendar,
  Clock,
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
  Layers,
  Award,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/registration-management")({
  head: () => ({
    meta: [
      { title: "Registration Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage company registrations, statutory registrations, tax registrations, labour, MSME, startup recognition, IP registrations, and vendor onboarding for Magnertia Private Limited.",
      },
    ],
  }),
  component: RegistrationManagementPage,
});

const CHECKLIST_ITEMS = [
  "Registration requirement and applicability verified",
  "Eligibility criteria reviewed",
  "Correct legal entity and business details confirmed",
  "Required supporting documents collected",
  "Application fields reviewed for accuracy",
  "Authorised signatory approval obtained",
  "Application submitted through the relevant channel",
  "Acknowledgement / application reference retained",
  "Issued registration details checked",
  "Certificate / approval document stored securely",
  "Renewal and recurring filing dates recorded",
  "Responsible owner and reviewer assigned",
  "Applicable registration conditions communicated",
  "Change, cancellation or closure process documented",
];

const REGISTRATION_CATEGORIES = [
  "Corporate / MCA",
  "Taxation & Revenue",
  "MSME & Startup",
  "Labour & Employment",
  "Factory & Industrial",
  "EVSE & Product Certification",
  "Intellectual Property",
  "Procurement & GeM",
  "Funding & Grants",
];

const MASTER_CATEGORIES_GUIDE = [
  { category: "Corporate", examples: "Company incorporation records, statutory registrations and company master data" },
  { category: "Tax", examples: "PAN, TAN, GST and applicable state/central tax registrations" },
  { category: "MSME & Startup", examples: "Udyam, DPIIT recognition and relevant state startup programmes (StartupTN)" },
  { category: "Employment", examples: "Applicable employer, payroll and social security registrations (EPF, ESI, Professional Tax)" },
  { category: "Manufacturing", examples: "Applicable factory, premises and industrial registrations" },
  { category: "EVSE & Product", examples: "Applicable product certification, testing and conformity requirements (ARAI, BIS)" },
  { category: "IP", examples: "Patent, trademark and industrial design applications and registrations" },
  { category: "Procurement", examples: "GeM, vendor onboarding and tender-specific registrations" },
  { category: "Funding", examples: "Grant or subsidy programme enrolments and beneficiary registrations" },
];

export function RegistrationManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    registrationRecordId: "REG-2026-0001",
    registrationCategory: "Corporate / MCA",
    registrationName: "",
    registeringAuthority: "",
    jurisdiction: "India — Central",
    scopeSite: "Company-wide",
    applicability: "To be verified",
    purpose: "",
    // Section 2
    registrationNumber: "",
    applicationNumber: "",
    applicationDate: "",
    approvalDate: "",
    expiryDate: "",
    renewalDate: "",
    filingFrequency: "As prescribed",
    registrationStatus: "Not started",
    priority: "Medium",
    // Section 3
    responsibleOwner: "",
    reviewer: "",
    conditions: "",
    supportingDocsLocation: "",
    // Section 5
    issueGap: "",
    correctiveActionPlan: "",
    actionOwner: "",
    actionDueDate: "",
    remarksReview: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const [register, setRegister] = useState<Array<typeof initialForm & { id: string; completedChecklist: number }>>([
    {
      ...initialForm,
      registrationRecordId: "REG-2026-0001",
      registrationName: "Udyam MSME Registration (Manufacturing Medium)",
      registeringAuthority: "Ministry of Micro, Small and Medium Enterprises",
      registrationCategory: "MSME & Startup",
      jurisdiction: "India — Central",
      registrationNumber: "UDYAM-TN-18-0049210",
      applicationNumber: "APP-UDYAM-2026-7789",
      applicationDate: "2026-01-10",
      approvalDate: "2026-01-14",
      expiryDate: "",
      renewalDate: "2027-01-14",
      filingFrequency: "Annual",
      registrationStatus: "Approved / Active",
      priority: "High",
      responsibleOwner: "K. R. Ananth (Company Secretary)",
      reviewer: "S. Natesan (Director)",
      id: "REG-2026-0001",
      completedChecklist: 14,
    },
    {
      ...initialForm,
      registrationRecordId: "REG-2026-0002",
      registrationName: "StartupTN Recognized EV Innovation Enterprise",
      registeringAuthority: "Tamil Nadu Startup and Innovation Mission (TANSIM)",
      registrationCategory: "MSME & Startup",
      jurisdiction: "Tamil Nadu",
      registrationNumber: "TN-STARTUP-2026-EV-042",
      applicationNumber: "ST-APP-2026-1188",
      applicationDate: "2026-02-01",
      approvalDate: "2026-02-18",
      expiryDate: "2029-02-17",
      renewalDate: "2029-01-01",
      filingFrequency: "As prescribed",
      registrationStatus: "Approved / Active",
      priority: "Critical",
      responsibleOwner: "P. R. Krishnan (Chief Technology Officer)",
      reviewer: "S. Natesan (Director)",
      id: "REG-2026-0002",
      completedChecklist: 14,
    },
    {
      ...initialForm,
      registrationRecordId: "REG-2026-0003",
      registrationName: "GST State Registration (Tamil Nadu Tax Office)",
      registeringAuthority: "Commercial Taxes Department, Tamil Nadu / GSTN",
      registrationCategory: "Taxation & Revenue",
      jurisdiction: "Tamil Nadu",
      registrationNumber: "33AAACM4421M1Z5",
      applicationNumber: "ARN-3326010045129",
      applicationDate: "2026-01-05",
      approvalDate: "2026-01-12",
      expiryDate: "",
      renewalDate: "",
      filingFrequency: "Monthly",
      registrationStatus: "Approved / Active",
      priority: "Critical",
      responsibleOwner: "R. Venkat (Head of Accounts)",
      reviewer: "S. Natesan (Director)",
      id: "REG-2026-0003",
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
    toast.success("Registration record copied to clipboard as JSON!");
  };

  const handleAddToRegister = () => {
    if (!form.registrationName.trim()) {
      toast.error("Please enter the Registration Name");
      return;
    }
    const newEntry = {
      ...form,
      id: form.registrationRecordId || `REG-2026-${String(register.length + 1).padStart(4, "0")}`,
      completedChecklist: completedCount,
    };
    setRegister([newEntry, ...register]);
    toast.success(`Registration record ${newEntry.id} added to the register!`);
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default values.");
  };

  const filteredRegister = register.filter((item) => {
    const matchSearch =
      item.registrationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.registrationRecordId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.registeringAuthority.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = filterCategory === "All" || item.registrationCategory === filterCategory;
    return matchSearch && matchCategory;
  });

  return (
    <AppShell
      breadcrumb="State Government"
      title="Registration Management"
      description="Statutory Registrations · Udyam, Factories Act, Labor, EPF, ESI & industrial registrations"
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
                <span>Registration Management</span>
                <span>/</span>
                <span className="text-primary">State Government</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground mt-1 flex items-center gap-2.5">
                <FileCheck className="h-6 w-6 text-primary" />
                Registration Register
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Register · Verify · Approve · Renew & Maintain Statutory Registrations for Magnertia Private Limited
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Enterprise Validated
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Corporate & State Compliant
              </span>
            </div>
          </div>
        </div>

        {/* Global Tab Bar for State Government */}
<div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Top Live Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Registration ID</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.registrationRecordId}</p>
              <span className="text-[10px] text-muted-foreground">Controlled sequence</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Document Checklist</span>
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
              <span className="text-[10px] text-muted-foreground">Scheduled revalidation</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Priority</span>
              <p className="text-base font-bold text-foreground mt-1">
                <span
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-bold",
                    form.priority === "Critical" && "bg-destructive/15 text-destructive",
                    form.priority === "High" && "bg-amber-500/15 text-amber-500",
                    form.priority === "Medium" && "bg-blue-500/15 text-blue-500",
                    form.priority === "Low" && "bg-muted text-muted-foreground"
                  )}
                >
                  {form.priority}
                </span>
              </p>
              <span className="text-[10px] text-muted-foreground">Governance criticality</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Status</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.registrationStatus}</p>
              <span className="text-[10px] text-muted-foreground">{form.filingFrequency} filing</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: Form Fields */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Registration Identification */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Building2 className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    1. Registration Identification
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
                    <label className="text-xs font-semibold text-foreground">Registration Record ID *</label>
                    <input
                      type="text"
                      value={form.registrationRecordId}
                      onChange={(e) => setForm({ ...form, registrationRecordId: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Registration Category *</label>
                    <select
                      value={form.registrationCategory}
                      onChange={(e) => setForm({ ...form, registrationCategory: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {REGISTRATION_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Registration Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Udyam MSME / StartupTN Recognition"
                      value={form.registrationName}
                      onChange={(e) => setForm({ ...form, registrationName: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Registering Authority / Portal</label>
                    <input
                      type="text"
                      placeholder="e.g. Ministry of MSME / StartupTN Portal"
                      value={form.registeringAuthority}
                      onChange={(e) => setForm({ ...form, registeringAuthority: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Jurisdiction</label>
                    <select
                      value={form.jurisdiction}
                      onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["India — Central", "Tamil Nadu", "District Level", "Municipal Level"].map((j) => (
                        <option key={j} value={j}>
                          {j}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Scope / Site</label>
                    <select
                      value={form.scopeSite}
                      onChange={(e) => setForm({ ...form, scopeSite: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Company-wide",
                        "Namakkal Manufacturing Facility",
                        "Chennai R&D Facility",
                        "Hosur Testing Facility",
                        "Specific Business Division",
                      ].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Applicability</label>
                    <select
                      value={form.applicability}
                      onChange={(e) => setForm({ ...form, applicability: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "To be verified",
                        "Applicable — requirement verified",
                        "Exemption eligible",
                        "Not applicable",
                      ].map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Registration Purpose / Business Activity</label>
                  <textarea
                    rows={2}
                    placeholder="Document specific business rationale, subsidies unlocked, procurement eligibility, or compliance mandate..."
                    value={form.purpose}
                    onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 2: Application & Registration Validity */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Calendar className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    2. Application & Registration Validity
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Registration Number / ID</label>
                    <input
                      type="text"
                      placeholder="e.g. UDYAM-TN-18-0049210"
                      value={form.registrationNumber}
                      onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Application / Ack Number</label>
                    <input
                      type="text"
                      placeholder="e.g. APP-UDYAM-2026-7789"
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
                    <label className="text-xs font-semibold text-foreground">Approval / Registration Date</label>
                    <input
                      type="date"
                      value={form.approvalDate}
                      onChange={(e) => setForm({ ...form, approvalDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Expiry Date (if applicable)</label>
                    <input
                      type="date"
                      value={form.expiryDate}
                      onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Renewal / Revalidation Date</label>
                    <input
                      type="date"
                      value={form.renewalDate}
                      onChange={(e) => setForm({ ...form, renewalDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Renewal / Filing Frequency</label>
                    <select
                      value={form.filingFrequency}
                      onChange={(e) => setForm({ ...form, filingFrequency: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["As prescribed", "Annual", "Biannual", "Quarterly", "Monthly", "Perpetual / No Expiry"].map(
                        (f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Registration Status</label>
                    <select
                      value={form.registrationStatus}
                      onChange={(e) => setForm({ ...form, registrationStatus: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Not started",
                        "Under preparation",
                        "Submitted / Pending",
                        "Approved / Active",
                        "Renewal in progress",
                        "Suspended",
                        "Cancelled",
                      ].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Priority</label>
                    <div className="grid grid-cols-4 gap-1.5 mt-1">
                      {["Critical", "High", "Medium", "Low"].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setForm({ ...form, priority: p })}
                          className={cn(
                            "py-1 text-xs font-semibold rounded border transition-colors",
                            form.priority === p
                              ? "bg-primary text-primary-foreground border-primary"
                              : "border-border/70 bg-background text-muted-foreground hover:bg-muted"
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Ownership & Document Management */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <UserCheck className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    3. Ownership & Document Management
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Responsible Owner</label>
                    <input
                      type="text"
                      placeholder="e.g. K. R. Ananth (Company Secretary)"
                      value={form.responsibleOwner}
                      onChange={(e) => setForm({ ...form, responsibleOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reviewer / Approver</label>
                    <input
                      type="text"
                      placeholder="e.g. S. Natesan (Director)"
                      value={form.reviewer}
                      onChange={(e) => setForm({ ...form, reviewer: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Registration Conditions / Obligations</label>
                  <textarea
                    rows={2}
                    placeholder="Obligations such as annual turnover updates, MSME filing, employment quotas, or periodic re-certification..."
                    value={form.conditions}
                    onChange={(e) => setForm({ ...form, conditions: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Supporting Documents / Repository Location</label>
                  <input
                    type="text"
                    placeholder="e.g. //sec-share/grc/registrations/2026/UDYAM-TN-18.pdf"
                    value={form.supportingDocsLocation}
                    onChange={(e) => setForm({ ...form, supportingDocsLocation: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 4: Registration Readiness Checklist */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                      4. Registration Readiness Checklist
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

              {/* Section 5: Exceptions & Corrective Action */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    5. Exceptions & Corrective Action
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Issue / Rejection / Registration Gap</label>
                    <textarea
                      rows={2}
                      placeholder="Note any portal rejection reason, KYC discrepancy, or missing technical evidence..."
                      value={form.issueGap}
                      onChange={(e) => setForm({ ...form, issueGap: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Corrective Action Plan</label>
                    <textarea
                      rows={2}
                      placeholder="Remediation steps, document re-submission, or escalation to registering officer..."
                      value={form.correctiveActionPlan}
                      onChange={(e) => setForm({ ...form, correctiveActionPlan: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Action Owner</label>
                    <input
                      type="text"
                      placeholder="Person accountable"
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
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Remarks / Management Review</label>
                    <input
                      type="text"
                      placeholder="Management sign-off notes or audit comments"
                      value={form.remarksReview}
                      onChange={(e) => setForm({ ...form, remarksReview: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Summary & Actions */}
            <div className="space-y-6">
              {/* Section 6: Live Registration Summary Card */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4 sticky top-6">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Shield className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    6. Registration Summary & Actions
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Registration ID</span>
                    <span className="font-mono font-bold text-foreground">{form.registrationRecordId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Registration Name</span>
                    <span className="font-semibold text-foreground text-right max-w-[170px] truncate">
                      {form.registrationName || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Category / Authority</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.registrationCategory} / {form.registeringAuthority || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Applicability</span>
                    <span className="text-foreground text-right">{form.applicability}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Registration Number</span>
                    <span className="font-mono text-foreground">{form.registrationNumber || "Not issued / not entered"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Status / Priority</span>
                    <span className="font-semibold text-foreground">
                      {form.registrationStatus} / {form.priority}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Approval / Expiry</span>
                    <span className="text-foreground">
                      {form.approvalDate || "—"} / {form.expiryDate || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Owner / Reviewer</span>
                    <span className="text-foreground">
                      {form.responsibleOwner || "Unassigned"} / {form.reviewer || "Unassigned"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Checklist</span>
                    <span className="font-bold text-primary">{completedCount}/14 complete</span>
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

                {/* Recommended Master Categories Guide */}
                <div className="text-[11px] text-muted-foreground p-3 rounded-md bg-muted/40 border border-border/50 space-y-1.5">
                  <p className="font-semibold text-foreground">Recommended Master Categories</p>
                  <div className="max-h-48 overflow-y-auto space-y-1 pr-1 text-[10.5px]">
                    {MASTER_CATEGORIES_GUIDE.map((mc) => (
                      <div key={mc.category} className="border-b border-border/30 pb-1">
                        <strong className="text-foreground">{mc.category}:</strong> {mc.examples}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Master Register Table */}
          <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/60">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Statutory Registrations Master Register ({filteredRegister.length})
                </h3>
                <p className="text-xs text-muted-foreground">
                  Official register of corporate, MSME, tax, factory, and intellectual property registrations
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search registrations..."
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
                  {REGISTRATION_CATEGORIES.map((cat) => (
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
                    <th className="py-2.5 px-3">Registration Name</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Authority / Portal</th>
                    <th className="py-2.5 px-3">Registration No.</th>
                    <th className="py-2.5 px-3">Approval Date</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Checklist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {filteredRegister.map((reg) => (
                    <tr key={reg.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-foreground">{reg.registrationRecordId}</td>
                      <td className="py-2.5 px-3 font-medium text-foreground">{reg.registrationName}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{reg.registrationCategory}</td>
                      <td className="py-2.5 px-3 text-foreground">{reg.registeringAuthority}</td>
                      <td className="py-2.5 px-3 font-mono text-muted-foreground">{reg.registrationNumber || "—"}</td>
                      <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">{reg.approvalDate || "—"}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          {reg.registrationStatus}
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
