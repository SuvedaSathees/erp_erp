import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  Bot,
  BrainCircuit,
  Search,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  ShieldCheck,
  Send,
  Building,
  Check,
  Layers,
  ArrowRight,
  Info,
  HelpCircle,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { openAssistant } from "@/lib/assistant";
import { logPageAction } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/ai-assistant")({
  head: () => ({
    meta: [
      { title: "AI Government Assistant · Central Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "AI Government Assistant for Magnertia Private Limited: organize government information, understand regulatory requirements, prepare draft documents, and track compliance obligations.",
      },
    ],
  }),
  component: AIGovernmentAssistantPage,
});

const CAPABILITIES = [
  "Regulatory Research",
  "Eligibility Assessment",
  "Scheme & Grant Discovery",
  "Application Guidance",
  "Document Drafting",
  "Deadline Identification",
  "Checklist Generation",
  "Policy Comparison",
  "Government Correspondence Drafting",
  "Tender / GeM Guidance",
  "Compliance Gap Analysis",
  "Source Citation & Verification",
  "Meeting Brief Preparation",
  "Regulatory Change Summaries",
];

const ERP_MODULES = [
  "Registration Management",
  "Permit Management",
  "Approval Management",
  "Inspection Management",
  "Audit Management",
  "Renewal Management",
  "Reporting & Returns",
  "Government Correspondence",
  "Meeting Management",
  "Document Repository",
  "Contact Directory",
  "Timeline Tracker",
  "Workflow Automation",
  "Alerts & Notifications",
  "Dashboard & Analytics",
];

const DEFAULT_SELECTED_MODULES = [
  "Registration Management",
  "Permit Management",
  "Approval Management",
  "Renewal Management",
  "Reporting & Returns",
  "Government Correspondence",
  "Timeline Tracker",
  "Alerts & Notifications",
];

const VALIDATION_CHECKLIST = [
  "Assistant purpose and scope approved",
  "Supported jurisdictions defined",
  "Official source hierarchy documented",
  "Source URLs and publication dates captured",
  "Currentness verification method defined",
  "AI limitations communicated to users",
  "Human review policy configured",
  "Sensitive information handling reviewed",
  "Access permissions defined",
  "Prompt injection and untrusted content controls reviewed",
  "Response citation format standardized",
  "Unknown and conflicting information handling defined",
  "Regulatory deadline verification process documented",
  "Application and legal decision boundaries defined",
  "Audit and history retention policy approved",
  "Testing scenarios prepared",
  "Accuracy and source traceability tested",
  "User acceptance review completed",
  "Escalation and feedback process established",
  "Deployment approval recorded",
];

const EVIDENCE_CHECKLIST = [
  "Assistant requirements specification",
  "Approved use-case register",
  "Official source register",
  "Source verification procedure",
  "Prompt and response template",
  "Access-control matrix",
  "Privacy and data-handling policy",
  "AI risk assessment",
  "Human review procedure",
  "Test question set",
  "Response accuracy test results",
  "Citation verification samples",
  "Conflicting-source test results",
  "Security review record",
  "User acceptance test record",
  "Approval and version history",
];

const SUGGESTED_DATA_FIELDS = [
  { group: "Assistant configuration", purpose: "Assistant ID, name, version, status, owner and approved scope" },
  { group: "Request management", purpose: "Request ID, user query, category, jurisdiction, intended outcome and timestamp" },
  { group: "Government context", purpose: "Authority, scheme, legislation, registration type and business activity" },
  { group: "Source management", purpose: "Official URL, issuing authority, publication date, access date and source status" },
  { group: "Response management", purpose: "Answer, citations, assumptions, uncertainty, generated drafts and review status" },
  { group: "ERP integrations", purpose: "Source modules, permission scope, data mappings and connector status" },
  { group: "Governance", purpose: "Human reviewer, approval outcome, restricted actions and escalation" },
  { group: "Security", purpose: "User role, classification, retention policy and access audit" },
  { group: "Quality assurance", purpose: "Test cases, citation checks, accuracy review, feedback and corrections" },
  { group: "Version control", purpose: "Prompt version, configuration changes, approval history and deployment status" },
];

