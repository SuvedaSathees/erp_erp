import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Briefcase,
  Building2,
  FileText,
  Calendar,
  Clock,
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
  Eye,
  Send,
  Users,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/professionals/professional-firms/professional-firms")({
  head: () => ({
    meta: [
      { title: "Professionals Firms Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, classify, evaluate, onboard and manage external professional firms (CA, CS, Law, Cost Accountant, IPR, Architecture, Engineering, Audit, Valuation) for Magnertia Private Limited.",
      },
    ],
  }),
  component: ProfessionalFirmsPage,
});

const CHECKLIST_ITEMS = [
  "Firm identity and address verified",
  "Professional registration / licence verified",
  "Membership and credentials verified",
  "PAN / GST details checked where applicable",
  "Experience and service portfolio reviewed",
  "References / past assignments checked",
  "Fee proposal and scope reviewed",
  "NDA / engagement terms reviewed",
];

const PROFESSIONAL_CATEGORIES = [
  "Chartered Accountant (CA) Firm",
  "Company Secretary (CS) Firm",
  "Advocate / Law Firm",
  "Cost & Management Accountant (CMA) Firm",
  "IPR & Patent Attorney Firm",
  "Architectural & Structural Consultancy",
  "Engineering & Technical Design Consultancy",
  "Statutory & Internal Audit Firm",
  "Registered Valuer & Transaction Advisory",
];

const SUGGESTED_SUBMODULES = [
  { name: "Firm Master", purpose: "Central professional firm database" },
  { name: "Professional Directory", purpose: "Individual CA, CS, lawyer, architect, engineer, auditor, etc." },
  { name: "Registration & Credentials", purpose: "Licence, membership and registration tracking" },
  { name: "Service Catalogue", purpose: "Services, specialisations and deliverables" },
  { name: "Due Diligence", purpose: "Credential, reference and compliance verification" },
  { name: "Empanelment", purpose: "Approved professional firm panel" },
  { name: "RFQ & Proposal Management", purpose: "Fee quotations and proposal comparison" },
  { name: "Engagement Management", purpose: "Scope, work orders, retainers and contracts" },
  { name: "Invoice & Payment Tracking", purpose: "Professional fees, bills and payment status" },
  { name: "Performance Evaluation", purpose: "Quality, turnaround time and service rating" },
  { name: "Renewal & Expiry Alerts", purpose: "Contract, licence and credential renewal tracking" },
  { name: "Document Repository", purpose: "Agreements, certificates, reports and deliverables" },
];

