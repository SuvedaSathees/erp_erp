import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Users,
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
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/professionals/professional-firms/consultant-firms")({
  head: () => ({
    meta: [
      { title: "Consultant Firms Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, classify, evaluate, empanel, engage and manage external consulting firms supporting Magnertia Private Limited.",
      },
    ],
  }),
  component: ConsultantFirmsPage,
});

const CHECKLIST_ITEMS = [
  "Firm identity and address verified",
  "Company / firm registration verified",
  "PAN / GST details checked",
  "Service portfolio and capabilities reviewed",
  "Industry experience and references checked",
  "Proposal / fee structure reviewed",
  "NDA / engagement terms reviewed",
  "Conflict of interest / independence checked",
];

const CONSULTING_CATEGORIES = [
  "Business Consulting",
  "Management Consulting",
  "Finance Consulting",
  "Human Resources (HR) Consulting",
  "IT & ERP Consulting",
  "Manufacturing Consulting (Lean & DFM)",
  "Export & Trade Consulting",
  "ESG & Sustainability Consulting",
  "Quality Consulting (ISO/IATF)",
  "Supply Chain Consulting",
  "Product & R&D Consulting",
  "Government Advisory & Grants",
];

const SUGGESTED_SUBMODULES = [
  { name: "Consultant Firm Master", purpose: "Central consultant firm database" },
  { name: "Consultant Directory", purpose: "Key consultants, partners and experts" },
  { name: "Service Catalogue", purpose: "Consulting services, domains and deliverables" },
  { name: "Due Diligence & Evaluation", purpose: "Background, credentials, references & compliance" },
  { name: "Empanelment", purpose: "Approved consultant firm panel" },
  { name: "RFQ & Proposal Management", purpose: "Requirements, RFQs, proposals & comparison" },
  { name: "Engagement Management", purpose: "Consulting scope, work orders and contracts" },
  { name: "Project & Deliverables", purpose: "Milestones, deliverables and approvals" },
  { name: "Invoice & Payment Tracking", purpose: "Consulting fees, invoices and payment status" },
  { name: "Performance Evaluation", purpose: "Quality, impact, turnaround time and feedback" },
  { name: "Renewal & Expiry Alerts", purpose: "Contract renewal and credential expiry tracking" },
  { name: "Document Repository", purpose: "Proposals, agreements, reports and outputs" },
];

