import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Landmark,
  Building,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Plus,
  Trash2,
  Eye,
  ShieldCheck,
  Send,
  User,
  Phone,
  Mail,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/central/central-government/secretariat")({
  head: () => ({
    meta: [
      { title: "Secretariat Management · Central Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage interactions with Central Government secretariats, Cabinet Secretariat, PMO, department coordination, official representations, petitions, meeting requests, file references, follow-ups, and action tracking.",
      },
    ],
  }),
  component: SecretariatPage,
});

const EVIDENCE_ITEMS = [
  "Representation / Petition Draft",
  "Company Profile and Incorporation Details",
  "Relevant Government Order / Notification",
  "Project Proposal / Detailed Project Report",
  "Technical Proposal / Presentation",
  "Cost Estimate / Financial Information",
  "Previous Correspondence",
  "Department Response / Action Taken Note",
];

const VALIDATION_ITEMS = [
  "Correct government and Secretariat office identified",
  "Department jurisdiction verified",
  "Subject and requested action clearly stated",
  "Official contact details verified",
  "Representation reviewed internally",
  "Supporting documents checked",
  "Confidential information handled appropriately",
  "Submission method and receipt tracking identified",
  "Follow-up owner and date assigned",
  "Closure outcome documented when complete",
];

interface FollowUpNote {
  id: string;
  date: string;
  author: string;
  note: string;
}

