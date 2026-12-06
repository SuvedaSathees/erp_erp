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
  Bot,
  Sparkles,
  Cpu,
  BookOpen,
  BrainCircuit,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { askAssistant } from "@/lib/assistant";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/ai-assistant")({
  head: () => ({
    meta: [
      { title: "AI Government Assistant · Magnertia ERP" },
      {
        name: "description",
        content:
          "AI-assisted government relations copilot for Tamil Nadu state government processes, EV charging subsidies, CEIG safety regulations, and single-window application drafting.",
      },
    ],
  }),
  component: StateAiAssistantPage,
});

const CHECKLIST_ITEMS = [
  "Question and intended outcome are specific",
  "Relevant state and government authority are identified",
  "Official source and publication date are checked where available",
  "Eligibility conditions are separated from assumptions",
  "Benefits, exclusions and conditions are documented",
  "Application documents and process steps are identified",
  "Deadlines and scheme status are verified where possible",
  "Uncertainties and missing evidence are clearly flagged",
  "Human review is assigned before consequential action",
];

const TASK_TYPES = [
  "Scheme & Incentive Discovery",
  "Eligibility Screening & Criteria Matching",
  "Regulatory Rule Clarification (CEIG / TNERC)",
  "Document Intelligence & Checklist Extraction",
  "Application Dossier & Representation Drafting",
  "Statutory Deadline & Compliance Audit",
];

const DEPARTMENTS = [
  "Startup & MSME (StartupTN / MSME Dept)",
  "Energy & Power (TEDA / TANGEDCO / CEIG)",
  "Industries & Commerce (SIPCOT / GuidanCe)",
  "Environment & Pollution (TNPCB)",
  "Transport & Highway Authorities",
  "Commercial Taxes & Revenue",
];

const SOURCE_PREFERENCES = [
  "Official government sources preferred",
  "Official sources only; flag gaps where evidence is unavailable",
  "Official and secondary sources, clearly distinguished",
  "Use supplied notifications, guidelines or documents",
];

const OUTPUT_FORMATS = [
  "Structured Report with Sources",
  "Executive Action Plan & Timeline",
  "Document Checklist & Form Template",
  "Technical Representation Letter",
  "Comparative Analysis Matrix",
];

