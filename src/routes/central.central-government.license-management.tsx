import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  Briefcase,
  Award,
  Key,
  TrendingUp,
  Search,
  FileText,
  AlertCircle,
  FileCheck,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/license-management")({
  head: () => ({
    meta: [
      { title: "License Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register licenses, statutory permits, factory manufacturing authorizations, BIS marks, and WPC wireless operating approvals for Magnertia Private Limited.",
      },
    ],
  }),
  component: LicenseManagementPage,
});

function MAICWBadge({ code }: { code: "M" | "A" | "I" | "C" | "W" }) {
  const configs = {
    M: { label: "M", bg: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900", title: "Mandatory" },
    A: { label: "A", bg: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900", title: "Auto" },
    I: { label: "I", bg: "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-900", title: "Input" },
    C: { label: "C", bg: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900", title: "Calculated" },
    W: { label: "W", bg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900", title: "Workflow" },
  };
  const c = configs[code];
  return (
    <span
      className={cn("inline-flex items-center justify-center font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border leading-none shrink-0", c.bg)}
      title={c.title}
    >
      {c.label}
    </span>
  );
}

const SAMPLE_LICENSES = [
  {
    id: "LIC-2026-0001",
    licenceName: "Factory Manufacturing Licence under Factories Act 1948",
    category: "Manufacturing & Factory Operations",
    authority: "Directorate of Industrial Safety and Health (DISH Tamil Nadu)",
    licenceNo: "DISH/NMKL/FACT/2024/491",
    site: "Namakkal Main Manufacturing Facility",
    issueDate: "2024-04-01",
    expiryDate: "2029-03-31",
    status: "Active & Operating",
    renewalWindow: "60 Days Prior",
  },
  {
    id: "LIC-2026-0002",
    licenceName: "WPC Equipment Type Approval (ETA) for 85 kHz Wireless EV Charging",
    category: "Wireless & Telecommunications",
    authority: "Wireless Planning & Coordination Wing (WPC / DoT)",
    licenceNo: "ETA-SD-2026040819",
    site: "All India Commercial Product Authorisation",
    issueDate: "2026-05-12",
    expiryDate: "2031-05-11",
    status: "Issued & Active",
    renewalWindow: "Perpetual Model Approval",
  },
  {
    id: "LIC-2026-0003",
    licenceName: "Bureau of Indian Standards (BIS) Product Certification Mark",
    category: "Product Approval & Quality Mark",
    authority: "Bureau of Indian Standards (BIS / Ministry of Consumer Affairs)",
    licenceNo: "CM/L-8941209",
    site: "Commercial EVSE Production Line",
    issueDate: "2025-08-15",
    expiryDate: "2027-08-14",
    status: "Active (Surveillance Paid)",
    renewalWindow: "90 Days Prior",
  },
  {
    id: "LIC-2026-0004",
    licenceName: "Chief Electrical Inspectorate HT Electrical Installation Licence",
    category: "Electrical & High Voltage Operations",
    authority: "Electrical Inspectorate Department (Tamil Nadu CEI)",
    licenceNo: "CEI/HT/NMKL/2026/04",
    site: "33kV Testing Substation & Charging Testing Bench",
    issueDate: "2026-02-10",
    expiryDate: "2027-02-09",
    status: "Active & Certified",
    renewalWindow: "30 Days Prior",
  },
];

export function LicenseManagementPage() {
  const [selectedLic, setSelectedLic] = useState(SAMPLE_LICENSES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [licenceId, setLicenceId] = useState("LIC-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [licenceName, setLicenceName] = useState(SAMPLE_LICENSES[0].licenceName);
  const [category, setCategory] = useState("Manufacturing & Factory Operations");
  const [authority, setAuthority] = useState(SAMPLE_LICENSES[0].authority);
  const [licenceNo, setLicenceNo] = useState(SAMPLE_LICENSES[0].licenceNo);
  const [siteLocation, setSiteLocation] = useState(SAMPLE_LICENSES[0].site);
  const [issueDate, setIssueDate] = useState(SAMPLE_LICENSES[0].issueDate);
  const [expiryDate, setExpiryDate] = useState(SAMPLE_LICENSES[0].expiryDate);
  const [status, setStatus] = useState("Active & Operating");
  const [renewalFee, setRenewalFee] = useState("₹25,000");
  const [assignedOwner, setAssignedOwner] = useState("Plant General Manager & Regulatory Secretary");
  const [conditions, setConditions] = useState(
    "1. Factory capacity capped at 30,000 units/year without prior expansion clearance. 2. Periodic hazardous waste and noise pollution monitoring reports submitted to District Inspector."
  );

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    originalCertificateFramed: true,
    annualSurveillanceAuditPassed: true,
    renewalAlertsConfigured: true,
    challanReceiptLogged: true,
    buildingPlanEndorsementAttached: true,
    fireSafetyNocValid: true,
    inspectorateInspectionBookMaintained: true,
    statutoryRegisterFormBUpdated: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_LICENSES[0]) => {
    setSelectedLic(item);
    setLicenceId(item.id);
    setLicenceName(item.licenceName);
    setCategory(item.category);
    setAuthority(item.authority);
    setLicenceNo(item.licenceNo);
    setSiteLocation(item.site);
    setIssueDate(item.issueDate);
    setExpiryDate(item.expiryDate);
    setStatus(item.status);
    toast.info("Loaded Licence: " + item.licenceNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — License Management",
      licenceId,
      companyName,
      licenceName,
      category,
      authority,
      licenceNo,
      siteLocation,
      issueDate,
      expiryDate,
      status,
      renewalFee,
      assignedOwner,
      conditions,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Licence record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save licence record");
  };

  const filteredLicences = SAMPLE_LICENSES.filter(
    (l) =>
      l.licenceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.authority.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.licenceNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="License Management"
      description="Register licenses, statutory permits, factory manufacturing authorizations, BIS marks, and WPC wireless operating approvals for Magnertia Private Limited."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 pb-12">
        {/* Top Header Card */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Central Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                License & Permits Master
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {status}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; License Management
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm hover:bg-muted transition"
            >
              <Copy className="h-3.5 w-3.5 text-primary" />
              Copy Licence Record
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Save Record
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Statutory Licences Held</span>
              <Award className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">16 Licences</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">All Active & Fully Valid</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>WPC Spectrum Clearance</span>
              <Globe className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">ETA Valid</div>
            <div className="mt-1 text-xs text-muted-foreground">85 kHz WPT Frequency Band Authorized</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Upcoming Renewals</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">1 Renewal</div>
            <div className="mt-1 text-xs text-amber-600 dark:text-amber-400">CEI HT Substation (Feb 2027)</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Factory Safety Compliance</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100% Endorsed</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">DISH & Fire Safety Approved</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Licence Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Licence Identification, Registration & Authority
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{licenceId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Licence / Permission Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={licenceName}
                  onChange={(e) => setLicenceName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Licence Category</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Manufacturing & Factory Operations">Manufacturing & Factory Operations</option>
                  <option value="Wireless & Telecommunications">Wireless & Telecommunications</option>
                  <option value="Product Approval & Quality Mark">Product Approval & Quality Mark</option>
                  <option value="Electrical & High Voltage Operations">Electrical & High Voltage Operations</option>
                  <option value="Environmental & Hazardous Handling">Environmental & Hazardous Handling</option>
                  <option value="Trade, Import & Export">Trade, Import & Export</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Issuing Authority</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={authority}
                  onChange={(e) => setAuthority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Official Licence / Permit No.</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={licenceNo}
                  onChange={(e) => setLicenceNo(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-foreground"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Facility / Site Location</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={siteLocation}
                  onChange={(e) => setSiteLocation(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Issue Date</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Licence Expiry Date</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-rose-600 font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Licence Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Active & Operating">Active & Operating</option>
                  <option value="Issued & Active">Issued & Active</option>
                  <option value="Active (Surveillance Paid)">Active (Surveillance Paid)</option>
                  <option value="Active & Certified">Active & Certified</option>
                  <option value="Renewal Pending">Renewal Pending</option>
                  <option value="Expired">Expired</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Renewal Fee (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={renewalFee}
                  onChange={(e) => setRenewalFee(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Compliance Custodian</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={assignedOwner}
                  onChange={(e) => setAssignedOwner(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Conditions & Restrictions */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Operating Conditions, Capacity Limitations & Special Covenants
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Licence Conditions & Operational Covenants
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={conditions}
                  onChange={(e) => setConditions(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Licence Validity & Statutory Due Diligence Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "originalCertificateFramed", label: "Original Licence Certificate Displayed at Factory" },
                { key: "annualSurveillanceAuditPassed", label: "Annual Surveillance Inspection Satisfactorily Passed" },
                { key: "renewalAlertsConfigured", label: "60-Day Renewal Automation Alert Active" },
                { key: "challanReceiptLogged", label: "Treasury Challan / Licence Fee Receipt Archived" },
                { key: "buildingPlanEndorsementAttached", label: "Approved Factory Layout Endorsement Attached" },
                { key: "fireSafetyNocValid", label: "Fire & Rescue Services NOC Valid" },
                { key: "inspectorateInspectionBookMaintained", label: "Inspectorate Visit & Observation Book Maintained" },
                { key: "statutoryRegisterFormBUpdated", label: "Factories Act Form B Statutory Register Current" },
              ].map(({ key, label }) => (
                <label
                  key={key}
                  onClick={() => toggleCheck(key as keyof typeof checklist)}
                  className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                >
                  <input
                    type="checkbox"
                    checked={checklist[key as keyof typeof checklist]}
                    onChange={() => {}}
                    className="h-3.5 w-3.5 rounded text-primary"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Licences Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Statutory Licences & Operating Permits Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized registry of factory manufacturing authorizations, WPC frequency licences, and BIS quality seals
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search licences, permits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-1.5 text-xs font-medium"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-muted-foreground border-b border-border font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Licence ID</th>
                  <th className="py-2.5 px-3">Licence Name & Ref No.</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Authority</th>
                  <th className="py-2.5 px-3">Expiry Date</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Site Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredLicences.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedLic.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.licenceName}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.licenceNo}</div>
                    </td>
                    <td className="py-2.5 px-3">{item.category}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.authority}</td>
                    <td className="py-2.5 px-3 font-mono text-rose-600 font-bold">{item.expiryDate}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-muted-foreground font-medium">{item.site}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recommended ERP Integrations Grid */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-3 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            License Management ERP Cross-Module Workflows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Compliance Monitoring", desc: "Inspection & Audit Trigger" },
              { module: "Manufacturing & Plant", desc: "Factory Capacity Limits" },
              { module: "Single Window Clearance", desc: "Unified Renewal Dossiers" },
              { module: "Tenders & GeM", desc: "OEM Authorization Proofs" },
              { module: "Power & Grid", desc: "HT Substation Operation" },
              { module: "Finance & Accounts", desc: "Statutory Licence Fees" },
              { module: "Document Vault", desc: "Digitally Stamped Permits" },
            ].map(({ module, desc }) => (
              <div key={module} className="rounded-lg border border-border bg-background p-2.5">
                <div className="text-primary font-bold">{module}</div>
                <div className="text-muted-foreground text-[10px] mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

