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
  Monitor,
  Laptop,
  TrendingUp,
  Search,
  Key,
  FileCheck,
  DollarSign,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/digital-government-services")({
  head: () => ({
    meta: [
      { title: "Digital Government Services · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage government digital portals, online registrations, MCA21, DGFT, GeM, Parivesh, single window clearances, statutory filings, and certificate renewals for Magnertia Private Limited.",
      },
    ],
  }),
  component: DigitalGovernmentServicesPage,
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

const SAMPLE_SERVICES = [
  {
    id: "DGS-2026-0001",
    name: "National Single Window System (NSWS)",
    category: "Business Registration & Single Window",
    ministry: "Ministry of Commerce and Industry / DPIIT",
    department: "Invest India / Single Window Division",
    portalUrl: "https://www.nsws.gov.in",
    serviceType: "Unified Industrial Approvals",
    ackNumber: "NSWS/APP/2026/894120",
    status: "Approved / Active",
    deadline: "2027-03-31",
    fee: "₹15,000",
  },
  {
    id: "DGS-2026-0002",
    name: "MCA21 V3 Corporate Governance Portal",
    category: "Corporate & Secretarial Filings",
    ministry: "Ministry of Corporate Affairs (MCA)",
    department: "Registrar of Companies (RoC Chennai)",
    portalUrl: "https://www.mca.gov.in",
    serviceType: "Annual Statutory Filings (MGT-7, AOC-4)",
    ackNumber: "SRN: F89021489",
    status: "Submitted / Approved",
    deadline: "2026-10-30",
    fee: "₹2,400",
  },
  {
    id: "DGS-2026-0003",
    name: "DGFT e-IEC & Trade Services Portal",
    category: "Foreign Trade / DGFT",
    ministry: "Ministry of Commerce and Industry",
    department: "Directorate General of Foreign Trade",
    portalUrl: "https://www.dgft.gov.in",
    serviceType: "IEC Modification & e-RCMC Linking",
    ackNumber: "DGFT/IEC/042099",
    status: "Active / Verified",
    deadline: "2027-06-30",
    fee: "₹1,000",
  },
  {
    id: "DGS-2026-0004",
    name: "Parivesh 2.0 Environmental Clearance Portal",
    category: "Environmental Clearances",
    ministry: "Ministry of Environment, Forest & Climate Change",
    department: "State Environment Impact Assessment Authority (SEIAA)",
    portalUrl: "https://parivesh.nic.in",
    serviceType: "Consent to Establish (CTE) Clean Factory",
    ackNumber: "IA/TN/IND/48201/2026",
    status: "Pending Review",
    deadline: "2026-12-15",
    fee: "₹50,000",
  },
];

