import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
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

export const Route = createFileRoute("/professionals/professional-firms/advisors-firms")({
  head: () => ({
    meta: [
      { title: "Advisors Firms Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, classify, evaluate, empanel and manage external advisory firms, independent advisors, specialist experts and board-level advisory organisations for Magnertia Private Limited.",
      },
    ],
  }),
  component: AdvisorsFirmsPage,
});

const CHECKLIST_ITEMS = [
  "Firm identity and address verified",
  "Company / firm registration verified",
  "Professional credentials and licences reviewed",
  "PAN / GST details checked where applicable",
  "Relevant experience and references checked",
  "Advisory expertise and team credentials reviewed",
  "Proposal / fee structure reviewed",
  "NDA / engagement terms reviewed",
  "Conflict of interest and independence checked",
];

const ADVISOR_CATEGORIES = [
  "Business Advisory Firm",
  "Startup & Incubation Advisory",
  "Technical & Engineering Advisory",
  "Financial & Investment Advisory",
  "Legal & Regulatory Advisory",
  "Scientific & R&D Advisory",
  "Innovation & Commercialisation Advisory",
  "Board-level Independent Advisory",
  "IPR & Patent Strategy Advisory",
  "International Expansion Advisory",
];

const SUGGESTED_SUBMODULES = [
  { name: "Advisor Firm Master", purpose: "Central advisor firm database" },
  { name: "Advisor Directory", purpose: "Individual advisors, partners and board members" },
  { name: "Advisory Service Catalogue", purpose: "Advisory services, frameworks and expertise" },
  { name: "Due Diligence & Evaluation", purpose: "Background, credentials and independence checks" },
  { name: "Empanelment Management", purpose: "Approved advisor panel" },
  { name: "Advisory Engagement", purpose: "Advisory scope, retainers, projects and contracts" },
  { name: "Board Advisory Management", purpose: "Board-level advisory roles, committees & minutes" },
  { name: "Strategic Deliverables", purpose: "Advisory assignments, recommendations & outputs" },
  { name: "Invoice & Payment Tracking", purpose: "Advisory fees, invoices and payment status" },
  { name: "Performance Evaluation", purpose: "Quality, impact and value delivered" },
  { name: "Renewal & Expiry Alerts", purpose: "Contract, credentials and validity renewals" },
  { name: "Document Repository", purpose: "Agreements, proposals, reports and presentations" },
];