export function SecretariatPage() {
  const initialForm = {
    company: "Magnertia Private Limited",
    centralOffice: "Cabinet Secretariat / Central Ministry Secretariat",
    jurisdictionLevel: "Central Government — New Delhi",
    recordType: "Government Representation",
    subject: "",
    fileNumber: "",
    priority: "Normal" as "Low" | "Normal" | "High" | "Urgent",
    // Section 2
    department: "",
    responsibleOwner: "Vignesh Rajan (Compliance Lead)",
    officialName: "",
    officialDesignation: "",
    officialPhone: "",
    officialEmail: "",
    // Section 3
    purpose: "",
    requestedAction: "",
    internalNotes: "",
    // Section 4
    submissionDate: "",
    nextFollowUpDate: "",
    status: "Draft — not submitted",
  };

  const [form, setForm] = useState(initialForm);
  const [evidenceChecked, setEvidenceChecked] = useState<Record<number, boolean>>({});
  const [validationChecked, setValidationChecked] = useState<Record<number, boolean>>({});
  const [followUpNotes, setFollowUpNotes] = useState<FollowUpNote[]>([
    {
      id: "1",
      date: "2026-03-01",
      author: "Vignesh Rajan",
      note: "Drafted formal representation for wireless EV charging corridor pilot deployment.",
    },
  ]);
  const [newNote, setNewNote] = useState("");

  const completedEvidence = Object.values(evidenceChecked).filter(Boolean).length;
  const completedValidation = Object.values(validationChecked).filter(Boolean).length;

  const toggleEvidence = (index: number) => {
    setEvidenceChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleValidation = (index: number) => {
    setValidationChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleAddNote = () => {
    if (!newNote.trim()) {
      toast.error("Please enter a note before adding.");
      return;
    }
    const note: FollowUpNote = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      author: form.responsibleOwner || "Current User",
      note: newNote.trim(),
    };
    setFollowUpNotes((prev) => [note, ...prev]);
    setNewNote("");
    toast.success("Follow-up note added.");
  };

  const handleRemoveNote = (id: string) => {
    setFollowUpNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleCopy = () => {
    const payload = {
      ...form,
      followUpNotes,
      evidenceChecklist: evidenceChecked,
      validationChecklist: validationChecked,
      copiedAt: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Secretariat record copied to clipboard as JSON.");
  };

  const handleReset = () => {
    setForm(initialForm);
    setEvidenceChecked({});
    setValidationChecked({});
    setNewNote("");
    toast.info("Form has been reset to defaults.");
  };

  return (
    <AppShell
      title="Secretariat"
      breadcrumb="Central Government › Secretariat"
      description="Central Government Affairs · Correspondence, representations and follow-ups"
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Header Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Secretariat Record ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">SEC-CG-2026-0001</div>
            <div className="text-xs text-primary font-medium mt-1">Status: {form.status}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Internal Review</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedValidation} / {VALIDATION_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Validation gates passed</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidence} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Supporting artifacts</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Priority / Level</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.priority}</div>
            <div className="text-xs text-muted-foreground mt-1">Central Government</div>
          </div>
        </div>

        {/* Section 1: Record Identification */}
        <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-foreground">1. Record Identification</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Company / Legal Entity *</label>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Secretariat / Government Office *</label>
              <input
                type="text"
                value={form.centralOffice}
                onChange={(e) => setForm({ ...form, centralOffice: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Record Type *</label>
              <select
                value={form.recordType}
                onChange={(e) => setForm({ ...form, recordType: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              >
                <option>Government Representation</option>
                <option>Formal Petition</option>
                <option>Policy Consultation Response</option>
                <option>Meeting Request</option>
                <option>Inter-Departmental Clarification</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Government File / Reference Number</label>
              <input
                type="text"
                placeholder="e.g. CAB-SEC/2026/F-891"
                value={form.fileNumber}
                onChange={(e) => setForm({ ...form, fileNumber: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-muted-foreground">Subject / Matter Title *</label>
              <input
                type="text"
                placeholder="e.g. Representation for Integration of Autonomous Wireless EVSE in National Highways Infrastructure"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Department & Official Directory */}
        <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-foreground">2. Department & Official Directory</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Department / Administrative Wing *</label>
              <input
                type="text"
                placeholder="e.g. Ministry of Heavy Industries / Auto & EV Division"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Responsible ERP Owner *</label>
              <input
                type="text"
                value={form.responsibleOwner}
                onChange={(e) => setForm({ ...form, responsibleOwner: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Official Name</label>
              <input
                type="text"
                placeholder="e.g. Shri Rajesh Verma, IAS"
                value={form.officialName}
                onChange={(e) => setForm({ ...form, officialName: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Designation</label>
              <input
                type="text"
                placeholder="e.g. Joint Secretary"
                value={form.officialDesignation}
                onChange={(e) => setForm({ ...form, officialDesignation: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Official Contact Number</label>
              <input
                type="text"
                placeholder="+91-11-2306xxxx"
                value={form.officialPhone}
                onChange={(e) => setForm({ ...form, officialPhone: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Official Email</label>
              <input
                type="email"
                placeholder="officer@nic.in"
                value={form.officialEmail}
                onChange={(e) => setForm({ ...form, officialEmail: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Representation & Government Request */}
        <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-foreground">3. Representation & Government Request</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Purpose / Background *</label>
              <textarea
                rows={3}
                placeholder="Explain background context, company capabilities, technological advantages, and operational facts."
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Requested Government Action</label>
              <textarea
                rows={2}
                placeholder="Specific relief, policy clarification, pilot sanction, or inter-ministerial coordination requested."
                value={form.requestedAction}
                onChange={(e) => setForm({ ...form, requestedAction: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Submission & Follow-up Tracker */}
        <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-foreground">4. Submission & Follow-up Tracker</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Submission Date</label>
              <input
                type="date"
                value={form.submissionDate}
                onChange={(e) => setForm({ ...form, submissionDate: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Next Follow-up Date</label>
              <input
                type="date"
                value={form.nextFollowUpDate}
                onChange={(e) => setForm({ ...form, nextFollowUpDate: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Current Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
              >
                <option>Draft — not submitted</option>
                <option>Under Internal Review</option>
                <option>Ready for Submission</option>
                <option>Submitted — awaiting acknowledgement</option>
                <option>Acknowledged by office</option>
                <option>Under Department Review</option>
                <option>Action Required</option>
                <option>Response Received</option>
                <option>Closed</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-border/60">
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2">Follow-up History</h4>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="Add dated follow-up note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs bg-background border border-border rounded-lg"
              />
              <button
                onClick={handleAddNote}
                className="px-3 py-1.5 text-xs font-medium bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1 cursor-pointer"
              >
                <Plus className="h-3 w-3" /> Add Note
              </button>
            </div>

            <div className="space-y-2">
              {followUpNotes.map((note) => (
                <div key={note.id} className="p-2.5 rounded-lg bg-muted/40 border border-border/60 flex items-start justify-between text-xs">
                  <div>
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <span>{note.date}</span>
                      <span className="text-muted-foreground text-[11px]">· {note.author}</span>
                    </div>
                    <p className="text-muted-foreground mt-0.5">{note.note}</p>
                  </div>
                  <button onClick={() => handleRemoveNote(note.id)} className="text-muted-foreground hover:text-rose-600 p-1">
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 5: Checklists */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-foreground mb-3">5. Supporting Documents & Evidence</h3>
            <div className="space-y-2">
              {EVIDENCE_ITEMS.map((item, idx) => (
                <label key={idx} className="flex items-center gap-2 text-xs cursor-pointer hover:bg-muted/30 p-1 rounded">
                  <input
                    type="checkbox"
                    checked={!!evidenceChecked[idx]}
                    onChange={() => toggleEvidence(idx)}
                    className="rounded text-primary focus:ring-primary h-3.5 w-3.5"
                  />
                  <span className={cn(evidenceChecked[idx] && "font-semibold text-foreground")}>{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-foreground mb-3">6. Validation & Internal Review</h3>
            <div className="space-y-2">
              {VALIDATION_ITEMS.map((item, idx) => (
                <label key={idx} className="flex items-center gap-2 text-xs cursor-pointer hover:bg-muted/30 p-1 rounded">
                  <input
                    type="checkbox"
                    checked={!!validationChecked[idx]}
                    onChange={() => toggleValidation(idx)}
                    className="rounded text-primary focus:ring-primary h-3.5 w-3.5"
                  />
                  <span className={cn(validationChecked[idx] && "font-semibold text-foreground")}>{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-border/60">
          <div className="text-xs text-muted-foreground">
            Prototype only: values and follow-up notes are held in this current form view.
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
              <Copy className="h-3.5 w-3.5" /> Copy Record Data
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

