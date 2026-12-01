import { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { AlertTriangle, Bot, CheckCircle2, FileText, Loader2, Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { readAgentDocumentFn, saveAgentEntryFn } from "@/lib/agentFns.server";
import { AGENT_ACCEPT, AGENT_MAX_BYTES, AGENT_TARGETS, targetFor, type AgentDocType, type AgentDraft, type AgentLine } from "@/lib/agent";
import { fileToBase64 } from "@/lib/assistant";
import { useViewer } from "@/lib/viewer";

/*
 * The ERP agent: a separate helper from Ask AI. Attach a bill or order, the agent reads it and prepares
 * the entry (Accounts Payable / Receivable invoice, sales order or purchase order). The person checks it
 * and presses Confirm; only then is it saved, with the original file attached.
 */

type Phase =
  | { step: "pick" }
  | { step: "reading" }
  | { step: "review"; summary: string; warnings: string[]; match: string | null; duplicate: string | null }
  | { step: "saving" }
  | { step: "done"; message: string; path: string; label: string };

const TYPE_OPTIONS: { value: AgentDocType; label: string }[] = [
  ...Object.entries(AGENT_TARGETS).map(([value, t]) => ({ value: value as AgentDocType, label: `${t.label} → ${t.register}` })),
  { value: "other", label: "Something else (not saved)" },
];

const inputCls =
  "h-9 w-full rounded-md border border-border bg-background px-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40";

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("flex min-w-0 flex-col gap-1", className)}>
      <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

export function AgentPanel() {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [instruction, setInstruction] = useState("");
  const [phase, setPhase] = useState<Phase>({ step: "pick" });
  const [draft, setDraft] = useState<AgentDraft | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const viewer = useViewer();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  if (pathname === "/no-access") return null;

  const target = draft ? targetFor(draft.docType) : null;
  const allowed = !!target && !!viewer && (viewer.isAdmin || viewer.modules.includes(target.module));

  const reset = () => {
    setFile(null);
    setInstruction("");
    setDraft(null);
    setPhase({ step: "pick" });
  };

  const choose = (f: File | undefined | null) => {
    if (!f) return;
    if (!AGENT_ACCEPT.split(",").includes(f.type)) {
      toast.info("The agent reads PDF files and photos (JPG, PNG, WEBP).");
      return;
    }
    if (f.size > AGENT_MAX_BYTES) {
      toast.error(`${f.name} is larger than 4 MB. Please attach a smaller scan or photo.`);
      return;
    }
    setFile(f);
  };

  const read = async () => {
    if (!file) return;
    setPhase({ step: "reading" });
    try {
      const res = await readAgentDocumentFn({
        data: { fileName: file.name, mediaType: file.type, data: await fileToBase64(file), instruction: instruction.trim() },
      });
      if (!res.ok) {
        toast.error(res.error);
        setPhase({ step: "pick" });
        return;
      }
      setDraft(res.draft);
      setPhase({ step: "review", summary: res.summary, warnings: res.warnings, match: res.match, duplicate: res.duplicate });
    } catch (e) {
      toast.error((e as Error).message || "Couldn't reach the agent. Please try again.");
      setPhase({ step: "pick" });
    }
  };

  const confirm = async () => {
    if (!draft || !file) return;
    const prev = phase;
    setPhase({ step: "saving" });
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result));
        r.onerror = () => reject(r.error);
        r.readAsDataURL(file);
      });
      const res = await saveAgentEntryFn({ data: { draft, file: { name: file.name, type: file.type, size: file.size, dataUrl } } });
      if (!res.ok) {
        toast.error(res.error);
        setPhase(prev);
        return;
      }
      await queryClient.invalidateQueries();
      toast.success(res.message);
      setPhase({ step: "done", message: res.message, path: res.path, label: res.label });
    } catch (e) {
      toast.error((e as Error).message || "Couldn't save. Please try again.");
      setPhase(prev);
    }
  };

  const set = <K extends keyof AgentDraft>(k: K, v: AgentDraft[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));
  const setLine = (i: number, patch: Partial<AgentLine>) =>
    setDraft((d) => (d ? { ...d, lines: d.lines.map((l, j) => (j === i ? { ...l, ...patch } : l)) } : d));
  const numVal = (v: string) => (v === "" ? 0 : Number(v) || 0);

  const lineSum = draft?.lines.reduce((s, l) => s + (l.amount || l.quantity * l.unitPrice), 0) ?? 0;
  const mismatch = !!draft && draft.lines.length > 0 && draft.subtotal > 0 && Math.abs(lineSum - draft.subtotal) > 1;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-sidebar text-white shadow-xl ring-2 ring-primary/40 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 md:bottom-6 md:right-6"
        aria-label="Open the ERP agent"
        title="ERP Agent: attach a bill or order and it prepares the entry"
      >
        <Bot className="h-6 w-6" />
        <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-md bg-sidebar px-2.5 py-1 text-xs font-semibold text-white shadow-md group-hover:block">
          ERP Agent
        </span>
      </button>

      {open && (
        <aside
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[520px] flex-col border-l border-border bg-card shadow-2xl"
          aria-label="ERP agent"
        >
          <header className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-sidebar text-white">
                <Bot className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">ERP Agent</p>
                <p className="text-[11px] text-muted-foreground">Attach a bill or order · it prepares the entry · you confirm</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close agent"
              onClick={() => setOpen(false)}
              className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            {(phase.step === "pick" || phase.step === "reading") && (
              <div className="flex flex-col gap-4">
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    choose(e.dataTransfer.files?.[0]);
                  }}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center",
                    dragging ? "border-primary bg-secondary" : "border-border bg-muted/40",
                  )}
                >
                  {file ? (
                    <>
                      <FileText className="h-8 w-8 text-primary" />
                      <p className="text-sm font-semibold break-all">{file.name}</p>
                      <p className="text-xs text-muted-foreground tabular">{Math.max(1, Math.round(file.size / 1024))} KB</p>
                      <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => fileRef.current?.click()}>
                        Choose a different file
                      </button>
                    </>
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-muted-foreground" />
                      <p className="text-sm font-semibold">Drop a bill, invoice or order here</p>
                      <p className="text-xs text-muted-foreground">PDF or photo (JPG, PNG, WEBP), up to 4 MB</p>
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="mt-1 inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted"
                      >
                        <Plus className="h-4 w-4" /> Attach file
                      </button>
                    </>
                  )}
                  <input
                    ref={fileRef}
                    type="file"
                    accept={AGENT_ACCEPT}
                    className="hidden"
                    onChange={(e) => {
                      choose(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </div>

                <Field label="Instruction (optional)">
                  <textarea
                    id="agent-instruction"
                    value={instruction}
                    onChange={(e) => setInstruction(e.target.value)}
                    rows={3}
                    maxLength={500}
                    placeholder="For example: this is a customer's order, add it as a sales order"
                    className="w-full rounded-md border border-border bg-background px-2.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </Field>

                <div className="rounded-lg bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground">
                  The agent works out what the document is and prepares the matching entry:
                  <ul className="mt-1 ml-4 list-disc space-y-0.5">
                    <li>Vendor bill → Accounts Payable invoice</li>
                    <li>Our invoice to a customer → Accounts Receivable invoice</li>
                    <li>Customer's order → Sales order</li>
                    <li>Our purchase order → Procurement purchase order</li>
                  </ul>
                  Nothing is saved until you check it and press Confirm.
                </div>

                <button
                  type="button"
                  disabled={!file || phase.step === "reading"}
                  onClick={() => void read()}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {phase.step === "reading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Reading {file?.name}…
                    </>
                  ) : (
                    "Read document"
                  )}
                </button>
              </div>
            )}

            {(phase.step === "review" || phase.step === "saving") && draft && (
              <div className="flex flex-col gap-4">
                {phase.step === "review" && (
                  <>
                    {phase.summary && <p className="text-sm text-foreground">{phase.summary}</p>}
                    {phase.duplicate && (
                      <div className="flex gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                        <AlertTriangle className="h-4 w-4 shrink-0" /> {phase.duplicate} Change the number if this is a different document.
                      </div>
                    )}
                    {phase.warnings.length > 0 && (
                      <div className="rounded-lg border border-warning/50 bg-warning/10 px-3 py-2 text-xs text-foreground">
                        <p className="mb-1 flex items-center gap-1.5 font-semibold">
                          <AlertTriangle className="h-3.5 w-3.5 text-warning" /> Check before saving
                        </p>
                        <ul className="ml-4 list-disc space-y-0.5">
                          {phase.warnings.map((w, i) => (
                            <li key={i}>{w}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}

                <Field label="Document type">
                  <select
                    id="agent-doctype"
                    value={draft.docType}
                    onChange={(e) => set("docType", e.target.value as AgentDocType)}
                    className={inputCls}
                  >
                    {TYPE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field label={target?.party ?? "Party"} className="sm:col-span-2">
                    <input id="agent-party" className={inputCls} value={draft.partyName} onChange={(e) => set("partyName", e.target.value)} />
                    {phase.step === "review" && target && draft.partyName && (
                      <span className="text-[11px] text-muted-foreground">
                        {phase.match && phase.match.toLowerCase() === draft.partyName.toLowerCase()
                          ? `Matches existing ${target.party.toLowerCase()} "${phase.match}".`
                          : draft.docType === "vendor_bill" || draft.docType === "customer_invoice"
                            ? `New ${target.party.toLowerCase()}: it will be added to the ${target.party.toLowerCase()} list.`
                            : `Not in the ${target.party.toLowerCase()} list yet; the name is saved on the order.`}
                      </span>
                    )}
                  </Field>
                  <Field label="GSTIN">
                    <input id="agent-gstin" className={inputCls} value={draft.partyGstin} onChange={(e) => set("partyGstin", e.target.value)} />
                  </Field>
                  <Field label="Document no.">
                    <input id="agent-docno" className={inputCls} value={draft.documentNo} onChange={(e) => set("documentNo", e.target.value)} />
                  </Field>
                  <Field label="Document date">
                    <input id="agent-date" type="date" className={inputCls} value={draft.documentDate} onChange={(e) => set("documentDate", e.target.value)} />
                  </Field>
                  <Field label={draft.docType === "vendor_bill" || draft.docType === "customer_invoice" ? "Due date" : "Delivery / expected date"}>
                    <input id="agent-due" type="date" className={inputCls} value={draft.dueDate} onChange={(e) => set("dueDate", e.target.value)} />
                  </Field>
                  <Field label="Payment terms">
                    <input id="agent-terms" className={inputCls} value={draft.paymentTerms} onChange={(e) => set("paymentTerms", e.target.value)} />
                  </Field>
                  <Field label="Currency">
                    <input id="agent-currency" className={inputCls} value={draft.currency} onChange={(e) => set("currency", e.target.value.toUpperCase())} />
                  </Field>
                </div>

                {draft.lines.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Line items ({draft.lines.length})</p>
                    <div className="overflow-x-auto rounded-lg border border-border">
                      <table className="w-full min-w-[440px] text-xs">
                        <thead className="bg-secondary text-left">
                          <tr>
                            <th className="px-2 py-1.5 font-semibold">Item</th>
                            <th className="w-14 px-2 py-1.5 text-right font-semibold">Qty</th>
                            <th className="w-20 px-2 py-1.5 text-right font-semibold">Rate</th>
                            <th className="w-14 px-2 py-1.5 text-right font-semibold">GST %</th>
                            <th className="w-20 px-2 py-1.5 text-right font-semibold">Amount</th>
                            <th className="w-7" />
                          </tr>
                        </thead>
                        <tbody>
                          {draft.lines.map((l, i) => (
                            <tr key={i} className="border-t border-border">
                              <td className="px-1 py-1">
                                <input
                                  aria-label={`Line ${i + 1} item`}
                                  className="h-7 w-full rounded border border-transparent bg-transparent px-1 hover:border-border focus:border-border focus:outline-none"
                                  value={l.description}
                                  onChange={(e) => setLine(i, { description: e.target.value })}
                                />
                              </td>
                              {(["quantity", "unitPrice", "taxRate", "amount"] as const).map((k) => (
                                <td key={k} className="px-1 py-1">
                                  <input
                                    aria-label={`Line ${i + 1} ${k}`}
                                    type="number"
                                    step="any"
                                    className="tabular h-7 w-full rounded border border-transparent bg-transparent px-1 text-right hover:border-border focus:border-border focus:outline-none"
                                    value={l[k]}
                                    onChange={(e) => setLine(i, { [k]: numVal(e.target.value) })}
                                  />
                                </td>
                              ))}
                              <td className="px-1 py-1">
                                <button
                                  type="button"
                                  aria-label={`Remove line ${i + 1}`}
                                  onClick={() => set("lines", draft.lines.filter((_, j) => j !== i))}
                                  className="grid h-6 w-6 place-items-center rounded text-muted-foreground hover:bg-muted hover:text-destructive"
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
                )}

                <div className="grid grid-cols-3 gap-3">
                  <Field label="Taxable value">
                    <input id="agent-subtotal" type="number" step="any" className={cn(inputCls, "tabular text-right")} value={draft.subtotal} onChange={(e) => set("subtotal", numVal(e.target.value))} />
                  </Field>
                  <Field label="Tax">
                    <input id="agent-tax" type="number" step="any" className={cn(inputCls, "tabular text-right")} value={draft.taxAmount} onChange={(e) => set("taxAmount", numVal(e.target.value))} />
                  </Field>
                  <Field label="Total">
                    <input id="agent-total" type="number" step="any" className={cn(inputCls, "tabular text-right font-semibold")} value={draft.total} onChange={(e) => set("total", numVal(e.target.value))} />
                  </Field>
                </div>
                {mismatch && (
                  <p className="text-xs text-warning">
                    Line items add up to <span className="tabular">{lineSum.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>, which differs from the taxable value.
                  </p>
                )}
                {draft.total > 0 && draft.subtotal > 0 && Math.abs(draft.subtotal + draft.taxAmount - draft.total) > 1 && (
                  <p className="text-xs text-warning">Taxable value plus tax doesn't equal the total. Check for round-off, freight or discounts.</p>
                )}

                <Field label="Notes">
                  <textarea id="agent-notes" rows={2} className="w-full rounded-md border border-border bg-background px-2.5 py-2 text-sm" value={draft.notes} onChange={(e) => set("notes", e.target.value)} />
                </Field>
              </div>
            )}

            {phase.step === "done" && (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-success" />
                <p className="text-sm font-semibold">{phase.message}</p>
                <p className="text-xs text-muted-foreground">The original file is attached and the entry is in the audit log.</p>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      void navigate({ to: phase.path });
                    }}
                    className="inline-flex h-9 items-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    {phase.label}
                  </button>
                  <button type="button" onClick={reset} className="inline-flex h-9 items-center rounded-lg border border-border px-3 text-sm font-medium hover:bg-muted">
                    Read another
                  </button>
                </div>
              </div>
            )}
          </div>

          {(phase.step === "review" || phase.step === "saving") && draft && (
            <footer className="flex flex-col gap-2 border-t border-border px-4 py-3">
              {target && !allowed && (
                <p className="text-xs text-destructive">You don't have access to {target.register}s, so you can't save this. Ask an admin to add the module.</p>
              )}
              {!target && <p className="text-xs text-muted-foreground">Choose what this document is to save it.</p>}
              <div className="flex gap-2">
                <button type="button" onClick={reset} className="inline-flex h-10 items-center rounded-lg border border-border px-3 text-sm font-medium hover:bg-muted">
                  Start over
                </button>
                <button
                  type="button"
                  disabled={!target || !allowed || phase.step === "saving" || !draft.partyName.trim() || !draft.documentNo.trim()}
                  onClick={() => void confirm()}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {phase.step === "saving" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                    </>
                  ) : (
                    `Confirm · save as ${target?.register ?? "entry"}`
                  )}
                </button>
              </div>
            </footer>
          )}
        </aside>
      )}
    </>
  );
}
