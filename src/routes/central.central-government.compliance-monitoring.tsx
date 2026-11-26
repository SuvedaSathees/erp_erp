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
  AlertTriangle,
  Scale,
  TrendingUp,
  Search,
  FileCheck,
  Award,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/compliance-monitoring")({
  head: () => ({
    meta: [
      { title: "Compliance Monitoring · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of legal, regulatory, technical, environmental, electrical safety, and MSME statutory compliance requirements for Magnertia Private Limited.",
      },
    ],
  }),
  component: ComplianceMonitoringPage,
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

const SAMPLE_COMPLIANCES = [
  {
    id: "CMP-2026-0001",
    requirement: "ARAI / ICAT Type Approval for Dual-Gun DC Fast EVSE under IS 17017 Part 1 & 23",
    domain: "Product & Technical Standards",
    authority: "Automotive Research Association of India (ARAI) / MoRTH",
    act: "Central Motor Vehicles Rules (CMVR) Rule 126",
    frequency: "Model-Based (Annual Surveillance)",
    deadline: "2027-02-15",
    risk: "Critical",
    status: "Complied & Certified",
    certNo: "ARAI/TA/EVSE/2026/891",
  },
  {
    id: "CMP-2026-0002",
    requirement: "CEA Electrical Safety Officer Inspection & Substation Periodic Audit",
    domain: "Factory & Electrical Safety",
    authority: "Central Electricity Authority (Chief Electrical Inspectorate)",
    act: "CEA (Measures Relating to Safety and Electric Supply) Reg 43",
    frequency: "Annual",
    deadline: "2026-12-31",
    risk: "High",
    status: "Audit Scheduled",
    certNo: "CEA/CEI/AUDIT/2026",
  },
  {
    id: "CMP-2026-0003",
    requirement: "Phased Manufacturing Programme (PMP) 50% Domestic Value Addition Audit",
    domain: "MSME & Industrial Policy",
    authority: "Ministry of Heavy Industries (MHI / PMA)",
    act: "PM E-DRIVE Phased Manufacturing Operational Guidelines",
    frequency: "Quarterly Filing",
    deadline: "2026-11-15",
    risk: "High",
    status: "In Progress",
    certNo: "MHI/PMP/AUDIT/Q2",
  },
  {
    id: "CMP-2026-0004",
    requirement: "SPCB Consent to Operate (CTO) Air & Water Pollution Control Renewal",
    domain: "Environmental & Pollution Control",
    authority: "Tamil Nadu Pollution Control Board (TNPCB)",
    act: "Air (Prevention & Control of Pollution) Act 1981",
    frequency: "5-Year Renewal",
    deadline: "2028-06-30",
    risk: "Medium",
    status: "Complied & Certified",
    certNo: "TNPCB/CTO/NAM/2023/184",
  },
];

