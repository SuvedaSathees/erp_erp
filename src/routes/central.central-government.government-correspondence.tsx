import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Mail,
  Send,
  FileText,
  Calendar,
  Clock,
  Building2,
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
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/government-correspondence")({
  head: () => ({
    meta: [
      { title: "Government Correspondence · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register official communications, track response obligations, and maintain correspondence evidence for Magnertia Private Limited.",
      },
    ],
  }),
  component: GovernmentCorrespondencePage,
});

const CHECKLIST_ITEMS = [
  "Correspondence direction and type classified",
  "Issuing / receiving authority identified",
  "Official reference number recorded, if available",
  "Subject and purpose recorded",
  "Received / sent date verified",
  "Response deadline verified from official source, if applicable",
  "Responsible owner assigned",
  "Reviewer / authorized signatory identified, if required",
  "Related application / licence / permit linked",
  "Supporting records collected",
  "Draft response prepared, if required",
  "Internal review completed",
  "Required approval obtained",
  "Response dispatched through authorized channel",
  "Dispatch proof or submission acknowledgement retained",
  "Authority acknowledgement / reply tracked",
  "Follow-up action completed",
  "Final correspondence and attachments archived",
  "Linked ERP registers updated",
  "Closure status verified with evidence",
];

const EVIDENCE_ITEMS = [
  "Original incoming letter / notice",
  "Outgoing letter / representation",
  "Email thread / official portal message",
  "Government reference / docket number",
  "Application / licence / permit reference",
  "Enclosures and supporting documents",
  "Internal briefing / review notes",
  "Legal or compliance review, if applicable",
  "Approved draft / sign-off",
  "Dispatch receipt / portal submission proof",
  "Acknowledgement of receipt",
  "Authority reply / decision",
  "Clarification request / query",
  "Response / supplementary submission",
  "Meeting minutes / discussion record",
  "Payment receipt, if applicable",
  "Follow-up reminders / call records",
  "Final closure note",
];

const CHANNELS = ["Email", "Official Portal / NSWS", "Speed Post / Registered Post", "Physical Hand Delivery"];

