import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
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
  HelpCircle,
  CheckCircle,
  IndianRupee,
  Scale,
  Send,
  ArrowRight,
  LineChart,
  Lightbulb,
  Compass,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/policy-monitoring")({
  head: () => ({
    meta: [
      { title: "Policy Monitoring Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Monitor Central and State government policies, draft consultations, EVSE manufacturing incentives, open-access wheeling, and strategic startup funding.",
      },
    ],
  }),
  component: PolicyMonitoringPage,
});

const CHECKLIST_ITEMS = [
  "Policy title and issuing authority captured",
  "Official source and document reference checked",
  "Publication and effective dates verified",
  "Draft / final / amended status confirmed",
  "Business applicability assessed",
  "Funding or market opportunities evaluated",
  "Compliance risks and dependencies documented",
  "Action owner and internal due date assigned",
  "Management decision and evidence recorded",
  "Next review date and monitoring responsibility established",
];

const POLICY_TYPES = [
  "Government Policy (Notified)",
  "Draft Consultation Paper",
  "Sectoral Regulatory Framework",
  "Capital Subsidy & Incentive Scheme",
  "Strategic Roadmap / Whitepaper",
];

const GOV_LEVELS = [
  "Central Government (Government of India)",
  "Tamil Nadu State Government",
  "Regional / Inter-State Power Committee",
];

const SECTORS = [
  "EV Charging / Electric Mobility",
  "Power Electronics & Hardware Manufacturing",
  "Renewable Energy & Battery Storage",
  "Autonomous Robotics & WPT Technology",
  "Startup & Innovation Ecosystem",
];