export function ComplianceMonitoringPage() {
  const [selectedComp, setSelectedComp] = useState(SAMPLE_COMPLIANCES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [complianceId, setComplianceId] = useState("CMP-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [requirementName, setRequirementName] = useState(SAMPLE_COMPLIANCES[0].requirement);
  const [domain, setDomain] = useState("Product & Technical Standards");
  const [authority, setAuthority] = useState(SAMPLE_COMPLIANCES[0].authority);
  const [governingAct, setGoverningAct] = useState(SAMPLE_COMPLIANCES[0].act);
  const [frequency, setFrequency] = useState("Model-Based (Annual Surveillance)");
  const [applicability, setApplicability] = useState("Applicable — Verified Mandatory");
  const [status, setStatus] = useState("Complied & Certified");
  const [deadline, setDeadline] = useState(SAMPLE_COMPLIANCES[0].deadline);
  const [riskLevel, setRiskLevel] = useState("Critical");
  const [certNumber, setCertNumber] = useState(SAMPLE_COMPLIANCES[0].certNo);
  const [obligationDetails, setObligationDetails] = useState(
    "Mandates formal laboratory type testing of high-power DC fast-charging dispensers, including insulation resistance, dielectric withstand, short circuit withstand, and automated ground monitoring."
  );
  const [nonComplianceConsequence, setNonComplianceConsequence] = useState(
    "Immediate forfeiture of manufacturing clearance, inability to bid on GeM tenders, and de-listing from PM E-DRIVE capital subsidy portals."
  );
  const [actionPlan, setActionPlan] = useState(
    "ARAI test bench certification completed with flying colors. Annual surveillance audit scheduled for Q1 2027. Dedicated digital copies stored in ERP Document Vault."
  );
  const [assignedOwner, setAssignedOwner] = useState("Quality & Regulatory Compliance Head");

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    statutoryNotificationMapped: true,
    accreditedLabTestReportsSecured: true,
    certificateActiveOnNationalPortal: true,
    internalAuditorSignOffDone: true,
    automatedRenewalNoticeConfigured: true,
    safetyOfficerLogBookUpdated: true,
    boardRiskRegisterUpdated: true,
    discomInspectorateNotified: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_COMPLIANCES[0]) => {
    setSelectedComp(item);
    setComplianceId(item.id);
    setRequirementName(item.requirement);
    setDomain(item.domain);
    setAuthority(item.authority);
    setGoverningAct(item.act);
    setFrequency(item.frequency);
    setDeadline(item.deadline);
    setRiskLevel(item.risk);
    setStatus(item.status);
    setCertNumber(item.certNo);
    toast.info("Loaded Compliance: " + item.id);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Compliance Monitoring",
      complianceId,
      companyName,
      requirementName,
      domain,
      authority,
      governingAct,
      frequency,
      applicability,
      status,
      deadline,
      riskLevel,
      certNumber,
      obligationDetails,
      nonComplianceConsequence,
      actionPlan,
      assignedOwner,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Compliance monitoring record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save compliance obligation record");
  };

  const filteredCompliances = SAMPLE_COMPLIANCES.filter(
    (c) =>
      c.requirement.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.authority.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.domain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Compliance Monitoring"
      description="Maintain a centralized register of legal, regulatory, technical, environmental, electrical safety, and MSME statutory compliance requirements for Magnertia Private Limited."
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
                Compliance Monitoring Master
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
                Government Affairs &rarr; Central Government &rarr; Compliance Monitoring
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
              Copy Compliance Record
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
              <span>Tracked Statutory Obligations</span>
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">42 Items</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Technical, Safety, Tax & Factory</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Overall Compliance Score</span>
              <Award className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">98.4%</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Statutory Audit Ready</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Upcoming Surveillance Audits</span>
              <Clock className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">1 Audit</div>
            <div className="mt-1 text-xs text-muted-foreground">CEA Electrical Safety (Dec 2026)</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Critical Risk Items</span>
              <AlertTriangle className="h-4 w-4 text-rose-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">0 Breaches</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">All Lab Certificates Valid</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Compliance Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Compliance Requirement & Regulatory Authority Identification
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{complianceId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Compliance Requirement Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={requirementName}
                  onChange={(e) => setRequirementName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Compliance Domain</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Product & Technical Standards">Product & Technical Standards</option>
                  <option value="Factory & Electrical Safety">Factory & Electrical Safety</option>
                  <option value="Environmental & Pollution Control">Environmental & Pollution Control</option>
                  <option value="MSME & Industrial Policy">MSME & Industrial Policy</option>
                  <option value="Taxation & GST Compliance">Taxation & GST Compliance</option>
                  <option value="Corporate Governance & Secretarial">Corporate Governance & Secretarial</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Regulating Authority</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={authority}
                  onChange={(e) => setAuthority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Governing Act / Statutory Rule</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={governingAct}
                  onChange={(e) => setGoverningAct(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Audit Frequency</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Certificate / Approval Ref No.</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={certNumber}
                  onChange={(e) => setCertNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-foreground"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Due / Renewal Deadline</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-rose-600 font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Internal Risk Rating</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Critical">Critical (Immediate Operational Halt)</option>
                  <option value="High">High (Penalty / Loss of GeM Access)</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Compliance Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Complied & Certified">Complied & Certified</option>
                  <option value="Audit Scheduled">Audit Scheduled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Action Required">Action Required</option>
                  <option value="Exempted">Exempted</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Assigned Owner</label>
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

          {/* Section 2: Statutory Obligations & Consequences */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Obligation Scope, Non-Compliance Penalties & Mitigation Plan
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Specific Statutory Obligation Description
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={obligationDetails}
                  onChange={(e) => setObligationDetails(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Consequence of Non-Compliance & Legal Exposure
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={nonComplianceConsequence}
                  onChange={(e) => setNonComplianceConsequence(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium text-rose-700 dark:text-rose-300"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Compliance Maintenance Strategy & Corrective Actions
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={actionPlan}
                  onChange={(e) => setActionPlan(e.target.value)}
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
                Statutory Compliance Evidence & Verification Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "statutoryNotificationMapped", label: "Statutory Rule / Gazette Notification Mapped" },
                { key: "accreditedLabTestReportsSecured", label: "NABL / ARAI Certified Laboratory Test Reports" },
                { key: "certificateActiveOnNationalPortal", label: "Certificate Verified on Central Government Portal" },
                { key: "internalAuditorSignOffDone", label: "Quarterly Internal Regulatory Audit Sign-Off" },
                { key: "automatedRenewalNoticeConfigured", label: "60-Day Automated Expiry Reminder Active" },
                { key: "safetyOfficerLogBookUpdated", label: "Daily Physical Inspection Log Book Maintained" },
                { key: "boardRiskRegisterUpdated", label: "Company Board Risk Register Synchronized" },
                { key: "discomInspectorateNotified", label: "Chief Electrical Inspectorate Approvals Logged" },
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

        {/* Compliances Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Central Government Compliance Master Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized registry of statutory standards, electrical certifications, and environmental authorizations
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search compliances..."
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
                  <th className="py-2.5 px-3">Compliance ID</th>
                  <th className="py-2.5 px-3">Requirement & Ref No.</th>
                  <th className="py-2.5 px-3">Domain</th>
                  <th className="py-2.5 px-3">Authority</th>
                  <th className="py-2.5 px-3">Deadline</th>
                  <th className="py-2.5 px-3">Risk</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredCompliances.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedComp.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.requirement}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.certNo}</div>
                    </td>
                    <td className="py-2.5 px-3">{item.domain}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.authority}</td>
                    <td className="py-2.5 px-3 font-mono text-rose-600 font-bold">{item.deadline}</td>
                    <td className="py-2.5 px-3">
                      <span className={cn(
                        "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold",
                        item.risk === "Critical" ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300" : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                      )}>
                        {item.risk}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.status}
                      </span>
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
            Compliance Monitoring ERP Cross-Module Workflows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "License Management", desc: "Statutory Licence Renewals" },
              { module: "Manufacturing QA", desc: "Batch Testing & Type Approvals" },
              { module: "Power & Grid", desc: "CEA Safety Clearance Records" },
              { module: "GeM & Tenders", desc: "Mandatory Tender Bid Eligibility" },
              { module: "Environmental / CTE", desc: "SPCB Pollution Consent Audits" },
              { module: "Finance & Accounts", desc: "MSME 45-Day Payment Audit" },
              { module: "Legal & Governance", desc: "Board Risk Assurance" },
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