export function ProfessionalFirmsPage() {
  const initialForm = {
    firmName: "",
    category: "Chartered Accountant (CA) Firm",
    specialisation: "Corporate Taxation, Statutory Audit, Transfer Pricing",
    legalName: "",
    structure: "Partnership",
    country: "India",
    state: "Tamil Nadu",
    city: "Chennai",
    address: "Anna Salai, Teynampet, Chennai - 600018",
    contactPerson: "",
    designation: "Senior Managing Partner",
    phone: "+91 ",
    email: "",
    website: "",
    regNumber: "",
    membershipNumber: "ICAI Reg No. 008941S",
    pan: "",
    gstin: "",
    yearsInPractice: "18",
    servicesOffered: "Statutory Audit, ROC Compliance, Section 80IAC Startup Tax Holiday filing, Transfer Pricing Study.",
    industryExp: "EV, DeepTech Startups, Precision Manufacturing, Infrastructure.",
    engagementType: "Retainer",
    indicativeFee: "₹ 6,00,000 / year",
    currency: "INR",
    startDate: "",
    endDate: "",
    firmStatus: "Prospect",
    rating: "Not Rated",
    internalOwner: "CFO / Finance Controller",
    priority: "Medium" as "Low" | "Medium" | "High",
    confidentiality: "NDA Required",
    notes: "Shortlisted for FY 2026-27 statutory audit and startup DPIIT tax exemption compliance.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<any[]>([]);

  const verifiedCount = Object.values(checkedItems).filter(Boolean).length;

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleAddToRegister = () => {
    if (!form.firmName.trim()) {
      toast.error("Please enter Firm Name before adding to register.");
      return;
    }
    const newEntry = {
      ...form,
      id: `PF-2026-${String(register.length + 1).padStart(3, "0")}`,
      verifiedCount,
      timestamp: new Date().toISOString(),
    };
    setRegister((prev) => [newEntry, ...prev]);
    toast.success(`${form.firmName} added to session register!`);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, checklist: checkedItems }, null, 2));
    toast.success("Firm record copied to clipboard as JSON!");
  };

  const handleCopyRegister = () => {
    if (register.length === 0) {
      toast.error("No records in register to copy.");
      return;
    }
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success(`Copied all ${register.length} register entries to clipboard!`);
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    toast.info("Form reset to defaults.");
  };

  return (
    <AppShell
      title="Professionals Firms Management"
      breadcrumb="Professionals > Professionals Firms"
      description="A centralized ERP form to register, classify, evaluate, onboard and manage external professional firms engaged by Magnertia Private Limited."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Form Column (8 of 12) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Firm Registration & Profile</h3>
                    <p className="text-xs text-muted-foreground">Create a master record for professional service providers and advisory firms.</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  ERP Form
                </span>
              </div>

              {/* 1. Firm Identity */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">1. Firm Identity</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground">Firm / Organisation Name<RequiredMark /></label>
                    <input
                      type="text"
                      placeholder="Enter professional firm name"
                      value={form.firmName}
                      onChange={(e) => setForm({ ...form, firmName: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Professional Category<RequiredMark /></label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      {PROFESSIONAL_CATEGORIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Organisation Structure</label>
                    <select
                      value={form.structure}
                      onChange={(e) => setForm({ ...form, structure: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      <option>Partnership</option>
                      <option>Limited Liability Partnership (LLP)</option>
                      <option>Sole Proprietorship</option>
                      <option>Private Limited Company</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground">Specialisation / Practice Area</label>
                    <input
                      type="text"
                      value={form.specialisation}
                      onChange={(e) => setForm({ ...form, specialisation: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Address & Contact Details */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">2. Address & Contact Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Country</label>
                    <input
                      type="text"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">State</label>
                    <input
                      type="text"
                      value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">City / District</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="text-xs font-medium text-muted-foreground">Office Address</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Primary Contact Person</label>
                    <input
                      type="text"
                      placeholder="Partner / Principal"
                      value={form.contactPerson}
                      onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Mobile / Phone</label>
                    <input
                      type="text"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Email Address</label>
                    <input
                      type="email"
                      placeholder="official@firm.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Professional Registration & Compliance */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">3. Professional Registration & Compliance</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Membership / Licence No.</label>
                    <input
                      type="text"
                      value={form.membershipNumber}
                      onChange={(e) => setForm({ ...form, membershipNumber: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">PAN</label>
                    <input
                      type="text"
                      placeholder="e.g. AABFR8912C"
                      value={form.pan}
                      onChange={(e) => setForm({ ...form, pan: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg uppercase"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">GSTIN</label>
                    <input
                      type="text"
                      placeholder="33AABFR8912C1Z2"
                      value={form.gstin}
                      onChange={(e) => setForm({ ...form, gstin: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg uppercase"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Services & Commercial Details */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">4. Commercial & Engagement Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Engagement Type</label>
                    <select
                      value={form.engagementType}
                      onChange={(e) => setForm({ ...form, engagementType: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      <option>Retainer</option>
                      <option>Project-Based Fee</option>
                      <option>Time & Material</option>
                      <option>Ad-hoc Advisory</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Indicative Fee / Contract Value</label>
                    <input
                      type="text"
                      value={form.indicativeFee}
                      onChange={(e) => setForm({ ...form, indicativeFee: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground">Services Offered</label>
                    <textarea
                      rows={2}
                      value={form.servicesOffered}
                      onChange={(e) => setForm({ ...form, servicesOffered: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 5. Evaluation & Relationship */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">5. Vendor Evaluation & Relationship</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Firm Status</label>
                    <select
                      value={form.firmStatus}
                      onChange={(e) => setForm({ ...form, firmStatus: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      <option>Prospect</option>
                      <option>Due Diligence In Progress</option>
                      <option>Approved / Empaneled</option>
                      <option>Active Retainer</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Confidentiality Requirement</label>
                    <select
                      value={form.confidentiality}
                      onChange={(e) => setForm({ ...form, confidentiality: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      <option>NDA Required</option>
                      <option>Executed NDA on File</option>
                      <option>Standard Professional Secrecy</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Priority</label>
                    <div className="flex gap-1.5 mt-1">
                      {(["Low", "Medium", "High"] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setForm({ ...form, priority: p })}
                          className={cn(
                            "flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer",
                            form.priority === p
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-muted/40 text-muted-foreground border-border hover:bg-muted"
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 6. Verification Checklist */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider">6. Verification Checklist</h4>
                  <span className="text-xs font-bold text-foreground">{verifiedCount} / {CHECKLIST_ITEMS.length} Verified</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-primary h-full transition-all duration-300"
                    style={{ width: `${(verifiedCount / CHECKLIST_ITEMS.length) * 100}%` }}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2">
                  {CHECKLIST_ITEMS.map((item, idx) => (
                    <label
                      key={idx}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/30 transition-colors text-xs cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={!!checkedItems[idx]}
                        onChange={() => toggleChecklist(idx)}
                        className="rounded text-primary focus:ring-primary h-3.5 w-3.5"
                      />
                      <span className={cn(checkedItems[idx] && "font-semibold text-foreground")}>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 7. Record Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/60">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAddToRegister}
                    className="px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add to Register
                  </button>
                  <button
                    onClick={handleCopy}
                    className="px-3 py-2 text-xs font-medium border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy JSON
                  </button>
                  <button
                    onClick={handleCopyRegister}
                    className="px-3 py-2 text-xs font-medium border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy Register ({register.length})
                  </button>
                </div>
                <button
                  onClick={handleReset}
                  className="px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Form
                </button>
              </div>
            </div>

            {/* Local Register Table */}
            {register.length > 0 && (
              <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
                <h4 className="text-sm font-bold text-foreground">Session Register ({register.length} Records)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-muted/40 text-muted-foreground font-semibold border-b border-border">
                      <tr>
                        <th className="py-2 px-3">ID</th>
                        <th className="py-2 px-3">Firm Name</th>
                        <th className="py-2 px-3">Category</th>
                        <th className="py-2 px-3">Structure</th>
                        <th className="py-2 px-3">Verified</th>
                        <th className="py-2 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {register.map((r) => (
                        <tr key={r.id} className="hover:bg-muted/20">
                          <td className="py-2 px-3 font-mono font-medium">{r.id}</td>
                          <td className="py-2 px-3 font-semibold text-foreground">{r.firmName}</td>
                          <td className="py-2 px-3 text-muted-foreground">{r.category}</td>
                          <td className="py-2 px-3 text-muted-foreground">{r.structure}</td>
                          <td className="py-2 px-3 font-semibold text-emerald-600">{r.verifiedCount}/8</td>
                          <td className="py-2 px-3">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary">
                              {r.firmStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Column (4 of 12) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Suggested ERP Submodules */}
            <div className="bg-card border border-border/80 rounded-xl p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" /> Suggested ERP Submodules
              </h4>
              <div className="overflow-hidden border border-border/60 rounded-lg text-xs">
                <table className="w-full text-left">
                  <thead className="bg-muted/50 font-semibold text-muted-foreground border-b border-border/60">
                    <tr>
                      <th className="p-2">Submodule</th>
                      <th className="p-2">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {SUGGESTED_SUBMODULES.map((sub, idx) => (
                      <tr key={idx} className="hover:bg-muted/20">
                        <td className="p-2 font-semibold text-foreground">{sub.name}</td>
                        <td className="p-2 text-muted-foreground text-[11px]">{sub.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recommended Professional Categories */}
            <div className="bg-card border border-border/80 rounded-xl p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                <Tag className="h-4 w-4 text-primary" /> Recommended Categories
              </h4>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">Finance & Accounting:</strong> CA, CMA, tax consultant, bookkeeping and financial advisory.</li>
                <li><strong className="text-foreground">Corporate & Legal:</strong> CS, law firm, compliance consultant and corporate advisory.</li>
                <li><strong className="text-foreground">Intellectual Property:</strong> Patent agent, trademark attorney, IPR consultancy and IP valuation.</li>
                <li><strong className="text-foreground">Technical & Infrastructure:</strong> Architecture, civil, mechanical, electrical and structural design.</li>
                <li><strong className="text-foreground">Assurance & Risk:</strong> Statutory audit, internal audit, forensic audit and ISO certification.</li>
                <li><strong className="text-foreground">Valuation & Transaction:</strong> Registered valuer, business valuation and due diligence.</li>
              </ul>
            </div>

            {/* Governance Callout */}
            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-xl text-xs text-amber-900 dark:text-amber-200 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-xs">
                <ShieldAlert className="h-4 w-4 text-amber-600" /> Important ERP Control
              </div>
              <p className="text-[11px] leading-relaxed">
                Separate firm registration, professional credential verification, empanelment approval and engagement approval. A firm added to the database should not automatically become an approved vendor or receive work orders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