export function PolicyMonitoringPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    policyId: "POL-2026-0001",
    policyType: "Government Policy (Notified)",
    policyTitle:
      "Tamil Nadu Electric Vehicle Policy 2026 — EVSE Manufacturing & Public Fast Charging Infrastructure Concessions",
    govLevel: "Tamil Nadu State Government",
    sector: "EV Charging / Electric Mobility",
    issuingAuthority: "Industries, Investment Promotion & Commerce Department, Govt of TN",
    publicationDate: "2026-10-10",
    effectiveDate: "2026-11-01",
    nextReviewDate: "2027-04-01",
    lifecycleStatus: "Under Monitoring",
    // Section 2
    sourceUrl: "https://www.tn.gov.in/policy/ev_policy_2026.pdf",
    documentRef: "G.O. (Ms) No. 112/Industries/2026",
    sourceVerification: "Verified Authentic",
    policySummary:
      "Comprehensive state policy offering 25% capital subsidy on EVSE testing equipment, 100% electricity duty exemption for 5 years, and stamp duty waiver for charging hub land allotments.",
    intendedOutcomes:
      "Deploy 50,000 public fast chargers along National/State Highways and position Tamil Nadu as the premier EV hardware hub of South Asia.",
    // Section 3
    applicability: "Direct High Impact",
    applicabilityRationale:
      "Magnertia manufactures autonomous wireless and wired high-power EVSE chargers in Namakkal; eligible for capital subsidy and concessional industrial tariff slots.",
    impactProductOps:
      "Expands domestic sales pipeline; enables attractive charging-as-a-service models for highway concessionaires.",
    fundingBenefit:
      "Estimated ₹35,00,000 capital subsidy claimable on high-voltage laboratory and testing equipment.",
    risksDependencies:
      "Subject to minimum 50% domestic value addition (DVA) audit and CEIG compliance.",
    strategicOpportunity: "High",
    // Section 4
    responsibleDept: "Government Relations",
    actionOwner: "Head of Corporate Strategy & Government Relations",
    nextAction:
      "Prepare detailed application dossier for GuidanCe Tamil Nadu single-window clearance and capital subsidy sanction.",
    actionDueDate: "2026-12-15",
    followUpDate: "2027-01-10",
    fundingProgramme: "Tamil Nadu EV Hardware Capital Subsidy Scheme 2026",
    externalDependencies: "GuidanCe Tamil Nadu / SIPCOT / TEDA",
    relatedPolicies: "Tamil Nadu Industrial Policy 2021, National Electric Mobility Mission Plan",
    evidenceReferences: "TN-EV-POLICY-2026-GAZ.pdf, MAG-CAPEX-SUBSIDY-EST.xlsx",
    managementDecision: "Approved for Strategic Action",
    additionalRemarks:
      "Presentation made to Board of Directors on 04-Nov-2026; single-window filing cleared for submission.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      policyId: "POL-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Policy record details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.policyId.trim() || !form.policyTitle.trim() || !form.issuingAuthority.trim()) {
      toast.error("Please enter Policy ID, Title, and Issuing Authority.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Policy ${form.policyId} added to active register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active policy register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Policy Monitoring"
      description="State Industrial & EV Policy · Policy draft reviews & incentive frameworks"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>Government Relations</span>
              <span>/</span>
              <span>Policy Monitoring</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 62</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Compass className="h-6 w-6 text-primary" />
              Policy Monitoring Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Track Central and Tamil Nadu government policies, draft consultations, EV charging incentives, power wheeling concessions, and strategic capital subsidy programmes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Opportunity: {form.strategicOpportunity}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.lifecycleStatus}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Policy Horizon Banner */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-3">
          <Lightbulb className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
          <div>
            <span className="font-semibold">Strategic Foresight & Subsidy Capture:</span> Track government consultation papers, notifications and scheme guidelines to position Magnertia's wireless EVSE and high-power charging technologies for maximum capital subsidy, concessional wheeling, and fast-track land allotments.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Policy Registration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Legal Entity / Business Unit</label>
                  <input
                    type="text"
                    value={form.legalEntity}
                    onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Policy ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.policyId}
                    onChange={(e) => setForm({ ...form, policyId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Policy Type</label>
                  <select
                    value={form.policyType}
                    onChange={(e) => setForm({ ...form, policyType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {POLICY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Government Level</label>
                  <select
                    value={form.govLevel}
                    onChange={(e) => setForm({ ...form, govLevel: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {GOV_LEVELS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Policy Title<RequiredMark /></label>
                <input
                  type="text"
                  value={form.policyTitle}
                  onChange={(e) => setForm({ ...form, policyTitle: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Sector</label>
                  <select
                    value={form.sector}
                    onChange={(e) => setForm({ ...form, sector: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {SECTORS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Ministry / Issuing Authority<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.issuingAuthority}
                    onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Publication / Announcement Date</label>
                  <input
                    type="date"
                    value={form.publicationDate}
                    onChange={(e) => setForm({ ...form, publicationDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Effective Date</label>
                  <input
                    type="date"
                    value={form.effectiveDate}
                    onChange={(e) => setForm({ ...form, effectiveDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Next Review Date</label>
                  <input
                    type="date"
                    value={form.nextReviewDate}
                    onChange={(e) => setForm({ ...form, nextReviewDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Policy Lifecycle Status</label>
                  <select
                    value={form.lifecycleStatus}
                    onChange={(e) => setForm({ ...form, lifecycleStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Under Monitoring">Under Monitoring</option>
                    <option value="Active / Enforced">Active / Enforced</option>
                    <option value="Consultation Open">Consultation Open</option>
                    <option value="Amended">Amended</option>
                    <option value="Sunset / Expired">Sunset / Expired</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <ExternalLink className="h-4 w-4 text-primary" />
                2. Source & Verification
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Official Policy Source URL</label>
                  <input
                    type="text"
                    value={form.sourceUrl}
                    onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Document / Reference Number</label>
                  <input
                    type="text"
                    value={form.documentRef}
                    onChange={(e) => setForm({ ...form, documentRef: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Policy Summary</label>
                <textarea
                  rows={3}
                  value={form.policySummary}
                  onChange={(e) => setForm({ ...form, policySummary: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Government Objectives / Intended Outcomes</label>
                <textarea
                  rows={2}
                  value={form.intendedOutcomes}
                  onChange={(e) => setForm({ ...form, intendedOutcomes: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <LineChart className="h-4 w-4 text-primary" />
                3. Business Impact & Strategic Opportunity
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Applicability to Magnertia</label>
                  <select
                    value={form.applicability}
                    onChange={(e) => setForm({ ...form, applicability: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Direct High Impact">Direct High Impact</option>
                    <option value="Under Assessment">Under Assessment</option>
                    <option value="Strategic Opportunity">Strategic Opportunity</option>
                    <option value="Operational Dependency">Operational Dependency</option>
                    <option value="Minimal / Indirect">Minimal / Indirect</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Strategic Opportunity Rating</label>
                  <div className="flex items-center gap-4 mt-2">
                    {["High", "Medium", "Low", "Unassessed"].map((val) => (
                      <label key={val} className="flex items-center gap-1.5 text-xs cursor-pointer">
                        <input
                          type="radio"
                          name="strategicOpportunity"
                          value={val}
                          checked={form.strategicOpportunity === val}
                          onChange={(e) => setForm({ ...form, strategicOpportunity: e.target.value })}
                          className="text-primary focus:ring-primary"
                        />
                        <span className={cn(val === "High" && "font-bold text-emerald-600 dark:text-emerald-400")}>{val}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Applicability Rationale</label>
                <textarea
                  rows={2}
                  value={form.applicabilityRationale}
                  onChange={(e) => setForm({ ...form, applicabilityRationale: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Potential Funding / Incentive Benefit</label>
                  <textarea
                    rows={2}
                    value={form.fundingBenefit}
                    onChange={(e) => setForm({ ...form, fundingBenefit: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Risks / Constraints / Dependencies</label>
                  <textarea
                    rows={2}
                    value={form.risksDependencies}
                    onChange={(e) => setForm({ ...form, risksDependencies: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                4. Action Plan & Governance
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Responsible Department</label>
                  <input
                    type="text"
                    value={form.responsibleDept}
                    onChange={(e) => setForm({ ...form, responsibleDept: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Action Owner</label>
                  <input
                    type="text"
                    value={form.actionOwner}
                    onChange={(e) => setForm({ ...form, actionOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Action Due Date</label>
                  <input
                    type="date"
                    value={form.actionDueDate}
                    onChange={(e) => setForm({ ...form, actionDueDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Next Action / Deliverable</label>
                <textarea
                  rows={2}
                  value={form.nextAction}
                  onChange={(e) => setForm({ ...form, nextAction: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Funding Programme / Scheme</label>
                  <input
                    type="text"
                    value={form.fundingProgramme}
                    onChange={(e) => setForm({ ...form, fundingProgramme: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Management Decision</label>
                  <select
                    value={form.managementDecision}
                    onChange={(e) => setForm({ ...form, managementDecision: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Approved for Strategic Action">Approved for Strategic Action</option>
                    <option value="Pending Review">Pending Review</option>
                    <option value="Position Paper Submitted">Position Paper Submitted</option>
                    <option value="No Action Needed">No Action Needed</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Checklist */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4 text-primary" />
                  5. Policy Monitoring Checklist
                </h3>
                <span className="text-xs font-bold font-mono text-primary">{progressPercent}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-secondary/40 text-xs text-foreground cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[idx])}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded border-border text-primary focus:ring-primary shrink-0"
                    />
                    <span className={cn(checklist[idx] && "line-through text-muted-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Live Policy Summary */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                6. Live Policy Summary & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Policy ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.policyId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Government Level:</span>
                  <span className="text-foreground">{form.govLevel.split("(")[0]}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Sector:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.sector}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Source Ref:</span>
                  <span className="text-foreground font-mono text-[11px] truncate max-w-[180px]">{form.documentRef}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Applicability:</span>
                  <span className="text-foreground font-semibold">{form.applicability}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Action Owner:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.actionOwner}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Next Action Due:</span>
                  <span className="text-primary font-bold">{form.actionDueDate || "Not set"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Decision:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{form.managementDecision}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleAddToRegister}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Register
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyRegister}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Register
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:bg-destructive/10 hover:text-destructive text-xs font-medium transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Form & Register
                </button>
              </div>
            </div>

            {/* Recommended Workflow */}
            <div className="bg-card rounded-xl border border-border p-4 space-y-3 text-xs shadow-sm">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
                Policy Monitoring Workflow
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">1. Discover:</strong> Track draft policy consultations early.</li>
                <li><strong className="text-foreground">2. Verify:</strong> Review official government notifications & dates.</li>
                <li><strong className="text-foreground">3. Assess:</strong> Calculate capital subsidy and tariff savings.</li>
                <li><strong className="text-foreground">4. Plan:</strong> Formulate company representations and dossiers.</li>
                <li><strong className="text-foreground">5. Execute:</strong> Submit applications via single-window portals.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Government Scheme & Incentive Eligibility Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Policy Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Compass className="h-4 w-4 text-primary" />
                Active Policy Monitoring Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Government policies, incentive frameworks, consultation papers and strategic action plans
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyRegister}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary text-xs font-medium transition-colors"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy Register Data
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-secondary/40 text-muted-foreground uppercase font-semibold border-b border-border">
                <tr>
                  <th className="py-2.5 px-3">Policy ID</th>
                  <th className="py-2.5 px-3">Policy Title & Type</th>
                  <th className="py-2.5 px-3">Gov Level & Authority</th>
                  <th className="py-2.5 px-3">Sector</th>
                  <th className="py-2.5 px-3">Effective Date</th>
                  <th className="py-2.5 px-3">Opportunity</th>
                  <th className="py-2.5 px-3">Action Owner</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.policyId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.policyId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground truncate max-w-[240px]">{item.policyTitle}</div>
                      <div className="text-[10px] text-muted-foreground">{item.policyType.split("(")[0]}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium">{item.govLevel.split("(")[0]}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[180px]">{item.issuingAuthority}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground truncate max-w-[160px]">{item.sector}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">{item.effectiveDate}</div>
                      <div className="text-[10px] text-muted-foreground">Due: {item.actionDueDate}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        {item.strategicOpportunity}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-foreground truncate max-w-[140px]">
                      {item.actionOwner}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.policyId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove policy"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