export function GovernmentCorrespondencePage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "CORR-CG-2026-0001",
    direction: "Incoming",
    correspondenceType: "Official Letter",
    category: "Regulatory & Compliance",
    jurisdiction: "Central Government",
    authority: "Ministry of Power / Central Electricity Authority",
    contactOfficer: "Director (Technical & Grid Standards)",
    docketNo: "CEA-TS-2026/8841-A",
    subject: "",
    linkedRecord: "PRM-CG-2026-0001",
    // Section 2
    dateReceived: "",
    dateSent: "",
    responseDeadline: "",
    priority: "Medium",
    // Section 3
    owner: "Vignesh Rajan (Compliance Lead)",
    department: "Government Affairs",
    reviewer: "Head of Legal & Regulatory",
    signatory: "Managing Director",
    channel: "Official Portal / NSWS",
    progress: "Not Started",
    nextAction: "Draft response clarifying safety interlocks on inductive charging test installations",
    summary: "Letter requesting technical test data under Central Electricity Authority Wireless Safety Guidelines.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "dates" | "review" | "checklist">("register");

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const completedEvidenceCount = Object.values(checkedEvidence).filter(Boolean).length;

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleEvidence = (idx: number) => {
    setCheckedEvidence((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, checklist: checkedItems, evidence: checkedEvidence }, null, 2));
    toast.success("Correspondence record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Government Correspondence"
      breadcrumb="Central Government › Government Correspondence"
      description="Register official communications, track response obligations, and maintain correspondence evidence."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Docket Reference</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Direction: {form.direction}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Handling Checklist</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Actions verified</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Communications archived</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Response Progress</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.progress}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.channel}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Correspondence Identification
          </button>
          <button
            onClick={() => setActiveTab("dates")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "dates" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Dates & Response Schedule
          </button>
          <button
            onClick={() => setActiveTab("review")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "review" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Ownership & Summary
          </button>
          <button
            onClick={() => setActiveTab("checklist")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "checklist" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            4. Checklist & Evidence
          </button>
        </div>

        {/* Tab 1 */}
        {activeTab === "register" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">1. Correspondence Identification</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Company / Legal Entity<RequiredMark /></label>
                <input
                  type="text"
                  value={form.legalEntity}
                  onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Correspondence Direction<RequiredMark /></label>
                <select
                  value={form.direction}
                  onChange={(e) => setForm({ ...form, direction: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Incoming</option>
                  <option>Outgoing</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Correspondence Type<RequiredMark /></label>
                <select
                  value={form.correspondenceType}
                  onChange={(e) => setForm({ ...form, correspondenceType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Official Letter</option>
                  <option>Show Cause Notice / Inquiry</option>
                  <option>Representation / Petition</option>
                  <option>Hearing Notice</option>
                  <option>Information Request</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Issuing / Receiving Authority<RequiredMark /></label>
                <input
                  type="text"
                  value={form.authority}
                  onChange={(e) => setForm({ ...form, authority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Department / Officer / Contact</label>
                <input
                  type="text"
                  value={form.contactOfficer}
                  onChange={(e) => setForm({ ...form, contactOfficer: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Reference / Docket No.</label>
                <input
                  type="text"
                  value={form.docketNo}
                  onChange={(e) => setForm({ ...form, docketNo: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Subject / Title<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Clarification regarding High-Power Wireless EVSE Grid Interconnection Guidelines"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "dates" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Dates, Priority & Response Schedule</h3>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-700 dark:text-amber-300">
              <strong>Deadline control:</strong> Record the deadline stated by the authority. Keep internal target date separate. For notices or hearings, promptly escalate short deadlines to legal counsel.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Date Received</label>
                <input
                  type="date"
                  value={form.dateReceived}
                  onChange={(e) => setForm({ ...form, dateReceived: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Date Sent / Issued</label>
                <input
                  type="date"
                  value={form.dateSent}
                  onChange={(e) => setForm({ ...form, dateSent: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Response / Action Deadline</label>
                <input
                  type="date"
                  value={form.responseDeadline}
                  onChange={(e) => setForm({ ...form, responseDeadline: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Business Priority<RequiredMark /></label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical / Urgent</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "review" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Ownership, Review & Communication</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Responsible Owner</label>
                <input
                  type="text"
                  value={form.owner}
                  onChange={(e) => setForm({ ...form, owner: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Communication Channel</label>
                <select
                  value={form.channel}
                  onChange={(e) => setForm({ ...form, channel: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {CHANNELS.map((ch) => (
                    <option key={ch}>{ch}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Response Progress</label>
                <select
                  value={form.progress}
                  onChange={(e) => setForm({ ...form, progress: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Not Started</option>
                  <option>Drafting Response</option>
                  <option>Under Legal Review</option>
                  <option>Dispatched — Awaiting Ack</option>
                  <option>Closed with Ack</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Authorized Signatory</label>
                <input
                  type="text"
                  value={form.signatory}
                  onChange={(e) => setForm({ ...form, signatory: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Correspondence Summary / Internal Notes</label>
                <textarea
                  rows={2}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4 */}
        {activeTab === "checklist" && (
          <div className="space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">4. Correspondence Handling Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Select items supported by records or dispatch receipts.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedItems[idx]}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className={cn(checkedItems[idx] && "font-semibold text-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">5. Supporting Documents & Evidence</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark evidence categories verified and filed.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {EVIDENCE_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedEvidence[idx]}
                      onChange={() => toggleEvidence(idx)}
                      className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className={cn(checkedEvidence[idx] && "font-semibold text-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-border/60">
          <div className="text-xs text-muted-foreground">
            Prototype only: this form does not send letters or file legal responses.
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-medium border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Form
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" /> Copy Correspondence Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