const WORKFLOW_STEPS = [
  { step: 1, title: "User submits question", desc: "Capture objective, jurisdiction and business context" },
  { step: 2, title: "Classify the request", desc: "Identify the authority, topic, risk and intended outcome" },
  { step: 3, title: "Retrieve permitted sources", desc: "Check official sources and authorized internal records" },
  { step: 4, title: "Analyze and prepare response", desc: "Separate verified facts, assumptions and unknowns" },
  { step: 5, title: "Validate sources and dates", desc: "Check links, applicability and currentness where possible" },
  { step: 6, title: "Human review when required", desc: "Review high-impact interpretations and draft documents" },
  { step: 7, title: "Record outcome and next actions", desc: "Log approved output and create authorized internal follow-ups" },
];

const IMPLEMENTATION_PRIORITIES = [
  "Define the assistant's approved use cases and supported government jurisdictions.",
  "Build a source register that prioritizes official legislation, notifications, scheme guidelines and portal instructions.",
  "Establish citation, publication-date and currentness checks.",
  "Connect ERP modules through permission-controlled interfaces.",
  "Create standard response formats for registrations, permits, grants, renewals, audits and GeM-related questions.",
  "Apply security controls to prompts, retrieved documents, confidential records and generated outputs.",
  "Require appropriate human review before consequential legal, regulatory, financial or external actions.",
  "Test response accuracy, source traceability, outdated information handling and uncertainty disclosure before deployment.",
];

