import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  RotateCcw,
  ShieldCheck,
  Building,
  ArrowRight,
  FileCheck2,
  Tag,
  IndianRupee,
  UserCheck,
  AlertCircle,
  Award,
  AlertTriangle,
  Scale,
  ListCheck,
  Briefcase,
  FileSpreadsheet,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";

import { cn } from "@/lib/utils";
import { savePageState, savePageForm } from "@/lib/pageActions";

export const Route = createFileRoute("/state/state-government/license-permit-management")({
  head: () => ({
    meta: [
      { title: "License Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage statutory licences, factory permits, environmental approvals, product certifications, renewal tracking, and compliance evidence.",
      },
    ],
  }),
  component: LicenseManagementPage,
});

const READINESS_CHECKLIST = [
  "License requirement and applicability verified",
  "Correct legal entity and site identified",
  "Issuing authority and official procedure verified",
  "Application form and supporting information completed",
  "Required internal approvals obtained",
  "Required technical reports / drawings collected",
  "Applicable fee confirmed and payment evidence retained",
  "Application submitted and acknowledgement retained",
  "Issued licence checked for name, scope and conditions",
  "Validity and renewal dates recorded",
  "Renewal reminder owner assigned",
  "Conditions and display obligations communicated",
  "Inspection schedule / reports recorded where required",
  "Licence documents stored with controlled access",
  "Renewal / variation / surrender history updated",
  "Final reviewer approval documented",
];

const LICENSE_TYPES = [
  "Business Registration",
  "Factory & Workplace Licence",
  "Pollution Control & Environmental Approval",
  "Fire Safety / Fire NOC",
  "Municipal Trade Licence",
  "Electricity / Power Substation Permission",
  "Explosives / Hazardous Storage Licence",
  "Product Safety & Testing Certification",
  "Wireless & Telecommunications Certification",
  "Import / Export Code (IEC)",
  "Software & IP Licence",
  "Other Statutory Permit",
];

const APPLICABILITY_OPTIONS = [
  "Applicable — verified",
  "To be verified",
  "Not applicable — rationale documented",
  "Professional / regulatory review required",
];

const RENEWAL_FREQUENCIES = [
  "As prescribed",
  "Annual",
  "Every 2 Years",
  "Every 3 Years",
  "Every 5 Years",
  "One-time / Lifetime",
  "Event-based",
];

const LICENSE_STATUS_OPTIONS = [
  "Not started",
  "Application drafted",
  "Submitted to authority",
  "Inspection pending",
  "Active / Issued",
  "Renewal in progress",
  "Expiring within 30 days",
  "Expired / Overdue",
  "Suspended / Surrendered",
  "Closed",
];