export function StateAiAssistantPage() {
  const initialForm = {
    companyApplicant: "Magnertia Private Limited",
    assistantId: "AIGA-2026-0001",
    assistantName: "Tamil Nadu EVSE Capital Subsidy & 11kV Feeder Feasibility Copilot",
    jurisdiction: "Tamil Nadu",
    aiTaskType: "Scheme & Incentive Discovery",
    relevantDepartment: "Startup & MSME (StartupTN / MSME Dept)",
    businessTopic: "EV Charging Infrastructure & Autonomous WPT Hardware Manufacturing",
    // Section 2
    primaryQuestion:
      "What capital subsidies and electrical tariff concessions are available under Tamil Nadu EV Policy 2026 for setting up a 100 kW wireless EVSE testing lab in Namakkal district?",
    desiredOutcome:
      "A comprehensive eligibility breakdown, eligible capital expenditure items, maximum subsidy cap, and required documents for GuidanCe Tamil Nadu single-window filing.",
    businessContext:
      "Magnertia is establishing an R&D and testing laboratory for magnetic resonance charging hardware in Namakkal with an estimated CAPEX of ₹1.4 Crore across power electronic test benches and high-voltage analyzers.",
    // Section 3
    sourcePreference: "Official government sources preferred",
    officialPortalUrl: "https://www.tn.gov.in/policy/ev_policy_2026.pdf / https://investingintamilnadu.com",
    schemeReference: "Tamil Nadu EV Policy 2026, Section 4.2 (Manufacturing Incentives)",
    outputFormat: "Structured Report with Sources",
    responseLanguage: "English",
    levelOfDetail: "Detailed",
    // Section 4
    internalOwner: "Head of Corporate Strategy & Regulatory Affairs",
    priority: "High",
    targetCompletionDate: "2026-11-20",
    humanReviewRequirement: "Required Before Action",
    classification: "Internal",
    taskStatus: "Draft",
    aiFindings:
      "Under Section 4.2 of TN EV Policy 2026:\n1. 25% Capital Subsidy on eligible equipment (capped at ₹35 Lakhs for MSME EVSE manufacturers).\n2. 100% Electricity Duty Exemption for 5 years on power purchased from TANGEDCO.\n3. 50% Stamp Duty concession on lease/purchase of land in SIPCOT/SIDCO parks.\n4. Required documentation: Audited project report, CEIG test readiness declaration, Form 1 Factory License application.",
    recommendedActions:
      "1. Reconcile testing equipment invoices to separate hardware from civil works.\n2. Apply via GuidanCe Single Window Portal under Category: EV Component Manufacturing.",
    internalNotes:
      "Assigned to Finance team to verify invoice depreciation schedules before single-window submission.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      assistantId: "AIGA-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("AI Assistant query and findings copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.assistantId.trim() || !form.primaryQuestion.trim()) {
      toast.error("Please enter Assistant ID and Primary Question.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`AI Query ${form.assistantId} saved to register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active AI query register copied as JSON");
  };

  const [asking, setAsking] = useState(false);
  const handleAskAi = async () => {
    if (!form.primaryQuestion.trim()) {
      toast.error("Please enter the primary question first.");
      return;
    }
    setAsking(true);
    try {
      const res = await askAssistant(
        "[]",
        `Answer this state government query for ${form.companyApplicant || "our company"} (${form.jurisdiction}). Task: ${form.aiTaskType}. Department: ${form.relevantDepartment}. Topic: ${form.businessTopic}.
Question: ${form.primaryQuestion}
Desired outcome: ${form.desiredOutcome}
Context: ${form.businessContext}
Answer as ${form.outputFormat}, ${form.levelOfDetail}, in ${form.responseLanguage}. Separate verified facts from assumptions and say what to confirm on the official portal. Don't fill any form fields.`,
      );
      if (!res.ok) toast.error(res.error);
      else {
        setForm((f) => ({ ...f, aiFindings: res.reply }));
        toast.success("AI findings added — please review them before saving.");
      }
    } catch {
      toast.error("Couldn't reach the AI. Please try again.");
    } finally {
      setAsking(false);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="AI Government Assistant"
      description="AI Research Copilot · Scheme eligibility matching, regulatory intelligence & drafting"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>ERP</span>
              <span>/</span>
              <span>Government Relations</span>
              <span>/</span>
              <span>AI Government Assistant</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 69</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Bot className="h-6 w-6 text-primary" />
              AI Government Assistant Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              AI-assisted government copilot for Tamil Nadu state affairs: scheme discovery, statutory eligibility screening, regulatory rule interpretation, and official representation drafting.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {form.taskStatus} · {form.aiTaskType}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.jurisdiction}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* AI Disclaimer Banner */}
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 text-xs text-foreground flex items-start gap-3 shadow-sm">
          <Sparkles className="h-4 w-4 shrink-0 text-primary mt-0.5" />
          <div>
            <span className="font-semibold text-foreground">Human-in-the-Loop Governance:</span> AI-generated research findings and policy interpretations must be verified against authentic Tamil Nadu Extraordinary Gazette notifications and statutory rules before making consequential investments or legal filings.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Assistant Configuration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company / Applicant</label>
                  <input
                    type="text"
                    value={form.companyApplicant}
                    onChange={(e) => setForm({ ...form, companyApplicant: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Assistant ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.assistantId}
                    onChange={(e) => setForm({ ...form, assistantId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Government Jurisdiction</label>
                  <input
                    type="text"
                    value={form.jurisdiction}
                    onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Assistant Name</label>
                <input
                  type="text"
                  value={form.assistantName}
                  onChange={(e) => setForm({ ...form, assistantName: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">AI Task Type</label>
                  <select
                    value={form.aiTaskType}
                    onChange={(e) => setForm({ ...form, aiTaskType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {TASK_TYPES.map((tt) => (
                      <option key={tt} value={tt}>
                        {tt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Relevant Department</label>
                  <select
                    value={form.relevantDepartment}
                    onChange={(e) => setForm({ ...form, relevantDepartment: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Business Topic</label>
                  <input
                    type="text"
                    value={form.businessTopic}
                    onChange={(e) => setForm({ ...form, businessTopic: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <BrainCircuit className="h-4 w-4 text-primary" />
                2. Government Query & Business Context
              </h2>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Primary Question / Instruction<RequiredMark /></label>
                <textarea
                  rows={3}
                  value={form.primaryQuestion}
                  onChange={(e) => setForm({ ...form, primaryQuestion: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm font-medium focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Desired Outcome</label>
                <textarea
                  rows={2}
                  value={form.desiredOutcome}
                  onChange={(e) => setForm({ ...form, desiredOutcome: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Business Context</label>
                <textarea
                  rows={2}
                  value={form.businessContext}
                  onChange={(e) => setForm({ ...form, businessContext: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none text-xs"
                />
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <BookOpen className="h-4 w-4 text-primary" />
                3. Evidence & Source Verification
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Source Preference</label>
                  <select
                    value={form.sourcePreference}
                    onChange={(e) => setForm({ ...form, sourcePreference: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {SOURCE_PREFERENCES.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Required Output Format</label>
                  <select
                    value={form.outputFormat}
                    onChange={(e) => setForm({ ...form, outputFormat: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {OUTPUT_FORMATS.map((of) => (
                      <option key={of} value={of}>
                        {of}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Official Portal / Source URL</label>
                  <input
                    type="text"
                    value={form.officialPortalUrl}
                    onChange={(e) => setForm({ ...form, officialPortalUrl: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Notification / GO / Scheme Reference</label>
                  <input
                    type="text"
                    value={form.schemeReference}
                    onChange={(e) => setForm({ ...form, schemeReference: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Bot className="h-4 w-4 text-primary" />
                4. AI Findings & Task Governance
              </h2>
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="text-xs font-medium text-muted-foreground block">AI Response / Research Findings</label>
                  <button
                    type="button"
                    onClick={handleAskAi}
                    disabled={asking}
                    className="rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary hover:bg-primary/20 transition-colors disabled:opacity-60"
                  >
                    {asking ? "Asking AI…" : "Get AI findings"}
                  </button>
                </div>
                <textarea
                  rows={5}
                  value={form.aiFindings}
                  onChange={(e) => setForm({ ...form, aiFindings: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none bg-secondary/10"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Recommended Follow-up / Action Items</label>
                <textarea
                  rows={2}
                  value={form.recommendedActions}
                  onChange={(e) => setForm({ ...form, recommendedActions: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Task Owner</label>
                  <input
                    type="text"
                    value={form.internalOwner}
                    onChange={(e) => setForm({ ...form, internalOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Target Completion Date</label>
                  <input
                    type="date"
                    value={form.targetCompletionDate}
                    onChange={(e) => setForm({ ...form, targetCompletionDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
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
                  5. AI Research Quality Checklist
                </h3>
                <span className="text-xs font-bold font-mono text-primary">{progressPercent}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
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

            {/* Live Assistant Task Preview */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                6. Assistant Task Preview & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Assistant ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.assistantId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Task Type:</span>
                  <span className="text-foreground font-semibold truncate max-w-[180px]">{form.aiTaskType}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Dept / Topic:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.relevantDepartment.split("(")[0]}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Output Format:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.outputFormat}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Owner / Priority:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.internalOwner} · {form.priority}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Target Date:</span>
                  <span className="text-primary font-bold">{form.targetCompletionDate || "Not set"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Review Control:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{form.humanReviewRequirement}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleAddToRegister}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Save AI Research Query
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
                AI Assistant Workflow
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">Ask:</strong> Define specific government query and desired output.</li>
                <li><strong className="text-foreground">Research:</strong> Identify responsible department & official scheme rules.</li>
                <li><strong className="text-foreground">Verify:</strong> Authenticate publication dates & subsidy eligibility caps.</li>
                <li><strong className="text-foreground">Review:</strong> Route findings to compliance and finance reviewers.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Government Scheme Eligibility & Benefit Calculator Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active AI Queries Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Bot className="h-4 w-4 text-primary" />
                Active AI Government Assistant Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Government queries, scheme eligibility research findings, and official representation drafts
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
                  <th className="py-2.5 px-3">Assistant ID</th>
                  <th className="py-2.5 px-3">Assistant Name & Task</th>
                  <th className="py-2.5 px-3">Primary Question</th>
                  <th className="py-2.5 px-3">Department</th>
                  <th className="py-2.5 px-3">Target Date</th>
                  <th className="py-2.5 px-3">Owner</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.assistantId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.assistantId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground truncate max-w-[200px]">{item.assistantName}</div>
                      <div className="text-[10px] text-muted-foreground">{item.aiTaskType}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground truncate max-w-[260px]">{item.primaryQuestion}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground">{item.relevantDepartment.split("(")[0]}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">{item.targetCompletionDate || "—"}</div>
                    </td>
                    <td className="py-2.5 px-3 text-foreground truncate max-w-[140px]">
                      {item.internalOwner}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-secondary text-secondary-foreground">
                        {item.taskStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.assistantId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove query"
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
