import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Loader2, Paperclip, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  ACCEPTED_FILES,
  MAX_FILE_BYTES,
  applyAssistantActions,
  askAssistant,
  fillFormFromDocument,
  onOpenAssistant,
  type ChatTurn,
} from "@/lib/assistant";
import { activeFormContainer, describeForm, looksLikeBillForm } from "@/lib/formFill";

const SUGGESTIONS = [
  "Summarize this page",
  "What needs my attention here?",
  "Fill this form from a bill",
  "Take me to vendor invoices",
];

/** Minimal formatting for replies: paragraphs, bullet/numbered lists, **bold**, `code`. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : part.startsWith("`") && part.endsWith("`") ? (
      <code key={i} className="rounded bg-muted px-1 text-[12px]">
        {part.slice(1, -1)}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function Formatted({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const L = list;
    blocks.push(
      L.ordered ? (
        <ol key={blocks.length} className="ml-4 list-decimal space-y-0.5">
          {L.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ol>
      ) : (
        <ul key={blocks.length} className="ml-4 list-disc space-y-0.5">
          {L.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ul>
      ),
    );
    list = null;
  };
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
    const numbered = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      const ordered = !!numbered;
      if (!list || list.ordered !== ordered) {
        flush();
        list = { ordered, items: [] };
      }
      list.items.push((bullet ?? numbered)![1]);
      continue;
    }
    flush();
    if (!line.trim()) continue;
    const heading = line.match(/^#{1,4}\s+(.*)$/);
    blocks.push(
      heading ? (
        <p key={blocks.length} className="font-semibold">
          {inline(heading[1])}
        </p>
      ) : (
        <p key={blocks.length}>{inline(line)}</p>
      ),
    );
  }
  flush();
  return <div className="space-y-1.5">{blocks}</div>;
}

/** The AI assistant: a chat panel available on every page, plus "attach a bill → fill the form". */
export function AssistantPanel() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [history, setHistory] = useState("[]");
  const [input, setInput] = useState("");
  const [fileState, setFile] = useState<File | null>(null);
  const file = fileState;
  const autoFill = useRef(false);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const pendingSend = useRef<string | null>(null);

  useEffect(() => {
    // braces matter: scrollTo() returns a Promise in newer browsers, which React would treat as a cleanup
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [turns, busy]);

  const send = async (text?: string, attached?: File) => {
    const file = attached ?? fileState;
    const question = (text ?? input).trim() || (file ? "Read this document and fill the form on screen with it." : "");
    if (!question || busy) return;
    if (history.length > 1_500_000) {
      toast.info("This conversation is getting long — start a new chat to keep answers quick.");
      return;
    }
    const attachment = file;
    setTurns((t) => [...t, { role: "user", text: question, fileName: attachment?.name }]);
    setInput("");
    setFile(null);
    setBusy(true);
    // A bill attached with no question, on a page with a form: read it straight into the form.
    if (attachment && !(text ?? input).trim() && describeForm(activeFormContainer()).length) {
      const result = await fillFormFromDocument(attachment);
      setTurns((t) => [
        ...t,
        result?.filled.length
          ? {
              role: "assistant",
              text: `Filled ${result.filled.length} field(s): ${result.filled.join(", ")}.\n\n${result.summary}\n\nPlease check the highlighted fields and click Save.`,
            }
          : { role: "assistant", text: result?.summary || "I couldn't fill this form from that document.", error: !result },
      ]);
      setBusy(false);
      return;
    }
    try {
      const res = await askAssistant(history, question, attachment ?? undefined);
      if (!res.ok) setTurns((t) => [...t, { role: "assistant", text: res.error, error: true }]);
      else {
        setHistory(res.history);
        const notes = applyAssistantActions(res.actions);
        setTurns((t) => [...t, { role: "assistant", text: [res.reply, ...notes].join("\n\n") }]);
      }
    } catch {
      setTurns((t) => [...t, { role: "assistant", text: "Something went wrong reaching the AI. Please try again.", error: true }]);
    } finally {
      setBusy(false);
    }
  };

  // Other parts of the app open the panel (and may ask a question straight away).
  useEffect(
    () =>
      onOpenAssistant(({ prompt, send: sendNow }) => {
        setOpen(true);
        if (prompt && sendNow) pendingSend.current = prompt;
        else if (prompt) setInput(prompt);
      }),
    [],
  );
  useEffect(() => {
    if (open && pendingSend.current && !busy) {
      const q = pendingSend.current;
      pendingSend.current = null;
      void send(q);
    }
  });

  // Attaching a bill on a form: read it and fill that form.
  useEffect(() => {
    const onChange = (e: Event) => {
      const input = e.target;
      if (!(input instanceof HTMLInputElement) || input.type !== "file" || input.closest("[data-assistant-panel], [data-no-autofill]")) return;
      const f = input.files?.[0];
      if (!f || !ACCEPTED_FILES.split(",").includes(f.type)) return;
      const container = (input.closest('[role="dialog"]') as HTMLElement | null) ?? document.querySelector("main");
      if (!container?.contains(input)) return;
      const fields = describeForm(container);
      if (!fields.length) return;
      if (looksLikeBillForm(fields)) void fillFormFromDocument(f, container);
      else
        toast(`Fill this form from ${f.name}?`, {
          action: { label: "Fill form", onClick: () => void fillFormFromDocument(f, container) },
          duration: 10000,
        });
    };
    document.addEventListener("change", onChange, true);
    return () => document.removeEventListener("change", onChange, true);
  }, []);

  const pickFile = (f: File | undefined) => {
    if (!f) return;
    if (!ACCEPTED_FILES.split(",").includes(f.type)) return toast.info("Attach a PDF or a photo (JPG, PNG, WEBP).");
    if (f.size > MAX_FILE_BYTES) return toast.error(`${f.name} is larger than 8 MB.`);
    setFile(f);
  };

  const suggestion = (s: string) => {
    if (s === "Fill this form from a bill") {
      if (!describeForm(activeFormContainer()).length) {
        toast.info("Open the form you want to fill first (for example New Invoice or Add Flight), then attach the bill.");
        return;
      }
      autoFill.current = true;
      fileRef.current?.click();
      return;
    }
    void send(s);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 flex h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg md:hidden"
        aria-label="Ask AI"
      >
        <Sparkles className="h-4 w-4" /> Ask AI
      </button>

      {open && (
        <aside
          data-assistant-panel
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col border-l border-border bg-card shadow-2xl"
          aria-label="AI assistant"
        >
          <header className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">Magnertia AI</p>
                <p className="text-[11px] text-muted-foreground">Knows the page you're on · fills forms for you to review</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                title="New chat"
                aria-label="New chat"
                onClick={() => {
                  setTurns([]);
                  setHistory("[]");
                }}
                className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-muted"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                title="Close"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            {!turns.length && (
              <div className="space-y-3">
                <p className="text-muted-foreground">
                  Ask about anything in the ERP — this page, records, where to find something. Attach a bill and I'll fill the open form;
                  you check it and click Save.
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => suggestion(s)}
                      className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground hover:bg-muted"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {turns.map((t, i) => (
              <div key={i} className={cn("flex", t.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[88%] rounded-2xl px-3 py-2",
                    t.role === "user" ? "bg-primary text-primary-foreground" : t.error ? "bg-destructive/10 text-destructive" : "bg-muted",
                  )}
                >
                  {t.fileName && (
                    <p className="mb-1 flex items-center gap-1 text-[11px] opacity-80">
                      <Paperclip className="h-3 w-3" /> {t.fileName}
                    </p>
                  )}
                  {t.role === "assistant" ? <Formatted text={t.text} /> : <p className="whitespace-pre-wrap">{t.text}</p>}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Thinking…
              </div>
            )}
          </div>

          <footer className="border-t border-border p-3">
            {file && (
              <div className="mb-2 flex items-center justify-between rounded-md border border-border bg-muted/50 px-2 py-1 text-xs">
                <span className="flex items-center gap-1 truncate">
                  <Paperclip className="h-3 w-3" /> {file.name}
                </span>
                <button type="button" aria-label="Remove attachment" onClick={() => setFile(null)} className="text-muted-foreground">
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            <div className="flex items-end gap-2">
              <input
                ref={fileRef}
                type="file"
                accept={ACCEPTED_FILES}
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (autoFill.current && f) {
                    autoFill.current = false;
                    if (ACCEPTED_FILES.split(",").includes(f.type) && f.size <= MAX_FILE_BYTES) void send("", f);
                    else pickFile(f);
                    return;
                  }
                  pickFile(f);
                }}
              />
              <button
                type="button"
                title="Attach a bill or document"
                aria-label="Attach a bill or document"
                onClick={() => fileRef.current?.click()}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border text-muted-foreground hover:bg-muted"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send();
                  }
                }}
                rows={1}
                placeholder={file ? "Add a note, or just press Send" : "Ask anything about the ERP…"}
                className="max-h-32 min-h-9 flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <button
                type="button"
                aria-label="Send"
                disabled={busy || (!input.trim() && !file)}
                onClick={() => void send()}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </footer>
        </aside>
      )}
    </>
  );
}