export function LicenseManagementPage() {
  const initialData = {
    legalEntity: "Magnertia Private Limited",
    licenseRecordId: "LIC-2026-0001",
    licenseType: "Business Registration",
    licenseName: "",
    issuingAuthority: "",
    jurisdiction: "Tamil Nadu",
    operatingSite: "Namakkal Headquarters",
    applicability: "To be verified",
    issuedLicenseNumber: "",
    acknowledgementNumber: "",
    applicationDate: "",
    issueDate: "",
    expiryDate: "",
    plannedRenewalDate: "",
    renewalFrequency: "As prescribed",
    licenseStatus: "Not started",
    renewalPriority: "Medium",
    licenseOwner: "",
    renewalCoordinator: "",
    reviewerApprover: "",
    conditionsRestrictions: "",
    documentLocation: "",
    applicationFee: "",
    inspectionStatus: "Not scheduled",
    gapExceptionRisk: "",
    correctiveActionPlan: "",
    actionNotes: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const toggleItem = (index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const percentage = Math.round((completedCount / READINESS_CHECKLIST.length) * 100);

  const handleReset = () => {
    setFormData(initialData);
    setCheckedItems({});
    toast.info("License register form reset to defaults.");
  };

  const handleCopyJson = () => {
    const payload = {
      formData,
      readinessChecklist: READINESS_CHECKLIST.map((item, idx) => ({
        item,
        verified: !!checkedItems[idx],
      })),
      metrics: {
        readinessCount: `${completedCount}/${READINESS_CHECKLIST.length}`,
        percentage: `${percentage}%`,
      },
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("License record JSON copied to clipboard!");
  };

  const handleLogActivity = () => {
    void savePageState("Log activity", { message: "Activity logged in license audit history." });
  };

  const handleAddToRegister = () => {
    savePageForm("Add to Register");
  };

  const handleCopyRegister = () => {
    const text = Array.from(document.querySelectorAll<HTMLTableRowElement>("main table tr"))
      .map((tr) => Array.from(tr.cells).map((c) => c.innerText.trim()).join("\t"))
      .join("\n");
    if (!text.trim()) return void toast.info("There is no register table on this page to copy yet.");
    void navigator.clipboard
      ?.writeText(text)
      .then(() => toast.success("Register copied to the clipboard."), () => toast.error("Couldn't copy the register."));
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="License & Permit Management"
      description="License & Permit Portfolio · Operational permits, renewal dates & compliance files"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex flex-col min-h-screen bg-background">
        

        <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Governance, Risk & Compliance</span>
              <span>&rarr;</span>
              <span>License & Permit Management</span>
              <span>&rarr;</span>
              <span className="text-foreground font-medium">Registration, Renewal, Inspection & Closure</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <Award className="h-6 w-6 text-primary" />
                  License Register
                </h1>
                <p className="text-sm text-muted-foreground">
                  Register · Track · Renew · Verify · Close
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  {formData.licenseStatus}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Priority: {formData.renewalPriority}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  GRC
                </span>
              </div>
            </div>
          </div>

          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-primary" />
                <span>License ID</span>
              </div>
              <div className="text-sm font-semibold truncate text-foreground">
                {formData.licenseRecordId}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
                <span>License status</span>
              </div>
              <div className="text-sm font-semibold truncate text-foreground">
                {formData.licenseStatus}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <FileCheck2 className="h-3.5 w-3.5 text-emerald-500" />
                <span>Renewal readiness</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {completedCount} / {READINESS_CHECKLIST.length} ({percentage}%)
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                <span>Expiry tracking</span>
              </div>
              <div className="text-sm font-semibold text-foreground truncate">
                {formData.expiryDate ? formData.expiryDate : "Not set"}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
                <span>Priority</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.renewalPriority}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-muted-foreground bg-muted/40 p-2.5 rounded-lg border">
            Expiry is calculated from the date entered. It is a tracking indicator, not confirmation of legal validity or a statutory renewal deadline.
          </div>

          {/* Form & Sidebar Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: License Identification */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Award className="h-4 w-4 text-primary" />
                  1. License Identification
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Legal Entity <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.legalEntity}
                      onChange={(e) => setFormData({ ...formData, legalEntity: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      License Record ID <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.licenseRecordId}
                      onChange={(e) => setFormData({ ...formData, licenseRecordId: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">License Type</label>
                    <select
                      value={formData.licenseType}
                      onChange={(e) => setFormData({ ...formData, licenseType: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {LICENSE_TYPES.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      License / Permit / Registration Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.licenseName}
                      onChange={(e) => setFormData({ ...formData, licenseName: e.target.value })}
                      placeholder="e.g., Factory Licence under Factories Act / TNPCB CTE / Fire NOC"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Issuing Authority</label>
                    <input
                      type="text"
                      value={formData.issuingAuthority}
                      onChange={(e) => setFormData({ ...formData, issuingAuthority: e.target.value })}
                      placeholder="e.g., Directorate of Industrial Safety & Health / TNPCB"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Jurisdiction</label>
                    <select
                      value={formData.jurisdiction}
                      onChange={(e) => setFormData({ ...formData, jurisdiction: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Central Government">Central Government</option>
                      <option value="Local Municipality">Local Municipality</option>
                      <option value="District Collectorate">District Collectorate</option>
                      <option value="International / Foreign Authority">International / Foreign Authority</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Operating Site</label>
                    <select
                      value={formData.operatingSite}
                      onChange={(e) => setFormData({ ...formData, operatingSite: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Namakkal Headquarters">Namakkal Headquarters</option>
                      <option value="Coimbatore R&D Centre">Coimbatore R&D Centre</option>
                      <option value="Chennai Facility">Chennai Facility</option>
                      <option value="All Locations">All Locations</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Applicability Assessment</label>
                    <select
                      value={formData.applicability}
                      onChange={(e) => setFormData({ ...formData, applicability: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {APPLICABILITY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: License Details & Validity */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  2. License Details & Validity
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Issued License / Certificate Number</label>
                    <input
                      type="text"
                      value={formData.issuedLicenseNumber}
                      onChange={(e) => setFormData({ ...formData, issuedLicenseNumber: e.target.value })}
                      placeholder="e.g., DISH/LIC/2026/TN/9941"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Application / Acknowledgement Number</label>
                    <input
                      type="text"
                      value={formData.acknowledgementNumber}
                      onChange={(e) => setFormData({ ...formData, acknowledgementNumber: e.target.value })}
                      placeholder="e.g., APP-2026-TN-0482"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Application Date</label>
                    <input
                      type="date"
                      value={formData.applicationDate}
                      onChange={(e) => setFormData({ ...formData, applicationDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Issue / Effective Date</label>
                    <input
                      type="date"
                      value={formData.issueDate}
                      onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Expiry Date</label>
                    <input
                      type="date"
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Planned Renewal Submission Date</label>
                    <input
                      type="date"
                      value={formData.plannedRenewalDate}
                      onChange={(e) => setFormData({ ...formData, plannedRenewalDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Renewal Frequency</label>
                    <select
                      value={formData.renewalFrequency}
                      onChange={(e) => setFormData({ ...formData, renewalFrequency: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {RENEWAL_FREQUENCIES.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">License Status</label>
                    <select
                      value={formData.licenseStatus}
                      onChange={(e) => setFormData({ ...formData, licenseStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {LICENSE_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Renewal Priority</label>
                    <select
                      value={formData.renewalPriority}
                      onChange={(e) => setFormData({ ...formData, renewalPriority: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Ownership & Renewal Workflow */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <UserCheck className="h-4 w-4 text-primary" />
                  3. Ownership & Renewal Workflow
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">License Owner</label>
                    <input
                      type="text"
                      value={formData.licenseOwner}
                      onChange={(e) => setFormData({ ...formData, licenseOwner: e.target.value })}
                      placeholder="e.g., Compliance Manager / Plant Head"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Renewal Coordinator</label>
                    <input
                      type="text"
                      value={formData.renewalCoordinator}
                      onChange={(e) => setFormData({ ...formData, renewalCoordinator: e.target.value })}
                      placeholder="e.g., Regulatory Affairs Specialist / EHS Lead"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Reviewer / Approver</label>
                    <input
                      type="text"
                      value={formData.reviewerApprover}
                      onChange={(e) => setFormData({ ...formData, reviewerApprover: e.target.value })}
                      placeholder="e.g., Legal Counsel / VP Operations"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Application / Renewal Fee (₹)</label>
                    <input
                      type="number"
                      value={formData.applicationFee}
                      onChange={(e) => setFormData({ ...formData, applicationFee: e.target.value })}
                      placeholder="e.g., 25000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">License Document / Evidence Location</label>
                    <input
                      type="text"
                      value={formData.documentLocation}
                      onChange={(e) => setFormData({ ...formData, documentLocation: e.target.value })}
                      placeholder="e.g., SharePoint / GRC Document Repository / Legal Locker A-12"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Inspection / Verification Status</label>
                    <select
                      value={formData.inspectionStatus}
                      onChange={(e) => setFormData({ ...formData, inspectionStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Not scheduled">Not scheduled</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed — Satisfactory">Completed — Satisfactory</option>
                      <option value="Deficiency noted — action required">Deficiency noted — action required</option>
                      <option value="Waived">Waived</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">
                      Conditions, Restrictions & Required Actions
                    </label>
                    <textarea
                      rows={2}
                      value={formData.conditionsRestrictions}
                      onChange={(e) => setFormData({ ...formData, conditionsRestrictions: e.target.value })}
                      placeholder="Enter special conditions, operating restrictions, display obligations, and annual return requirements..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: License Readiness Checklist */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <div>
                    <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                      <ListCheck className="h-4 w-4 text-primary" />
                      4. License Readiness Checklist
                    </h2>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Tick each item after verification. These are workflow controls, not a substitute for authority-specific requirements.
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary shrink-0 ml-2">
                    {completedCount} / {READINESS_CHECKLIST.length} ({percentage}%)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {READINESS_CHECKLIST.map((item, idx) => {
                    const isChecked = !!checkedItems[idx];
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleItem(idx)}
                        className={cn(
                          "flex items-start gap-2.5 p-2 rounded-lg text-left text-xs transition-colors border",
                          isChecked
                            ? "bg-primary/5 border-primary/30 text-foreground"
                            : "bg-background border-border/60 text-muted-foreground hover:bg-muted/50"
                        )}
                      >
                        <div
                          className={cn(
                            "h-4 w-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors",
                            isChecked
                              ? "bg-primary border-primary text-primary-foreground"
                              : "border-muted-foreground/40 bg-background"
                          )}
                        >
                          {isChecked && <CheckCircle2 className="h-3 w-3" />}
                        </div>
                        <span className="leading-snug">{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 5: Exceptions & Corrective Actions */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <AlertTriangle className="h-4 w-4 text-primary" />
                  5. Exceptions & Corrective Actions
                </h2>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Gap / Exception / Renewal Risk</label>
                    <textarea
                      rows={2}
                      value={formData.gapExceptionRisk}
                      onChange={(e) => setFormData({ ...formData, gapExceptionRisk: e.target.value })}
                      placeholder="Identify potential non-compliance, regulatory gap, missed renewal deadline, or condition breach..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Corrective Action Plan</label>
                    <textarea
                      rows={2}
                      value={formData.correctiveActionPlan}
                      onChange={(e) => setFormData({ ...formData, correctiveActionPlan: e.target.value })}
                      placeholder="Outline corrective steps, escalation to authority, mitigation plan, and timeline..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Action / Escalation Notes</label>
                    <textarea
                      rows={2}
                      value={formData.actionNotes}
                      onChange={(e) => setFormData({ ...formData, actionNotes: e.target.value })}
                      placeholder="Executive notes, legal advice, or senior management briefings..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar / Section 6: Live License Summary */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4 sticky top-6">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Award className="h-4 w-4 text-primary" />
                  6. Live License Summary
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Legal entity</span>
                    <span className="font-medium text-foreground text-right">{formData.legalEntity}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">License ID</span>
                    <span className="font-medium text-foreground text-right">{formData.licenseRecordId}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">License name</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.licenseName || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Category</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.licenseType}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Authority</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.issuingAuthority || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Site</span>
                    <span className="font-medium text-foreground text-right">{formData.operatingSite}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Applicability</span>
                    <span className="font-medium text-foreground text-right">{formData.applicability}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">License number</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.issuedLicenseNumber || "Pending / not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Issue / expiry</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.issueDate || "—"} / {formData.expiryDate || "—"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Renewal submission</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.plannedRenewalDate || "Not scheduled"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Owner / coordinator</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.licenseOwner || "Unassigned"} / {formData.renewalCoordinator || "Unassigned"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Status / priority</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.licenseStatus} / {formData.renewalPriority}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Readiness</span>
                    <span className="font-medium text-foreground text-right">
                      {completedCount}/{READINESS_CHECKLIST.length} ({percentage}%)
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-md bg-secondary text-secondary-foreground text-xs font-medium hover:bg-secondary/80 transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                    className="flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview
                  </button>

                  <button
                    type="button"
                    onClick={handleLogActivity}
                    className="flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-md border text-foreground text-xs font-medium hover:bg-muted transition-colors"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Log Activity
                  </button>

                  <button
                    type="button"
                    onClick={handleAddToRegister}
                    className="flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-md border border-primary/30 text-primary text-xs font-medium hover:bg-primary/5 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Register
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyRegister}
                    className="flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-md border text-foreground text-xs font-medium hover:bg-muted transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Register
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-md border text-muted-foreground text-xs font-medium hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>

                {/* Preview Drawer / Modal */}
                {isPreviewOpen && (
                  <div className="p-3 bg-muted/60 rounded-lg border text-xs space-y-2">
                    <div className="font-semibold text-foreground flex items-center justify-between">
                      <span>License Record Preview</span>
                      <button
                        type="button"
                        onClick={() => setIsPreviewOpen(false)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        &times;
                      </button>
                    </div>
                    <pre className="max-h-48 overflow-y-auto text-[11px] bg-background p-2 rounded border">
                      {JSON.stringify({ formData, completedCount, percentage }, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                  <div className="font-semibold flex items-center gap-1.5 mb-1">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    Prototype Notice
                  </div>
                  Prototype only: the form does not submit applications, contact authorities, create actual renewals, or persist data to a production ERP. Exported JSON can be used for later integration.
                </div>

                {/* Recommended License Register Structure */}
                <div className="p-3 bg-card border rounded-lg text-xs space-y-2">
                  <h4 className="font-semibold text-foreground text-xs">Recommended license register structure</h4>
                  <div className="space-y-1 text-[11px] text-muted-foreground divide-y">
                    <div className="pt-1">
                      <span className="font-medium text-foreground">License master:</span> Unique ID, license type, legal entity, authority, site.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Applicability:</span> Applicable / not applicable / verification pending, with rationale.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Validity management:</span> Issue date, expiry date, renewal submission date.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Ownership:</span> Responsible owner, coordinator, reviewer.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Document management:</span> Certificate, application acknowledgement, supporting reports.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Renewal workflow:</span> Reminders, submission, approval, renewal history.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Risk & exceptions:</span> Expiry risk, non-compliance, corrective actions.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Audit trail:</span> Status changes, approvals, evidence and activity records.
                    </div>
                  </div>
                </div>

                {/* Suggested Next Form */}
                <div className="p-3 rounded-lg border border-primary/20 bg-primary/5 text-xs space-y-1">
                  <span className="text-[11px] text-muted-foreground">Recommended next module:</span>
                  <div className="font-medium text-foreground flex items-center gap-1 text-primary">
                    <span>License Renewal Calendar & Expiry Alert Management</span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Automated 90/60/30-day expiry notifications, statutory escalation matrix, and renewal submission tracking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
