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
  Globe,
  AlertCircle,
  Briefcase,
  KeyRound,
  Scale,
  Receipt,
  FileSpreadsheet,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/state/state-government/e-tender-management")({
  head: () => ({
    meta: [
      { title: "e-Tender Control Centre · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage electronic tender lifecycle: portal registration, DSC verification, bid preparation, online submission, evaluation, and award tracking.",
      },
    ],
  }),
  component: ETenderManagementPage,
});

const E_TENDER_DOCUMENTS = [
  "Company incorporation certificate and PAN",
  "GST registration evidence, if applicable",
  "Udyam / MSME certificate, if applicable",
  "Active portal vendor registration",
  "Valid DSC and authorised signatory",
  "Tender document and latest corrigenda",
  "Technical compliance matrix",
  "Product datasheets and specifications",
  "Financial bid / BOQ in prescribed format",
  "EMD / tender fee evidence or exemption",
  "Turnover / audited financial statements, if required",
  "Past experience / performance evidence, if required",
  "Declarations and affidavits",
  "Make in India / local content declaration, if applicable",
  "Bid submission acknowledgement",
  "Purchase order, delivery and acceptance evidence, after award",
  "Invoice and payment records, after delivery",
  "Warranty / performance security records, if applicable",
];

const E_TENDER_CONTROLS = [
  "Tender and amendments verified on official portal",
  "Eligibility and qualification conditions reviewed",
  "Pre-bid questions submitted where necessary",
  "Technical and commercial bids independently checked",
  "Bid price and margin approved internally",
  "EMD / fee / exemption requirements verified",
  "DSC tested and authorised signatory confirmed",
  "Submission completed before deadline",
  "Portal acknowledgement and submitted files archived",
  "Evaluation, clarifications and award tracked",
  "Contract terms, delivery, warranty and penalties reviewed",
  "Invoice and payment reconciliation completed",
];

const PORTAL_OPTIONS = [
  "Tamil Nadu e-Procurement",
  "GeM (Government e-Marketplace)",
  "Central Public Procurement Portal (CPPP)",
  "TANGEDCO / TANTRANSCO Portal",
  "State PSU e-Procurement",
  "Other e-Tender Portal",
];

const TENDER_TYPE_OPTIONS = [
  "Open tender",
  "Limited tender",
  "Global tender / ICB",
  "Single tender / proprietary",
  "Expression of Interest (EOI)",
  "Request for Proposal (RFP)",
  "Reverse auction",
];

const CATEGORY_OPTIONS = [
  "EV charging equipment / infrastructure",
  "Power electronics & conversion",
  "Electrical substation / distribution",
  "Energy storage / battery systems",
  "Software & charging management platform",
  "Operation & maintenance services",
  "R&D / prototyping / consultancy",
  "Other goods / works / services",
];

const LIFECYCLE_OPTIONS = [
  "Tender identified",
  "Qualification underway",
  "Bid preparation",
  "Pre-bid query submitted",
  "Internal approval obtained",
  "Bid submitted online",
  "Technical evaluation",
  "Financial evaluation",
  "Awarded / L1",
  "Disqualified / Lost",
  "Tender cancelled / retendered",
];