export function ConsultantFirmsPage() {
  const initialForm = {
    firmName: "",
    category: "Business Consulting",
    specialisation: "EV Go-to-Market Strategy, Franchise Expansion, Unit Economics",
    legalName: "",
    structure: "Private Limited Company",
    country: "India",
    state: "Tamil Nadu",
    city: "Chennai",
    address: "Olympia Tech Park, Guindy, Chennai - 600032",
    contactPerson: "",
    designation: "Managing Director / Partner",
    phone: "+91 ",
    email: "",
    website: "",
    regNumber: "U74140TN2018PTC123456",
    pan: "",
    gstin: "",
    yearsInBusiness: "8",
    servicesOffered: "Commercialization Roadmap, CaaS Franchise Modeling, Pricing Benchmarks, Market Feasibility Studies.",
    industryExp: "CleanTech, Electric Mobility, Renewable Energy, Automotive Components.",
    methodologies: "Lean Startup, Six Sigma, TAM-SAM-SOM Market Modeling, Value Stream Mapping.",
    engagementType: "Retainer",
    indicativeFee: "₹ 4,50,000 / month",
    currency: "INR",
    startDate: "",
    endDate: "",
    firmStatus: "Prospect",
    rating: "Not Rated",
    internalOwner: "Chief Commercial Officer",
    priority: "High" as "Low" | "Medium" | "High",
    confidentiality: "NDA Required",
    notes: "Advising on pan-India highway wireless EV charging station franchise rollout strategy.",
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
      toast.error("Please enter Consultant Firm Name before adding.");
      return;
    }
    const newEntry = {
      ...form,
      id: `CF-2026-${String(register.length + 1).padStart(3, "0")}`,
      verifiedCount,
      timestamp: new Date().toISOString(),
    };
    setRegister((prev) => [newEntry, ...prev]);
    toast.success(`${form.firmName} added to consultant register!`);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, checklist: checkedItems }, null, 2));
    toast.success("Consultant record copied to clipboard as JSON!");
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
      title="Consultant Firms Management"
      breadcrumb="Professionals > Professionals Firms"
      description="A centralized ERP form to register, classify, evaluate, onboard and manage external consulting firms for business, management and functional advisory services."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Form (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Consultant Firm Registration & Profile</h3>
                    <p className="text-xs text-muted-foreground">Create a master record for external consulting firms and advisory service providers.</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  ERP Form
                </span>
              </div>

              {/* 1. Firm Identity */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider">1. Firm Identity</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground">Consultant Firm Name<RequiredMark /></label>
                    <input
                      type="text"
                      placeholder="Enter consultant firm name"
                      value={form.firmName}
                      onChange={(e) => setForm({ ...form, firmName: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Consulting Category<RequiredMark /></label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      {CONSULTING_CATEGORIES.map((c) => (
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
                      <option>Private Limited Company</option>
                      <option>Limited Liability Partnership (LLP)</option>
                      <option>Partnership Firm</option>
                      <option>Sole Proprietorship</option>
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
                <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider">2. Address & Contact Details</h4>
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
                      placeholder="Managing Partner"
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
                      placeholder="partner@consulting.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Registration & Capabilities */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider">3. Consulting Services & Methodologies</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground">Services Offered</label>
                    <textarea
                      rows={2}
                      value={form.servicesOffered}
                      onChange={(e) => setForm({ ...form, servicesOffered: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Industry Experience</label>
                    <input
                      type="text"
                      value={form.industryExp}
                      onChange={(e) => setForm({ ...form, industryExp: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Key Methodologies / Tools</label>
                    <input
                      type="text"
                      value={form.methodologies}
                      onChange={(e) => setForm({ ...form, methodologies: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Commercial & Engagement */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider">4. Commercial & Engagement Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Engagement Type</label>
                    <select
                      value={form.engagementType}
                      onChange={(e) => setForm({ ...form, engagementType: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      <option>Retainer</option>
                      <option>Fixed Milestones</option>
                      <option>Outcome-Linked</option>
                      <option>Time & Expense</option>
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
                              ? "bg-emerald-600 text-white border-emerald-600"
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

              {/* 5. Verification Checklist */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider">5. Due Diligence Checklist</h4>
                  <span className="text-xs font-bold text-foreground">{verifiedCount} / {CHECKLIST_ITEMS.length} Verified</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full transition-all duration-300"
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
                        className="rounded text-emerald-600 focus:ring-emerald-600 h-3.5 w-3.5"
                      />
                      <span className={cn(checkedItems[idx] && "font-semibold text-foreground")}>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 6. Record Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/60">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAddToRegister}
                    className="px-4 py-2 text-xs font-semibold bg-emerald-600 text-white rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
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
                <h4 className="text-sm font-bold text-foreground">Consultant Register ({register.length} Records)</h4>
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
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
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

          {/* Right Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                <Building2 className="h-4 w-4 text-emerald-600" /> Suggested ERP Submodules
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

            <div className="bg-card border border-border/80 rounded-xl p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                <Tag className="h-4 w-4 text-emerald-600" /> Recommended Consulting Scopes
              </h4>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">Business Consulting:</strong> Strategy, business planning, market entry, organization design.</li>
                <li><strong className="text-foreground">Management Consulting:</strong> Operations, process improvement, Lean, Six Sigma.</li>
                <li><strong className="text-foreground">Finance Consulting:</strong> Fundraising, financial modeling, unit economics, valuation.</li>
                <li><strong className="text-foreground">Manufacturing:</strong> Plant layout, DFM, production automation, quality systems.</li>
                <li><strong className="text-foreground">ESG & Decarbonization:</strong> Carbon accounting, sustainability strategy, disclosures.</li>
              </ul>
            </div>

            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-xl text-xs text-amber-900 dark:text-amber-200 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-xs">
                <ShieldAlert className="h-4 w-4 text-amber-600" /> Important Governance Control
              </div>
              <p className="text-[11px] leading-relaxed">
                Consultant registration ≠ Due diligence approval ≠ Empanelment approval ≠ Engagement approval. A firm added to the database must not automatically become an approved consultant or receive a work order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