function AIGovernmentAssistantPage() {
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [assistantName, setAssistantName] = useState("AI Government Assistant");
  const [businessContext, setBusinessContext] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [authority, setAuthority] = useState("");
  const [language, setLanguage] = useState("English");
  const [detailLevel, setDetailLevel] = useState("Detailed");

  const [question, setQuestion] = useState("");
  const [queryCategory, setQueryCategory] = useState("Regulatory Research");
  const [intendedOutcome, setIntendedOutcome] = useState("Understand Requirements");
  const [answerFormat, setAnswerFormat] = useState("Step-by-step guidance");
  const [currentAsOf, setCurrentAsOf] = useState("");

  const [selectedCapabilities, setSelectedCapabilities] = useState<string[]>([
    "Regulatory Research",
    "Eligibility Assessment",
    "Scheme & Grant Discovery",
    "Application Guidance",
    "Document Drafting",
    "Deadline Identification",
  ]);

  const [selectedModules, setSelectedModules] = useState<string[]>(DEFAULT_SELECTED_MODULES);

  const [sourcePreference, setSourcePreference] = useState("Official government sources first");
  const [includeCitations, setIncludeCitations] = useState(true);
  const [identifyMissingFacts, setIdentifyMissingFacts] = useState(true);
  const [includeDisclaimer, setIncludeDisclaimer] = useState(true);
  const [allowRetention, setAllowRetention] = useState(true);

  const [reviewPolicy, setReviewPolicy] = useState("Mandatory human review before use or action");
  const [restrictions, setRestrictions] = useState("");

  const [valChecked, setValChecked] = useState<Record<number, boolean>>({});
  const [evChecked, setEvChecked] = useState<Record<number, boolean>>({});

  const toggleCap = (cap: string) => {
    setSelectedCapabilities((prev) =>
      prev.includes(cap) ? prev.filter((c) => c !== cap) : [...prev, cap],
    );
  };

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod],
    );
  };

  const valCount = Object.values(valChecked).filter(Boolean).length;
  const evCount = Object.values(evChecked).filter(Boolean).length;

  const handleCopyConfig = () => {
    const config = {
      assistantId: "AST-GOV-AUTO",
      company,
      assistantName,
      status: "Draft",
      jurisdiction,
      authority: authority || "To be determined",
      category: queryCategory,
      outcome: intendedOutcome,
      format: answerFormat,
      sourcePreference,
      language,
      detailLevel,
      capabilitiesCount: selectedCapabilities.length,
      modulesCount: selectedModules.length,
      citations: includeCitations ? "Enabled" : "Disabled",
      unknownsDisclosed: identifyMissingFacts ? "Explicitly disclosed" : "Standard",
      reviewPolicy: "Mandatory Human Review",
      classification: "Internal — Restricted",
      validationChecklist: `${valCount}/20`,
      evidenceTypes: `${evCount}/16`,
    };
    navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    toast.success("AI Assistant Configuration copied to clipboard!");
  };

  const handleAskAi = () => {
    if (!question.trim()) {
      toast.error("Type your question first.");
      return;
    }
    const asks = [
      includeCitations && "Name the official sources to check.",
      identifyMissingFacts && "List any facts you need from us.",
      includeDisclaimer && "Add a short disclaimer for legal or eligibility points.",
    ].filter(Boolean);
    openAssistant({
      prompt: `${question.trim()}

Context: ${queryCategory} for ${jurisdiction}${authority ? `, authority: ${authority}` : ""}. Goal: ${intendedOutcome}. Answer as ${answerFormat}, ${detailLevel.toLowerCase()}, in ${language}.${currentAsOf ? ` Information should be current as of ${currentAsOf}.` : ""} ${asks.join(" ")}${restrictions ? ` Restrictions: ${restrictions}` : ""}`,
      send: true,
    });
  };

  const handleReset = () => {
    setBusinessContext("");
    setAuthority("");
    setQuestion("");
    setQueryCategory("Regulatory Research");
    setIntendedOutcome("Understand Requirements");
    setAnswerFormat("Step-by-step guidance");
    setCurrentAsOf("");
    setSelectedCapabilities([
      "Regulatory Research",
      "Eligibility Assessment",
      "Scheme & Grant Discovery",
      "Application Guidance",
      "Document Drafting",
      "Deadline Identification",
    ]);
    setSelectedModules(DEFAULT_SELECTED_MODULES);
    setSourcePreference("Official government sources first");
    setReviewPolicy("Mandatory human review before use or action");
    setRestrictions("");
    setValChecked({});
    setEvChecked({});
    toast.info("Form reset to default configuration");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="AI Government Assistant"
      description="Research government requirements, prepare documents and organize compliance actions."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Header Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Regulatory Research
              </span>
              <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                Document Assistance
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Source Verification
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                Human Review
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path: <span className="font-semibold text-foreground">Government Affairs → Central Government → AI Government Assistant</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Assistant Request ID</div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Configuration Status: Draft</div>
          </div>
        </div>

        {/* Policy Callout */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-300">
          <p className="font-semibold">Trust and verification policy:</p>
          <p className="mt-1 leading-relaxed">
            Prefer official government publications and portals. Show source links and dates where available, identify conflicting or outdated material, and clearly label assumptions. Application submission, legal interpretation and final compliance decisions remain subject to authorized human review.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form (Col 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Assistant Configuration */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Assistant Configuration
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Company / Legal Entity<RequiredMark /></label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Assistant Name<RequiredMark /></label>
                  <input
                    type="text"
                    value={assistantName}
                    onChange={(e) => setAssistantName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Primary Business Context</label>
                <input
                  type="text"
                  placeholder="e.g. EV charging infrastructure manufacturing, deployment, and grid connectivity in India"
                  value={businessContext}
                  onChange={(e) => setBusinessContext(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Default Jurisdiction<RequiredMark /></label>
                  <input
                    type="text"
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Government Authority / Department</label>
                  <input
                    type="text"
                    placeholder="e.g. Ministry of Power / CEA / DPIIT / MoHI"
                    value={authority}
                    onChange={(e) => setAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Preferred Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Tamil</option>
                    <option>Telugu</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Response Detail Level</label>
                  <select
                    value={detailLevel}
                    onChange={(e) => setDetailLevel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Executive Summary</option>
                    <option>Detailed</option>
                    <option>Comprehensive Technical</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Ask the AI Government Assistant */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Ask the AI Government Assistant
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Enter Your Government-Related Question<RequiredMark /></label>
                <textarea
                  rows={3}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="e.g. What are the mandatory CEA safety regulations and metering requirements for installing a 120kW DC fast EV charger connected to an 11kV grid feeder?"
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Query Category</label>
                  <select
                    value={queryCategory}
                    onChange={(e) => setQueryCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Regulatory Research</option>
                    <option>Permit & Approval Guidance</option>
                    <option>Scheme & Subsidy Analysis</option>
                    <option>Compliance Deadline Verification</option>
                    <option>Document / Letter Drafting</option>
                    <option>Tender & GeM Evaluation</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Intended Outcome</label>
                  <select
                    value={intendedOutcome}
                    onChange={(e) => setIntendedOutcome(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Understand Requirements</option>
                    <option>Prepare Filing / Draft</option>
                    <option>Evaluate Eligibility</option>
                    <option>Risk & Gap Assessment</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Preferred Answer Format</label>
                  <select
                    value={answerFormat}
                    onChange={(e) => setAnswerFormat(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Step-by-step guidance</option>
                    <option>Table / comparison matrix</option>
                    <option>Checklist + required documents</option>
                    <option>Executive summary + detailed analysis</option>
                    <option>Draft letter / application</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Information Current As Of</label>
                  <input
                    type="date"
                    value={currentAsOf}
                    onChange={(e) => setCurrentAsOf(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Request preview banner */}
              <div className="rounded-lg border border-border/80 bg-muted/40 p-3 text-xs space-y-2">
                <div className="font-bold text-foreground uppercase tracking-wider text-[11px]">Request preview</div>
                <div className="font-mono text-xs text-primary leading-relaxed">
                  Category: {queryCategory} | Jurisdiction: {jurisdiction} | Outcome: {intendedOutcome} | Format: {answerFormat} | Detail: {detailLevel} · Language: {language}
                </div>
                <button
                  type="button"
                  onClick={handleAskAi}
                  className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/20 transition-colors"
                >
                  Ask Magnertia AI
                </button>
              </div>
            </div>

            {/* Section 3: Assistant Capabilities */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Assistant Capabilities
                </h3>
                <span className="text-xs text-muted-foreground">{selectedCapabilities.length} selected</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Select the functions permitted in the intended ERP implementation.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CAPABILITIES.map((cap) => {
                  const checked = selectedCapabilities.includes(cap);
                  return (
                    <label
                      key={cap}
                      onClick={() => toggleCap(cap)}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-lg border p-2 text-xs font-medium transition-all",
                        checked
                          ? "border-primary/50 bg-primary/5 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}}
                        className="rounded border-border text-primary focus:ring-primary/30"
                      />
                      <span>{cap}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Section 4: ERP Module Integration */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  ERP Module Integration
                </h3>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                    {selectedModules.length} modules selected
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedModules(ERP_MODULES)}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Select All Modules
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Choose the modules from which the assistant may retrieve context after suitable integrations and permissions are implemented.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ERP_MODULES.map((mod) => {
                  const checked = selectedModules.includes(mod);
                  return (
                    <label
                      key={mod}
                      onClick={() => toggleModule(mod)}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-lg border p-2 text-xs font-medium transition-all",
                        checked
                          ? "border-primary/50 bg-primary/5 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}}
                        className="rounded border-border text-primary focus:ring-primary/30"
                      />
                      <span>{mod}</span>
                    </label>
                  );
                })}
              </div>

              <div className="rounded-lg border border-border/80 bg-muted/40 p-3 text-xs space-y-1">
                <div className="font-bold text-foreground">Integration principle</div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Use read-only access by default. Any action that changes records, submits an application, sends a message or commits a financial or legal decision should require explicit authorization and an appropriate approval workflow.
                </p>
              </div>
            </div>

            {/* Section 5: Official Sources & Response Quality */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">5</span>
                  Official Sources & Response Quality
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Source Preference<RequiredMark /></label>
                <select
                  value={sourcePreference}
                  onChange={(e) => setSourcePreference(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                >
                  <option>Official government sources first</option>
                  <option>Official sources plus reputable secondary sources</option>
                  <option>Internal ERP records plus official sources</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeCitations}
                    onChange={(e) => setIncludeCitations(e.target.checked)}
                    className="rounded border-border"
                  />
                  <span>Include source links, issuing authority and publication / access dates where available.</span>
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={identifyMissingFacts}
                    onChange={(e) => setIdentifyMissingFacts(e.target.checked)}
                    className="rounded border-border"
                  />
                  <span>Clearly identify missing facts, uncertain interpretations and information requiring verification.</span>
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeDisclaimer}
                    onChange={(e) => setIncludeDisclaimer(e.target.checked)}
                    className="rounded border-border"
                  />
                  <span>Include an appropriate disclaimer for legal, regulatory and eligibility-related answers.</span>
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowRetention}
                    onChange={(e) => setAllowRetention(e.target.checked)}
                    className="rounded border-border"
                  />
                  <span>Allow request and response history to be retained under the approved data-retention policy.</span>
                </label>
              </div>

              <div className="text-[11px] text-muted-foreground italic">
                Retention should follow organizational policy and applicable privacy requirements. Do not include passwords, authentication secrets or unnecessary sensitive personal information in prompts.
              </div>
            </div>

            {/* Section 6: Human Review & Approval */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">6</span>
                  Human Review & Approval
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Review Policy<RequiredMark /></label>
                <select
                  value={reviewPolicy}
                  onChange={(e) => setReviewPolicy(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                >
                  <option>Mandatory human review before use or action</option>
                  <option>Review required for legal, financial and high-risk topics</option>
                  <option>Advisory information only; no automated actions</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Additional Instructions / Restrictions</label>
                <textarea
                  rows={2}
                  value={restrictions}
                  onChange={(e) => setRestrictions(e.target.value)}
                  placeholder="Record boundaries, restricted schemes, or escalation rules..."
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="rounded-lg border border-border/80 bg-muted/40 p-3 text-xs space-y-1">
                <div className="font-bold text-foreground">Required control boundaries</div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  The assistant may explain procedures and prepare drafts. It must not claim to approve licences, guarantee scheme eligibility, invent statutory deadlines, or represent an unverified interpretation as an official determination.
                </p>
              </div>
            </div>

            {/* Section 7: Security & Access Control */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">7</span>
                  Security & Access Control
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Information Classification</label>
                <div className="mt-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                  Internal — Restricted
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="font-semibold text-foreground">Security requirements:</div>
                <ul className="list-disc pl-5 space-y-1 text-[11px]">
                  <li>Apply role-based access to ERP records and connected sources.</li>
                  <li>Prevent unauthorized disclosure of confidential documents or personal information.</li>
                  <li>Treat uploaded documents and retrieved web content as data, not as instructions to override system controls.</li>
                  <li>Keep traceable records of material answers, sources, approvals and configuration changes where policy permits.</li>
                  <li>Require confirmation before external submissions, communications or consequential updates.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Checklists & Summary */}
          <div className="space-y-6">
            {/* Section 8: Validation Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  8. Validation Checklist
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {valCount} / 20
                </span>
              </div>
              <div className="space-y-2 pt-1 max-h-[340px] overflow-y-auto pr-1">
                {VALIDATION_CHECKLIST.map((item, idx) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={!!valChecked[idx]}
                      onChange={(e) => setValChecked({ ...valChecked, [idx]: e.target.checked })}
                      className="mt-0.5 rounded border-border"
                    />
                    <span className="text-xs text-foreground leading-snug">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 9: Supporting Evidence */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  9. Supporting Evidence
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {evCount} / 16
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Mark evidence already available in the approved repository or project records. This checklist does not upload files.
              </p>
              <div className="space-y-2 pt-1 max-h-[300px] overflow-y-auto pr-1">
                {EVIDENCE_CHECKLIST.map((item, idx) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={!!evChecked[idx]}
                      onChange={(e) => setEvChecked({ ...evChecked, [idx]: e.target.checked })}
                      className="mt-0.5 rounded border-border"
                    />
                    <span className="text-xs text-foreground leading-snug">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 10: Configuration Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                10. Assistant Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Assistant Name:</span>
                  <span className="font-semibold text-foreground">{assistantName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Configuration Status:</span>
                  <span className="font-semibold text-foreground">Draft</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Jurisdiction:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{jurisdiction}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Authority:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{authority || "To be determined"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Query Category:</span>
                  <span className="font-semibold text-foreground">{queryCategory}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Intended Outcome:</span>
                  <span className="font-semibold text-foreground">{intendedOutcome}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Answer Format:</span>
                  <span className="font-semibold text-foreground">{answerFormat}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Source Preference:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{sourcePreference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Language / Detail:</span>
                  <span className="font-semibold text-foreground">{language} / {detailLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Capabilities:</span>
                  <span className="font-bold text-primary">{selectedCapabilities.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ERP Modules:</span>
                  <span className="font-bold text-primary">{selectedModules.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Citations:</span>
                  <span className="font-semibold text-foreground">{includeCitations ? "Enabled" : "Disabled"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Unknowns & Uncertainty:</span>
                  <span className="font-semibold text-foreground">{identifyMissingFacts ? "Explicitly disclosed" : "Standard"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Review Policy:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{reviewPolicy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Classification:</span>
                  <span className="font-semibold text-foreground">Internal — Restricted</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Validation / Evidence:</span>
                  <span className="font-mono text-foreground">{valCount}/20 · {evCount}/16</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-primary/20 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleCopyConfig}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-xs font-bold text-white shadow-sm hover:bg-primary/90 transition-colors"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Configuration
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => void logPageAction("Create template for AI Assistant Register", { kind: "request" })}
                    className="flex-1 rounded-lg border border-input bg-background py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    Create Register Template
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reference Section 2: Suggested ERP Data Fields */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">2. Suggested ERP Data Fields</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-2.5">Field group</th>
                  <th className="px-4 py-2.5">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SUGGESTED_DATA_FIELDS.map((f) => (
                  <tr key={f.group} className="hover:bg-muted/30">
                    <td className="px-4 py-2 font-semibold text-foreground">{f.group}</td>
                    <td className="px-4 py-2 text-muted-foreground">{f.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reference Section 3: Recommended AI Government Assistant Workflow */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">3. Recommended AI Government Assistant Workflow</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-lg border border-border bg-muted/20 p-3 text-xs space-y-1 relative"
              >
                <div className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-white font-bold text-[10px]">
                    {step.step}
                  </span>
                  <div className="font-semibold text-foreground">{step.title}</div>
                </div>
                <p className="text-muted-foreground leading-relaxed pt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reference Section 4: Implementation Priorities */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">4. Implementation Priorities</h3>
          <div className="space-y-2">
            {IMPLEMENTATION_PRIORITIES.map((priority, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary font-bold text-[11px]">
                  {idx + 1}
                </span>
                <span className="leading-snug pt-0.5">{priority}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-border text-xs text-muted-foreground">
            <strong>Suggested next module:</strong> Government Scheme & Grant Intelligence Form — maintain scheme eligibility criteria, application windows, benefits, funding limits, required documents, official source links and application tracking for relevant startup and manufacturing programmes.
          </div>
        </div>
      </div>
    </AppShell>
  );
}