export function ETenderManagementPage() {
  const initialData = {
    legalEntity: "Magnertia Private Limited",
    eTenderPortal: "Tamil Nadu e-Procurement",
    officialPortalUrl: "",
    tenderTitle: "",
    tenderIdNumber: "",
    procuringDepartment: "",
    buyerAuthority: "",
    tenderType: "Open tender",
    procurementCategory: "EV charging equipment / infrastructure",
    projectLocation: "",
    publicationDate: "",
    preBidMeetingDate: "",
    bidSubmissionDeadline: "",
    bidOpeningDate: "",
    portalRegistrationStatus: "To be verified",
    dscStatus: "To be verified",
    gstin: "",
    udyamNumber: "",
    eligibilityStatus: "Under review",
    internalBidManager: "",
    estimatedTenderValue: "",
    proposedBidValue: "",
    emdAmount: "",
    tenderFee: "",
    performanceSecurity: "",
    bidValidity: "",
    deliveryPeriod: "",
    pricingRiskNotes: "",
    lifecycleStatus: "Tender identified",
    submissionReference: "",
    actualSubmissionDate: "",
    technicalEvaluation: "Not started",
    financialEvaluation: "Not started",
    purchaseOrderNumber: "",
    purchaseOrderDate: "",
    invoiceNumber: "",
    invoiceAmount: "",
    paymentReceived: "",
    paymentDueDate: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [checkedControls, setCheckedControls] = useState<Record<number, boolean>>({});
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const toggleDoc = (index: number) => {
    setCheckedDocs((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleControl = (index: number) => {
    setCheckedControls((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const completedDocsCount = Object.values(checkedDocs).filter(Boolean).length;
  const completedControlsCount = Object.values(checkedControls).filter(Boolean).length;

  const handleReset = () => {
    setFormData(initialData);
    setCheckedDocs({});
    setCheckedControls({});
    toast.info("e-Tender form reset to defaults.");
  };

  const handleCopyJson = () => {
    const payload = {
      formData,
      documentsChecklist: E_TENDER_DOCUMENTS.map((doc, idx) => ({
        document: doc,
        completed: !!checkedDocs[idx],
      })),
      internalControls: E_TENDER_CONTROLS.map((ctrl, idx) => ({
        control: ctrl,
        completed: !!checkedControls[idx],
      })),
      metrics: {
        documentsCompletion: `${completedDocsCount}/${E_TENDER_DOCUMENTS.length}`,
        controlsCompletion: `${completedControlsCount}/${E_TENDER_CONTROLS.length}`,
      },
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("e-Tender record JSON copied to clipboard!");
  };

  const handleLogActivity = () => {
    void savePageState("Log activity", { message: "Activity logged in e-Tender audit log." });
  };

  const emdVal = Number(formData.emdAmount) || 0;
  const feeVal = Number(formData.tenderFee) || 0;
  const totalSecurity = emdVal + feeVal;

  const invVal = Number(formData.invoiceAmount) || 0;
  const payVal = Number(formData.paymentReceived) || 0;
  const outstandingPay = invVal > payVal ? invVal - payVal : 0;

  return (
    <AppShell
      breadcrumb="State Government"
      title="e-Tender Management"
      description="State e-Tenders · Tender document scrutiny, EMD/BG deposits & contract awards"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex flex-col min-h-screen bg-background">
        

        <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Government Affairs</span>
              <span>&rarr;</span>
              <span>Public Procurement</span>
              <span>&rarr;</span>
              <span className="text-foreground font-medium">e-Tender Management</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <Globe className="h-6 w-6 text-primary" />
                  e-Tender Control Centre
                </h1>
                <p className="text-sm text-muted-foreground">
                  Discovery · Qualification · Digital submission · Evaluation · Award
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  {formData.lifecycleStatus}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Public Procurement
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Internal — Confidential
                </span>
              </div>
            </div>
          </div>

          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-primary" />
                <span>e-Tender status</span>
              </div>
              <div className="text-sm font-semibold truncate text-foreground">
                {formData.lifecycleStatus}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <IndianRupee className="h-3.5 w-3.5 text-blue-500" />
                <span>Tender estimate</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.estimatedTenderValue ? `₹ ${Number(formData.estimatedTenderValue).toLocaleString("en-IN")}` : "—"}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-amber-500" />
                <span>Proposed bid</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.proposedBidValue ? `₹ ${Number(formData.proposedBidValue).toLocaleString("en-IN")}` : "—"}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-indigo-500" />
                <span>Tender fee + EMD</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {totalSecurity > 0 ? `₹ ${totalSecurity.toLocaleString("en-IN")}` : "—"}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Receipt className="h-3.5 w-3.5 text-rose-500" />
                <span>Invoice outstanding</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.invoiceAmount ? `₹ ${outstandingPay.toLocaleString("en-IN")}` : "—"}
              </div>
            </div>
          </div>

          {/* Form & Sidebar Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: e-Tender Identification */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Globe className="h-4 w-4 text-primary" />
                  1. e-Tender Identification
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
                    <label className="font-medium text-foreground block mb-1">e-Tender Portal</label>
                    <select
                      value={formData.eTenderPortal}
                      onChange={(e) => setFormData({ ...formData, eTenderPortal: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {PORTAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Official Portal URL</label>
                    <input
                      type="text"
                      value={formData.officialPortalUrl}
                      onChange={(e) => setFormData({ ...formData, officialPortalUrl: e.target.value })}
                      placeholder="e.g., https://tntenders.gov.in"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Tender Title <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.tenderTitle}
                      onChange={(e) => setFormData({ ...formData, tenderTitle: e.target.value })}
                      placeholder="e.g., Supply & Installation of High-Power Wireless EV Charging Systems"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Tender ID / NIT / RFP Number
                    </label>
                    <input
                      type="text"
                      value={formData.tenderIdNumber}
                      onChange={(e) => setFormData({ ...formData, tenderIdNumber: e.target.value })}
                      placeholder="e.g., 2026_TNEB_109283_1"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Procuring Department / Organisation
                    </label>
                    <input
                      type="text"
                      value={formData.procuringDepartment}
                      onChange={(e) => setFormData({ ...formData, procuringDepartment: e.target.value })}
                      placeholder="e.g., Energy Department / TIDCO / TANGEDCO"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Tender Inviting Authority / Buyer
                    </label>
                    <input
                      type="text"
                      value={formData.buyerAuthority}
                      onChange={(e) => setFormData({ ...formData, buyerAuthority: e.target.value })}
                      placeholder="e.g., Chief Engineer (Distribution) / Superintending Engineer"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Tender Type</label>
                    <select
                      value={formData.tenderType}
                      onChange={(e) => setFormData({ ...formData, tenderType: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {TENDER_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Procurement Category</label>
                    <select
                      value={formData.procurementCategory}
                      onChange={(e) => setFormData({ ...formData, procurementCategory: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Delivery / Project Location</label>
                    <input
                      type="text"
                      value={formData.projectLocation}
                      onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                      placeholder="e.g., Chennai, Coimbatore, Namakkal, Tamil Nadu"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Publication Date</label>
                    <input
                      type="date"
                      value={formData.publicationDate}
                      onChange={(e) => setFormData({ ...formData, publicationDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Pre-bid Meeting</label>
                    <input
                      type="date"
                      value={formData.preBidMeetingDate}
                      onChange={(e) => setFormData({ ...formData, preBidMeetingDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Bid Submission Deadline</label>
                    <input
                      type="date"
                      value={formData.bidSubmissionDeadline}
                      onChange={(e) => setFormData({ ...formData, bidSubmissionDeadline: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Bid Opening Date</label>
                    <input
                      type="date"
                      value={formData.bidOpeningDate}
                      onChange={(e) => setFormData({ ...formData, bidOpeningDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Portal Registration & Vendor Qualification */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <UserCheck className="h-4 w-4 text-primary" />
                  2. Portal Registration & Vendor Qualification
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Portal Vendor Registration</label>
                    <select
                      value={formData.portalRegistrationStatus}
                      onChange={(e) => setFormData({ ...formData, portalRegistrationStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="To be verified">To be verified</option>
                      <option value="Registered & active">Registered & active</option>
                      <option value="Profile renewal pending">Profile renewal pending</option>
                      <option value="Registration in progress">Registration in progress</option>
                      <option value="Not registered">Not registered</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Digital Signature Certificate (DSC)</label>
                    <select
                      value={formData.dscStatus}
                      onChange={(e) => setFormData({ ...formData, dscStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="To be verified">To be verified</option>
                      <option value="Valid Class 3 DSC available">Valid Class 3 DSC available</option>
                      <option value="DSC expiring soon">DSC expiring soon</option>
                      <option value="DSC renewal pending">DSC renewal pending</option>
                      <option value="Not available">Not available</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">GSTIN</label>
                    <input
                      type="text"
                      value={formData.gstin}
                      onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                      placeholder="33AAAAA0000A1Z5"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Udyam / MSME Number</label>
                    <input
                      type="text"
                      value={formData.udyamNumber}
                      onChange={(e) => setFormData({ ...formData, udyamNumber: e.target.value })}
                      placeholder="UDYAM-TN-00-0000000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Technical / Commercial Eligibility</label>
                    <select
                      value={formData.eligibilityStatus}
                      onChange={(e) => setFormData({ ...formData, eligibilityStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Under review">Under review</option>
                      <option value="Eligible — criteria met">Eligible — criteria met</option>
                      <option value="Conditionally eligible">Conditionally eligible</option>
                      <option value="Disqualified">Disqualified</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Internal Bid Manager</label>
                    <input
                      type="text"
                      value={formData.internalBidManager}
                      onChange={(e) => setFormData({ ...formData, internalBidManager: e.target.value })}
                      placeholder="e.g., Head of Business Development / Bid Manager"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Bid Commercials & Security */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <IndianRupee className="h-4 w-4 text-primary" />
                  3. Bid Commercials & Security
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Estimated Tender Value (₹)</label>
                    <input
                      type="number"
                      value={formData.estimatedTenderValue}
                      onChange={(e) => setFormData({ ...formData, estimatedTenderValue: e.target.value })}
                      placeholder="e.g., 7500000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Proposed Bid Value (₹)</label>
                    <input
                      type="number"
                      value={formData.proposedBidValue}
                      onChange={(e) => setFormData({ ...formData, proposedBidValue: e.target.value })}
                      placeholder="e.g., 7150000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">EMD / Bid Security (₹)</label>
                    <input
                      type="number"
                      value={formData.emdAmount}
                      onChange={(e) => setFormData({ ...formData, emdAmount: e.target.value })}
                      placeholder="e.g., 150000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Tender Fee (₹)</label>
                    <input
                      type="number"
                      value={formData.tenderFee}
                      onChange={(e) => setFormData({ ...formData, tenderFee: e.target.value })}
                      placeholder="e.g., 11800"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Performance Security / Guarantee (₹)</label>
                    <input
                      type="number"
                      value={formData.performanceSecurity}
                      onChange={(e) => setFormData({ ...formData, performanceSecurity: e.target.value })}
                      placeholder="e.g., 350000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Bid Validity</label>
                    <input
                      type="text"
                      value={formData.bidValidity}
                      onChange={(e) => setFormData({ ...formData, bidValidity: e.target.value })}
                      placeholder="e.g., 120 days from bid opening"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Delivery Period</label>
                    <input
                      type="text"
                      value={formData.deliveryPeriod}
                      onChange={(e) => setFormData({ ...formData, deliveryPeriod: e.target.value })}
                      placeholder="e.g., 180 days from LOA / PO"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Pricing / Risk Notes</label>
                    <textarea
                      rows={2}
                      value={formData.pricingRiskNotes}
                      onChange={(e) => setFormData({ ...formData, pricingRiskNotes: e.target.value })}
                      placeholder="Margin analysis, foreign exchange exposure, freight, price variation clause..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Bid Submission & Evaluation */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <FileCheck2 className="h-4 w-4 text-primary" />
                  4. Bid Submission & Evaluation
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">e-Tender Lifecycle Status</label>
                    <select
                      value={formData.lifecycleStatus}
                      onChange={(e) => setFormData({ ...formData, lifecycleStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {LIFECYCLE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Bid Submission Reference / Acknowledgement
                    </label>
                    <input
                      type="text"
                      value={formData.submissionReference}
                      onChange={(e) => setFormData({ ...formData, submissionReference: e.target.value })}
                      placeholder="e.g., TN-EPROC-2026-ACK-99482"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Actual Submission Date</label>
                    <input
                      type="date"
                      value={formData.actualSubmissionDate}
                      onChange={(e) => setFormData({ ...formData, actualSubmissionDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Technical Evaluation</label>
                    <select
                      value={formData.technicalEvaluation}
                      onChange={(e) => setFormData({ ...formData, technicalEvaluation: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Not started">Not started</option>
                      <option value="Under review">Under review</option>
                      <option value="Technically qualified">Technically qualified</option>
                      <option value="Clarification requested">Clarification requested</option>
                      <option value="Disqualified">Disqualified</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Financial Evaluation</label>
                    <select
                      value={formData.financialEvaluation}
                      onChange={(e) => setFormData({ ...formData, financialEvaluation: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Not started">Not started</option>
                      <option value="Under review">Under review</option>
                      <option value="Declared L1">Declared L1</option>
                      <option value="Declared L2 / Non-L1">Declared L2 / Non-L1</option>
                      <option value="Negotiation underway">Negotiation underway</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 5: Award, Contract & Payment */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Briefcase className="h-4 w-4 text-primary" />
                  5. Award, Contract & Payment
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Purchase Order Number</label>
                    <input
                      type="text"
                      value={formData.purchaseOrderNumber}
                      onChange={(e) => setFormData({ ...formData, purchaseOrderNumber: e.target.value })}
                      placeholder="e.g., PO/2026/TND/9842"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Purchase Order Date</label>
                    <input
                      type="date"
                      value={formData.purchaseOrderDate}
                      onChange={(e) => setFormData({ ...formData, purchaseOrderDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Invoice Number</label>
                    <input
                      type="text"
                      value={formData.invoiceNumber}
                      onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                      placeholder="e.g., INV-2026-0088"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Invoice Amount (₹)</label>
                    <input
                      type="number"
                      value={formData.invoiceAmount}
                      onChange={(e) => setFormData({ ...formData, invoiceAmount: e.target.value })}
                      placeholder="e.g., 7150000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Payment Received (₹)</label>
                    <input
                      type="number"
                      value={formData.paymentReceived}
                      onChange={(e) => setFormData({ ...formData, paymentReceived: e.target.value })}
                      placeholder="e.g., 6435000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Payment Due Date</label>
                    <input
                      type="date"
                      value={formData.paymentDueDate}
                      onChange={(e) => setFormData({ ...formData, paymentDueDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 6: e-Tender Document Checklist */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    6. e-Tender Document Checklist
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {completedDocsCount} / {E_TENDER_DOCUMENTS.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {E_TENDER_DOCUMENTS.map((doc, idx) => {
                    const isChecked = !!checkedDocs[idx];
                    return (
                      <button
                        key={doc}
                        type="button"
                        onClick={() => toggleDoc(idx)}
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
                        <span className="leading-snug">{doc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 7: e-Tender Internal Control Checklist */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    7. e-Tender Internal Control Checklist
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {completedControlsCount} / {E_TENDER_CONTROLS.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {E_TENDER_CONTROLS.map((ctrl, idx) => {
                    const isChecked = !!checkedControls[idx];
                    return (
                      <button
                        key={ctrl}
                        type="button"
                        onClick={() => toggleControl(idx)}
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
                        <span className="leading-snug">{ctrl}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar / Section 8: Record Summary & Actions */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4 sticky top-6">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary" />
                  8. Record Summary & Actions
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Company</span>
                    <span className="font-medium text-foreground text-right">{formData.legalEntity}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Portal</span>
                    <span className="font-medium text-foreground text-right">{formData.eTenderPortal}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Tender / ID</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.tenderTitle || "Not entered"} / {formData.tenderIdNumber || "Not assigned"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Department</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.procuringDepartment || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Deadline</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.bidSubmissionDeadline || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Status</span>
                    <span className="font-medium text-foreground text-right">{formData.lifecycleStatus}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Eligibility</span>
                    <span className="font-medium text-foreground text-right">{formData.eligibilityStatus}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Bid amount</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.proposedBidValue ? `₹ ${Number(formData.proposedBidValue).toLocaleString("en-IN")}` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">EMD / tender fee</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.emdAmount ? `₹ ${Number(formData.emdAmount).toLocaleString("en-IN")}` : "—"} /{" "}
                      {formData.tenderFee ? `₹ ${Number(formData.tenderFee).toLocaleString("en-IN")}` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">PO reference</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.purchaseOrderNumber || "Not awarded"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Invoice outstanding</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.invoiceAmount ? `₹ ${outstandingPay.toLocaleString("en-IN")}` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Readiness</span>
                    <span className="font-medium text-foreground text-right">
                      {completedDocsCount}/{E_TENDER_DOCUMENTS.length} documents · {completedControlsCount}/{E_TENDER_CONTROLS.length} controls
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-secondary text-secondary-foreground text-xs font-medium hover:bg-secondary/80 transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview Record
                  </button>

                  <button
                    type="button"
                    onClick={handleLogActivity}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-foreground text-xs font-medium hover:bg-muted transition-colors"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Log Activity
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-muted-foreground text-xs font-medium hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>

                {/* Preview Drawer / Modal */}
                {isPreviewOpen && (
                  <div className="p-3 bg-muted/60 rounded-lg border text-xs space-y-2">
                    <div className="font-semibold text-foreground flex items-center justify-between">
                      <span>e-Tender Record Preview</span>
                      <button
                        type="button"
                        onClick={() => setIsPreviewOpen(false)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        &times;
                      </button>
                    </div>
                    <pre className="max-h-48 overflow-y-auto text-[11px] bg-background p-2 rounded border">
                      {JSON.stringify({ formData, completedDocsCount, completedControlsCount }, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                  <div className="font-semibold flex items-center gap-1.5 mb-1">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    Prototype Notice
                  </div>
                  Prototype disclaimer: this form does not log in to a procurement portal, digitally sign bids, submit tenders, or save data to a permanent ERP database. Validate all tender conditions and dates against the official tender notice.
                </div>

                {/* Recommended e-Tender Process */}
                <div className="p-3 bg-card border rounded-lg text-xs space-y-2">
                  <h4 className="font-semibold text-foreground text-xs">Recommended e-tender process</h4>
                  <div className="space-y-1.5 text-[11px] text-muted-foreground">
                    <div>
                      <span className="font-medium text-foreground">1. Discover & qualify:</span> Identify relevant tenders, check eligibility, and maintain a calendar of deadlines and pre-bid meetings.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">2. Prepare & approve:</span> Complete technical compliance, commercial pricing, security requirements and internal sign-off.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">3. Submit & evaluate:</span> Record acknowledgements, technical evaluation, financial evaluation, clarifications and award decisions.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">4. Execute & close:</span> Track purchase orders, delivery acceptance, invoices, payment collection, warranty and contract closure.
                    </div>
                  </div>
                </div>

                {/* Suggested Next Form */}
                <div className="p-3 rounded-lg border border-primary/20 bg-primary/5 text-xs space-y-1">
                  <span className="text-[11px] text-muted-foreground">Suggested next module:</span>
                  <div className="font-medium text-foreground flex items-center gap-1 text-primary">
                    <span>e-Tender Bid Evaluation & Comparative Statement</span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Technical compliance scoring, commercial comparison, bid ranking, approval notes, and award recommendation.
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