export function AdvisorsFirmsPage() {
  const initialForm = {
    firmName: "",
    category: "Technical & Engineering Advisory",
    specialisation: "Inductive High-Power Resonant Coupling, Robotic Docking Mechanics",
    legalName: "",
    structure: "Private Limited Company",
    country: "India",
    state: "Tamil Nadu",
    city: "Chennai",
    address: "IIT Madras Research Park, Taramani, Chennai - 600113",
    contactPerson: "",
    designation: "Principal Advisor & Professor Emeritus",
    phone: "+91 ",
    email: "",
    website: "",
    regNumber: "U73100TN2020PTC145678",
    pan: "",
    gstin: "",
    credentials: "PhD in High Voltage Power Electronics, IEEE Senior Member",
    yearsInOperation: "12",
    servicesOffered: "Electromagnetic Simulation Audit, Coils Shielding Optimization, Safety & Interlock Architecture.",
    domainExpertise: "Automotive EVSE, Magnetic Resonance Coupling, High-Frequency Inverters.",
    keyAdvisors: "Prof. K. Swaminathan (Lead Advisor), Dr. R. Balaji (Power Electronics Specialist)",
    engagementType: "Retainer",
    indicativeFee: "₹ 2,00,000 / month",
    currency: "INR",
    startDate: "",
    endDate: "",
    status: "Prospect",
    rating: "Not Rated",
    internalOwner: "Chief Technology Officer",
    priority: "High" as "Low" | "Medium" | "High",
    confidentiality: "NDA Required",
    conflictReview: "Pending Review",
    notes: "Advising on wireless charging thermal dissipation and alignment safety mechanisms.",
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
      toast.error("Please enter Advisor Firm Name before adding.");
      return;
    }
    const newEntry = {
      ...form,
      id: `AF-2026-${String(register.length + 1).padStart(3, "0")}`,
      verifiedCount,
      timestamp: new Date().toISOString(),
    };
    setRegister((prev) => [newEntry, ...prev]);
    toast.success(`${form.firmName} added to advisors register!`);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, checklist: checkedItems }, null, 2));
    toast.success("Advisor record copied to clipboard as JSON!");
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
      title="Advisors Firms Management"
      breadcrumb="Professionals > Professionals Firms"
      description="A centralized ERP form to register, classify, evaluate, onboard and manage external advisor firms and advisory organisations for strategic, functional and specialised guidance."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Form (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-sky-500/10 text-sky-600">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Advisor Firm Registration & Profile</h3>
                    <p className="text-xs text-muted-foreground">Create a master record for external advisor firms and advisory organisations.</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                  ERP Form
                </span>
              </div>

              {/* 1. Firm Identity */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-sky-600 uppercase tracking-wider">1. Advisor Identity</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground">Advisor Firm / Organisation Name<RequiredMark /></label>
                    <input
                      type="text"
                      placeholder="Enter advisor firm name"
                      value={form.firmName}
                      onChange={(e) => setForm({ ...form, firmName: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Advisor Category<RequiredMark /></label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      {ADVISOR_CATEGORIES.map((c) => (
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
                      <option>Independent Advisory Practice</option>
                      <option>Academic / Institutional Advisory</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground">Advisory Focus / Practice Area</label>
                    <input
                      type="text"
                      value={form.specialisation}
                      onChange={(e) => setForm({ ...form, specialisation: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Address & Contact */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-sky-600 uppercase tracking-wider">2. Address & Contact Details</h4>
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
                      placeholder="advisor@firm.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Credentials & Services */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-sky-600 uppercase tracking-wider">3. Advisory Services & Team Expertise</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground">Advisory Services Offered</label>
                    <textarea
                      rows={2}
                      value={form.servicesOffered}
                      onChange={(e) => setForm({ ...form, servicesOffered: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Domain / Sector Expertise</label>
                    <input
                      type="text"
                      value={form.domainExpertise}
                      onChange={(e) => setForm({ ...form, domainExpertise: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Key Advisors / Team</label>
                    <input
                      type="text"
                      value={form.keyAdvisors}
                      onChange={(e) => setForm({ ...form, keyAdvisors: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Commercial & Governance */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <h4 className="text-xs font-bold text-sky-600 uppercase tracking-wider">4. Commercial & Conflict of Interest</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Engagement Type</label>
                    <select
                      value={form.engagementType}
                      onChange={(e) => setForm({ ...form, engagementType: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      <option>Retainer</option>
                      <option>Board Advisory</option>
                      <option>Project-Based</option>
                      <option>Equity / Advisory Shares</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Indicative Fee</label>
                    <input
                      type="text"
                      value={form.indicativeFee}
                      onChange={(e) => setForm({ ...form, indicativeFee: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Conflict of Interest Review</label>
                    <select
                      value={form.conflictReview}
                      onChange={(e) => setForm({ ...form, conflictReview: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                    >
                      <option>Pending Review</option>
                      <option>Cleared — Independence Confirmed</option>
                      <option>Disclosed Non-Compete Carve-outs</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 5. Verification Checklist */}
              <div className="space-y-3 pt-4 border-t border-border/60">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-sky-600 uppercase tracking-wider">5. Due Diligence Checklist</h4>
                  <span className="text-xs font-bold text-foreground">{verifiedCount} / {CHECKLIST_ITEMS.length} Verified</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-sky-600 h-full transition-all duration-300"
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
                        className="rounded text-sky-600 focus:ring-sky-600 h-3.5 w-3.5"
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
                    className="px-4 py-2 text-xs font-semibold bg-sky-600 text-white rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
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
                <h4 className="text-sm font-bold text-foreground">Advisors Register ({register.length} Records)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-muted/40 text-muted-foreground font-semibold border-b border-border">
                      <tr>
                        <th className="py-2 px-3">ID</th>
                        <th className="py-2 px-3">Advisor Firm</th>
                        <th className="py-2 px-3">Category</th>
                        <th className="py-2 px-3">Conflict Review</th>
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
                          <td className="py-2 px-3 text-muted-foreground">{r.conflictReview}</td>
                          <td className="py-2 px-3 font-semibold text-sky-600">{r.verifiedCount}/9</td>
                          <td className="py-2 px-3">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                              {r.status}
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
                <Building2 className="h-4 w-4 text-sky-600" /> Suggested ERP Submodules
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
                <Tag className="h-4 w-4 text-sky-600" /> Magnertia Advisory Areas
              </h4>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">EV Technology:</strong> Wireless power transfer, power electronics, charging standards.</li>
                <li><strong className="text-foreground">Robotic Engineering:</strong> 3-axis robotic docking, sensor alignment, motion controls.</li>
                <li><strong className="text-foreground">Fundraising & Grants:</strong> TANSEED, TIDE 2.0, deeptech angel networks, VC funds.</li>
                <li><strong className="text-foreground">IPR Strategy:</strong> Patent drafting, international PCT filings, IP portfolio defense.</li>
                <li><strong className="text-foreground">Board Governance:</strong> Strategic roadmap, committee oversight, statutory guidance.</li>
              </ul>
            </div>

            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-xl text-xs text-amber-900 dark:text-amber-200 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-xs">
                <ShieldAlert className="h-4 w-4 text-amber-600" /> Critical Governance Control
              </div>
              <p className="text-[11px] leading-relaxed">
                Advisor Registration ≠ Credential Verification ≠ Empanelment Approval ≠ Engagement Approval. An advisor's registration must not automatically authorise board participation, professional representation, financial decision-making or contractual authority.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