export function DigitalGovernmentServicesPage() {
  const [selectedService, setSelectedService] = useState(SAMPLE_SERVICES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [serviceId, setServiceId] = useState("DGS-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [category, setCategory] = useState(SAMPLE_SERVICES[0].category);
  const [serviceName, setServiceName] = useState(SAMPLE_SERVICES[0].name);
  const [govtLevel, setGovtLevel] = useState("Central Government");
  const [stateUt, setStateUt] = useState("All India / Tamil Nadu");
  const [ministry, setMinistry] = useState(SAMPLE_SERVICES[0].ministry);
  const [department, setDepartment] = useState(SAMPLE_SERVICES[0].department);
  const [portalUrl, setPortalUrl] = useState(SAMPLE_SERVICES[0].portalUrl);
  const [serviceType, setServiceType] = useState(SAMPLE_SERVICES[0].serviceType);
  const [applicationStatus, setApplicationStatus] = useState("Approved / Active");
  const [ackNumber, setAckNumber] = useState(SAMPLE_SERVICES[0].ackNumber);
  const [priority, setPriority] = useState("High");
  const [submissionDate, setSubmissionDate] = useState("2026-04-15");
  const [deadline, setDeadline] = useState(SAMPLE_SERVICES[0].deadline);
  const [renewalDate, setRenewalDate] = useState("2027-03-31");
  const [govtFee, setGovtFee] = useState(SAMPLE_SERVICES[0].fee);
  const [responsibleOwner, setResponsibleOwner] = useState("Company Secretary & Compliance Officer");

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    dscTokenValid: true,
    authSignatoryKyc: true,
    boardResolutionAttached: true,
    challanPaid: true,
    ackReceiptSaved: true,
    downloadedCertificateArchived: true,
    renewalAlertConfigured: true,
    statutoryRegisterUpdated: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_SERVICES[0]) => {
    setSelectedService(item);
    setServiceId(item.id);
    setServiceName(item.name);
    setCategory(item.category);
    setMinistry(item.ministry);
    setDepartment(item.department);
    setPortalUrl(item.portalUrl);
    setServiceType(item.serviceType);
    setAckNumber(item.ackNumber);
    setApplicationStatus(item.status);
    setDeadline(item.deadline);
    setGovtFee(item.fee);
    toast.info("Loaded Digital Service: " + item.name);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Digital Government Services",
      serviceId,
      companyName,
      category,
      serviceName,
      govtLevel,
      stateUt,
      ministry,
      department,
      portalUrl,
      serviceType,
      applicationStatus,
      ackNumber,
      priority,
      submissionDate,
      deadline,
      renewalDate,
      govtFee,
      responsibleOwner,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Digital service record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save digital government service record");
  };

  const filteredServices = SAMPLE_SERVICES.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.ministry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Digital Government Services"
      description="Manage government digital portals, online registrations, MCA21, DGFT, GeM, Parivesh, single window clearances, statutory filings, and certificate renewals for Magnertia Private Limited."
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
                Digital Government Services
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {applicationStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; Digital Government Services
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
              Copy Digital Record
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
              <span>Integrated Central Portals</span>
              <Globe className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">18 Portals</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">NSWS, MCA21, DGFT, GeM Active</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Digital DSC Credentials</span>
              <Key className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Class-3 Valid</div>
            <div className="mt-1 text-xs text-muted-foreground">Expires Nov 2027</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Statutory Compliance Rate</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100% On-Time</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Zero Penalties or Delays</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Pending Renewals</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">1 Action Item</div>
            <div className="mt-1 text-xs text-muted-foreground">Parivesh CTE Clearance Review</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Service Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Government Digital Service Identification
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{serviceId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Company Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Service Category</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Business Registration & Single Window">Business Registration & Single Window</option>
                  <option value="Corporate & Secretarial Filings">Corporate & Secretarial Filings</option>
                  <option value="Foreign Trade / DGFT">Foreign Trade / DGFT</option>
                  <option value="Environmental Clearances">Environmental Clearances</option>
                  <option value="Taxation & GST">Taxation & GST</option>
                  <option value="Public Procurement / GeM">Public Procurement / GeM</option>
                  <option value="Intellectual Property / Patents">Intellectual Property / Patents</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Government Service / Application</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Ministry / Government Body</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={ministry}
                  onChange={(e) => setMinistry(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Department / Agency</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Official Portal URL</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="url"
                  value={portalUrl}
                  onChange={(e) => setPortalUrl(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-blue-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Service Type</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Application / Ack Number</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={ackNumber}
                  onChange={(e) => setAckNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-foreground"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Timeline & Status */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Service Timeline, Status & Financial Fees
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Application Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={applicationStatus}
                  onChange={(e) => setApplicationStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Identified">Identified</option>
                  <option value="Application in Progress">Application in Progress</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Pending Review">Pending Review</option>
                  <option value="Approved / Active">Approved / Active</option>
                  <option value="Renewal Required">Renewal Required</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Submission Date</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={submissionDate}
                  onChange={(e) => setSubmissionDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Compliance / Expiry Deadline</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-rose-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Government Fee Paid</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={govtFee}
                  onChange={(e) => setGovtFee(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Statutory Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Digital Filing Due Diligence & Statutory Evidence
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Verified
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "dscTokenValid", label: "Class-3 Digital Signature Token Active" },
                { key: "authSignatoryKyc", label: "Authorized Signatory Aadhaar/PAN KYC" },
                { key: "boardResolutionAttached", label: "Certified Board Resolution Attached" },
                { key: "challanPaid", label: "BharatKosh / Payment Gateway Challan" },
                { key: "ackReceiptSaved", label: "Official Submission Acknowledgment" },
                { key: "downloadedCertificateArchived", label: "Digitally Signed Certificate Archived" },
                { key: "renewalAlertConfigured", label: "Automated Renewal Reminder Alert" },
                { key: "statutoryRegisterUpdated", label: "ERP Statutory Register Updated" },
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

        {/* Digital Services Register */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Central Digital Government Services Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized monitoring of statutory filings, single window approvals, and digital compliance
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search digital portals..."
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
                  <th className="py-2.5 px-3">Service ID</th>
                  <th className="py-2.5 px-3">Portal / Service Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Ministry / Department</th>
                  <th className="py-2.5 px-3">Ack / SRN No.</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredServices.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedService.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.serviceType}</div>
                    </td>
                    <td className="py-2.5 px-3">{item.category}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.department}</td>
                    <td className="py-2.5 px-3 font-mono">{item.ackNumber}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <a
                        href={item.portalUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-primary hover:underline"
                      >
                        Portal <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recommended ERP Integrations Grid */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-3 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Digital Services ERP Connected Modules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Legal & Secretarial", desc: "MCA21 Board Resolutions" },
              { module: "Finance & Accounts", desc: "GST & Tax Filings" },
              { module: "GeM Procurement", desc: "Central Tender Bids" },
              { module: "Foreign Trade / DGFT", desc: "e-IEC & RCMC Portals" },
              { module: "Environmental / CTE", desc: "Parivesh Green Clearances" },
              { module: "Single Window Clearance", desc: "NSWS Consolidated Dossier" },
              { module: "Document Vault", desc: "Signed Digital Certificates" },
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

