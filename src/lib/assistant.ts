import { toast } from "sonner";
import { askAssistantFn, fillFromDocumentFn, type AssistantAction } from "@/lib/assistantFns.server";
import { activeFormContainer, describeForm, fillForm } from "@/lib/formFill";
import { goToPage, pageTitle } from "@/lib/pageActions";

/*
 * Client side of the AI assistant: what the page looks like right now, sending a question,
 * applying the assistant's actions (open a page, fill the form) and reading a bill into a form.
 * <AssistantPanel> renders the chat; any page can open it with openAssistant().
 */

export const MAX_FILE_BYTES = 8 * 1024 * 1024;
export const ACCEPTED_FILES = "application/pdf,image/jpeg,image/png,image/webp";

type OpenRequest = { prompt?: string; send?: boolean };
const listeners = new Set<(r: OpenRequest) => void>();
export function onOpenAssistant(fn: (r: OpenRequest) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
/** Open the assistant panel, optionally with a question (sent straight away when send is true). */
export function openAssistant(request: OpenRequest = {}) {
  listeners.forEach((l) => l(request));
}

/** The <page> block sent with each question: where the user is, what's on screen, the form fields. */
export function pageContext(): string {
  const main = document.querySelector("main");
  const fields = describeForm(activeFormContainer());
  const text = (main?.innerText ?? "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim()
    .slice(0, 6000);
  return [
    `<page path="${window.location.pathname}" title="${pageTitle().replace(/"/g, "'")}" today="${new Date().toISOString().slice(0, 10)}">`,
    fields.length ? `<form_fields>${JSON.stringify(fields)}</form_fields>` : "<form_fields>none on screen</form_fields>",
    `<visible_text>\n${text}\n</visible_text>`,
    "</page>",
  ].join("\n");
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

export type ChatTurn = { role: "user" | "assistant"; text: string; fileName?: string; error?: boolean };

/** Send a question (and optional attachment). Returns the reply and the updated history to keep. */
export async function askAssistant(history: string, question: string, file?: File) {
  const content: unknown[] = [];
  if (file) {
    const data = await fileToBase64(file);
    content.push(
      file.type === "application/pdf"
        ? { type: "document", source: { type: "base64", media_type: "application/pdf", data }, title: file.name }
        : { type: "image", source: { type: "base64", media_type: file.type, data } },
    );
  }
  content.push({ type: "text", text: `${question}\n\n${pageContext()}` });
  return askAssistantFn({ data: { history, content: JSON.stringify(content) } });
}

/** Run what the assistant asked for on this screen; returns short notes for the chat. */
export function applyAssistantActions(actions: AssistantAction[]): string[] {
  const notes: string[] = [];
  for (const a of actions) {
    if (a.type === "open_page") goToPage(a.path);
    if (a.type === "fill_form") {
      const { applied, undo } = fillForm(activeFormContainer(), a.fields);
      if (applied.length)
        toast.success(`Filled ${applied.length} field${applied.length === 1 ? "" : "s"} — check the highlighted fields and click Save.`, {
          action: { label: "Undo", onClick: undo },
          duration: 10000,
        });
      else notes.push("I couldn't match those values to the fields on this screen.");
    }
  }
  return notes;
}

/** Read an attached bill / invoice / receipt and fill the form it was attached to. */
export async function fillFormFromDocument(
  file: File,
  container: HTMLElement | null = activeFormContainer(),
): Promise<{ filled: string[]; summary: string } | null> {
  const fields = describeForm(container);
  if (!fields.length) {
    toast.info("There's no form open to fill. Open the form first, then attach the document.");
    return null;
  }
  if (!ACCEPTED_FILES.split(",").includes(file.type)) {
    toast.info("Only PDF files and photos (JPG, PNG, WEBP) can be read.");
    return null;
  }
  if (file.size > MAX_FILE_BYTES) {
    toast.error(`${file.name} is larger than 8 MB.`);
    return null;
  }
  const id = toast.loading(`Reading ${file.name}…`);
  try {
    const res = await fillFromDocumentFn({
      data: { fileName: file.name, mediaType: file.type, data: await fileToBase64(file), fields: JSON.stringify(fields), pageTitle: pageTitle() },
    });
    if (!res.ok) {
      toast.error(res.error, { id });
      return null;
    }
    const { applied, undo } = fillForm(container, res.fills);
    if (applied.length)
      toast.success(`Filled ${applied.length} field${applied.length === 1 ? "" : "s"} from ${file.name} — please check the highlighted fields and click Save.`, {
        id,
        description: res.summary,
        action: { label: "Undo", onClick: undo },
        duration: 12000,
      });
    else toast.info(`Couldn't find details for this form in ${file.name}.`, { id, description: res.summary, duration: 10000 });
    return { filled: applied, summary: res.summary };
  } catch {
    toast.error(`Couldn't read ${file.name}. Please try again.`, { id });
    return null;
  }
}

/* Inline chat boxes on some pages ask the same assistant; each page keeps its own conversation. */
const inlineHistories = new Map<string, string>();

/** Ask from a page's own chat box; returns plain text for that box (actions run on the page). */
export async function askInline(question: string): Promise<string> {
  const key = window.location.pathname;
  try {
    const res = await askAssistant(inlineHistories.get(key) ?? "[]", question);
    if (!res.ok) return res.error;
    inlineHistories.set(key, res.history);
    const notes = applyAssistantActions(res.actions);
    return [res.reply, ...notes].join("\n\n").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
  } catch {
    return "Something went wrong reaching the AI. Please try again.";
  }
}
