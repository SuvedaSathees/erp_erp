import { createServerFn } from "@tanstack/react-start";
import Anthropic from "@anthropic-ai/sdk";
import { prisma } from "./prisma.server";
import { ERP_PAGES } from "./erpPageIndex";

/*
 * Magnertia ERP assistant. The API key stays on the server:
 * - ANTHROPIC_API_KEY: Claude (paid). Used whenever it is set.
 * - GEMINI_API_KEY: Google Gemini free tier, for testing. Used when there is no Claude key.
 *   The free tier lets Google use what is sent to improve its products.
 *
 * - askAssistantFn: chat that can search ERP records, find/open pages and fill the form on screen.
 *   Searching is read-only; opening pages and filling forms run in the browser, and filling never
 *   saves - the user reviews the highlighted fields and clicks the page's own Save.
 * - fillFromDocumentFn: reads an attached bill/invoice/receipt (PDF or photo) and returns values
 *   for the fields of the form on screen.
 */

export const MODEL = "claude-sonnet-5-5";
export const BETAS: Anthropic.Beta.AnthropicBeta[] = ["server-side-fallback-2026-07-01"];
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const MAX_TOOL_ROUNDS = 8;

type Provider = "claude" | "gemini";
export function activeProvider(): Provider | null {
  if (process.env.ANTHROPIC_API_KEY) return "claude";
  if (process.env.GEMINI_API_KEY) return "gemini";
  return null;
}

let client: Anthropic | null = null;
export function getClient() {
  return (client ??= new Anthropic());
}

export const NOT_CONFIGURED =
  "The AI assistant isn't connected yet. Add GEMINI_API_KEY (free, for testing) or ANTHROPIC_API_KEY to the server settings (.env locally, Railway variables in production).";

const SYSTEM = `You are the Magnertia ERP assistant, built into the company's ERP. Magnertia makes EV chargers and EV products in India. You help the internal team in every module: finance, procurement, HR, sales, CRM, quality, manufacturing, R&D, strategy, security and more.

Each user message ends with a <page> block describing the page the user is on: its path, title, the text visible on screen and the fields of the form on screen (each field has a key).

How to help:
- Answer from the page content and from ERP data you look up with search_records and get_record. Never make up numbers, names or records. If you can't find something, say so.
- To take the user somewhere, call find_page, then open_page with a path it returned.
- To fill the form on screen, call fill_form with field keys from the <page> block. Only fill fields that exist. For dropdowns use one of the listed options exactly. Write dates as YYYY-MM-DD and amounts as plain numbers. Filling does not save anything: tell the user to check the highlighted fields and click Save.
- When the user attaches a bill, invoice, ticket, receipt or other document, read it and fill the matching fields (invoice/ticket number, dates, amounts, tax, vendor, GSTIN, addresses and so on). Then list anything important from the document that had no matching field.
- You cannot send emails, make payments, or save, approve or delete records yourself. Say so plainly and tell the user which button to press.
- Be brief and practical. Use ₹ and Indian number formats (lakh, crore) where natural, and short bullet lists for several items.`;

/* ------------------------------------------------------------------------------------------ */
/* Read-only ERP data access                                                                   */
/* ------------------------------------------------------------------------------------------ */

const SEARCH_TABLES: Record<string, string> = {
  DevelopmentRecord: "Development / R&D / manufacturing record",
  Employee: "Employee",
  Department: "Department",
  Vendor: "Vendor",
  Supplier: "Supplier",
  Customer: "Customer",
  PayableInvoice: "Vendor invoice (accounts payable)",
  ReceivableInvoice: "Customer invoice (accounts receivable)",
  PurchaseOrder: "Purchase order",
  SalesOrder: "Sales order",
  Project: "Project",
  ProjectTask: "Project task",
  CrmAccount: "CRM account",
  CrmContact: "CRM contact",
  CrmLead: "CRM lead",
  CrmOpportunity: "CRM opportunity",
  FixedAsset: "Fixed asset",
  LeaveRequest: "Leave request",
  PayrollRecord: "Payroll record",
  SupportTicket: "Support ticket",
  CapaRecord: "CAPA record",
  NcrRecord: "NCR record",
  BankAccount: "Bank account",
  Account: "Ledger account",
  Policy: "Policy",
};

const jsonSafe = (v: unknown): unknown =>
  JSON.parse(
    JSON.stringify(v, (_k, val) => {
      if (typeof val === "bigint") return Number(val);
      if (val && typeof val === "object" && typeof (val as { toNumber?: unknown }).toNumber === "function")
        return (val as { toNumber: () => number }).toNumber();
      return val;
    }),
  );

async function tableRows(table: string): Promise<Record<string, unknown>[]> {
  const where =
    table === "DevelopmentRecord" ? `WHERE "recordCode" NOT LIKE 'page:%' AND "recordCode" NOT LIKE 'dataset:page%'` : "";
  const rows = await prisma.$queryRawUnsafe<Record<string, unknown>[]>(`SELECT * FROM public."${table}" ${where} LIMIT 1000`);
  return jsonSafe(rows) as Record<string, unknown>[];
}

/** A one-line description of a row from its name/title/code/status/amount-like columns. */
function summarize(row: Record<string, unknown>) {
  const parts: string[] = [];
  for (const [k, v] of Object.entries(row)) {
    if (v == null || typeof v === "object" || k === "id" || /Id$/.test(k)) continue;
    if (!/name|title|code|number|no$|status|email|amount|total|date|type|stage|priority|owner/i.test(k)) continue;
    parts.push(`${k}: ${String(v).slice(0, 60)}`);
    if (parts.length >= 6) break;
  }
  return parts.join(" | ");
}

async function searchRecords(query: string, table?: string) {
  const terms = query.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return { results: [], note: "Empty query" };
  const tables = table && SEARCH_TABLES[table] ? [table] : Object.keys(SEARCH_TABLES);
  const hits: { table: string; id: string; summary: string; score: number }[] = [];
  for (const t of tables) {
    let rows: Record<string, unknown>[];
    try {
      rows = await tableRows(t);
    } catch {
      continue;
    }
    for (const row of rows) {
      const text = JSON.stringify(row).toLowerCase();
      const score = terms.filter((term) => text.includes(term)).length;
      if (score) hits.push({ table: t, id: String(row.id), summary: summarize(row), score });
    }
  }
  hits.sort((a, b) => b.score - a.score);
  return { results: hits.slice(0, 15).map(({ score: _s, ...h }) => ({ ...h, kind: SEARCH_TABLES[h.table] })) };
}

async function getRecord(table: string, id: string) {
  if (!SEARCH_TABLES[table]) return { error: `Unknown table ${table}` };
  const rows = await prisma.$queryRawUnsafe<Record<string, unknown>[]>(`SELECT * FROM public."${table}" WHERE id = $1 LIMIT 1`, id);
  if (!rows.length) return { error: "Record not found" };
  const text = JSON.stringify(jsonSafe(rows[0]));
  return text.length > 12000 ? { record: text.slice(0, 12000), note: "Record truncated" } : JSON.parse(text);
}

function findPage(query: string) {
  const terms = query.toLowerCase().split(/[\s/›>-]+/).filter((t) => t.length > 1);
  return ERP_PAGES.map(([path, title]) => {
    const text = `${path} ${title}`.toLowerCase();
    return { path, title, score: terms.filter((t) => text.includes(t)).length };
  })
    .filter((p) => p.score)
    .sort((a, b) => b.score - a.score || a.path.length - b.path.length)
    .slice(0, 8)
    .map(({ path, title }) => ({ path, title }));
}

/* ------------------------------------------------------------------------------------------ */
/* Tools                                                                                       */
/* ------------------------------------------------------------------------------------------ */

const TOOLS: Anthropic.Beta.BetaTool[] = [
  {
    name: "search_records",
    description:
      "Search ERP records by keywords (names, codes, numbers, statuses). Returns up to 15 matches with their table and id. Optionally limit to one table.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keywords, e.g. 'Tata Power invoice' or 'EMP-0012'" },
        table: { type: "string", enum: ["all", ...Object.keys(SEARCH_TABLES)], description: "One table, or 'all'" },
      },
      required: ["query", "table"],
      additionalProperties: false,
    },
  },
  {
    name: "get_record",
    description: "Get all fields of one ERP record found with search_records.",
    strict: true,
    input_schema: {
      type: "object",
      properties: { table: { type: "string", enum: Object.keys(SEARCH_TABLES) }, id: { type: "string" } },
      required: ["table", "id"],
      additionalProperties: false,
    },
  },
  {
    name: "find_page",
    description: "Find ERP pages by name, e.g. 'payables', 'travel expense', 'OKR'. Returns paths for open_page.",
    strict: true,
    input_schema: { type: "object", properties: { query: { type: "string" } }, required: ["query"], additionalProperties: false },
  },
  {
    name: "open_page",
    description: "Open an ERP page in the user's browser. Use a path returned by find_page.",
    strict: true,
    input_schema: { type: "object", properties: { path: { type: "string" } }, required: ["path"], additionalProperties: false },
  },
  {
    name: "fill_form",
    description:
      "Fill fields of the form on the user's screen (keys from the <page> block). Values are typed into the fields and highlighted; nothing is saved until the user clicks Save.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        fields: {
          type: "array",
          items: {
            type: "object",
            properties: { key: { type: "string" }, value: { type: "string" } },
            required: ["key", "value"],
            additionalProperties: false,
          },
        },
      },
      required: ["fields"],
      additionalProperties: false,
    },
  },
];

export type AssistantAction =
  | { type: "open_page"; path: string }
  | { type: "fill_form"; fields: { key: string; value: string }[] };

async function runTool(name: string, input: Record<string, unknown>, actions: AssistantAction[]): Promise<unknown> {
  switch (name) {
    case "search_records":
      return searchRecords(String(input.query ?? ""), input.table === "all" ? undefined : String(input.table ?? ""));
    case "get_record":
      return getRecord(String(input.table), String(input.id));
    case "find_page":
      return { pages: findPage(String(input.query ?? "")) };
    case "open_page": {
      const path = String(input.path ?? "");
      const known = ERP_PAGES.some(([p]) => p === path) || /^\/manufacturing-development\/[\w-]+\/[\w-]+$/.test(path);
      if (!known) return { error: "Unknown page. Use find_page first." };
      actions.push({ type: "open_page", path });
      return { status: "Opening the page on the user's screen." };
    }
    case "fill_form": {
      const fields = Array.isArray(input.fields) ? (input.fields as { key: string; value: string }[]) : [];
      actions.push({ type: "fill_form", fields });
      return { status: `Filled ${fields.length} field(s) on the user's screen. They are highlighted; nothing is saved yet.` };
    }
    default:
      return { error: `Unknown tool ${name}` };
  }
}

/* ------------------------------------------------------------------------------------------ */
/* Gemini (REST generateContent)                                                               */
/* ------------------------------------------------------------------------------------------ */

export type GeminiPart = {
  text?: string;
  thought?: boolean;
  thoughtSignature?: string;
  inlineData?: { mimeType: string; data: string };
  functionCall?: { id?: string; name: string; args?: Record<string, unknown> };
  functionResponse?: { id?: string; name: string; response: Record<string, unknown> };
};
type GeminiContent = { role: "user" | "model"; parts: GeminiPart[] };
type GeminiResponse = {
  candidates?: { content?: GeminiContent; finishReason?: string }[];
  promptFeedback?: { blockReason?: string };
  usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number; thoughtsTokenCount?: number };
};

export class GeminiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function gemini(body: Record<string, unknown>): Promise<GeminiResponse> {
  let res: Response;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120_000),
    });
  } catch (e) {
    throw new GeminiError(0, (e as Error).message);
  }
  if (!res.ok) {
    const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
    throw new GeminiError(res.status, err?.error?.message ?? res.statusText);
  }
  return (await res.json()) as GeminiResponse;
}

export function geminiErrorMessage(e: GeminiError) {
  console.error(`[assistant] Gemini error ${e.status}: ${e.message}`);
  if (e.status === 429) return "The free AI limit is used up for now. Please try again in a minute (or tomorrow if today's limit is reached).";
  if (e.status === 401 || e.status === 403 || /api key/i.test(e.message)) return "The AI API key isn't valid. Please check GEMINI_API_KEY.";
  if (e.status === 0) return "Couldn't reach the AI. Please check the internet connection and try again.";
  return `AI request failed (${e.status}). Please try again.`;
}

export const geminiText = (parts: GeminiPart[]) =>
  parts
    .filter((p) => p.text && !p.thought)
    .map((p) => p.text)
    .join("")
    .trim();

/** The browser sends text + document/image blocks; Gemini takes the same as text and inline data. */
function toGeminiParts(blocks: Anthropic.Beta.BetaContentBlockParam[]): GeminiPart[] {
  return blocks.flatMap((b): GeminiPart[] => {
    if (b.type === "text") return [{ text: b.text }];
    if ((b.type === "document" || b.type === "image") && b.source.type === "base64")
      return [{ inlineData: { mimeType: b.source.media_type, data: b.source.data } }];
    return [];
  });
}

const GEMINI_TOOLS = [
  { functionDeclarations: TOOLS.map((t) => ({ name: t.name, description: t.description, parametersJsonSchema: t.input_schema })) },
];

/* ------------------------------------------------------------------------------------------ */
/* Chat                                                                                        */
/* ------------------------------------------------------------------------------------------ */

type ChatInput = {
  /** JSON of the conversation so far, returned by the previous call ("[]" to start). */
  history: string;
  /** The user's new message content blocks (text, plus an optional document/image), as JSON. */
  content: string;
};

export type ChatResult =
  | { ok: true; history: string; reply: string; actions: AssistantAction[] }
  | { ok: false; error: string };

export const askAssistantFn = createServerFn({ method: "POST" })
  .validator((d: ChatInput) => d)
  .handler(async ({ data }): Promise<ChatResult> => {
    const provider = activeProvider();
    if (!provider) return { ok: false, error: NOT_CONFIGURED };
    const content = JSON.parse(data.content) as Anthropic.Beta.BetaContentBlockParam[];
    const history = JSON.parse(data.history || "[]") as unknown;
    return provider === "gemini" ? askGemini(history, content) : askClaude(history, content);
  });

/** Gemini history is kept as { gemini: contents }; anything else (e.g. a Claude chat) starts fresh. */
async function askGemini(history: unknown, content: Anthropic.Beta.BetaContentBlockParam[]): Promise<ChatResult> {
  const previous = (history as { gemini?: GeminiContent[] })?.gemini ?? [];
  const contents: GeminiContent[] = [...previous, { role: "user", parts: toGeminiParts(content) }];
  const hasDocument = content.some((b) => b.type === "document" || b.type === "image");
  const actions: AssistantAction[] = [];
  const save = () => JSON.stringify({ gemini: contents });
  try {
    for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
      const response = await gemini({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents,
        tools: GEMINI_TOOLS,
        generationConfig: { maxOutputTokens: 8000, thinkingConfig: { thinkingLevel: hasDocument ? "MEDIUM" : "LOW" } },
      });
      const candidate = response.candidates?.[0];
      const parts = candidate?.content?.parts ?? [];
      const usage = response.usageMetadata;
      console.log(
        `[assistant] gemini round ${round + 1} ${candidate?.finishReason ?? response.promptFeedback?.blockReason} in=${usage?.promptTokenCount ?? 0} out=${usage?.candidatesTokenCount ?? 0} thinking=${usage?.thoughtsTokenCount ?? 0}`,
      );
      if (!parts.length) {
        if (candidate?.finishReason === "MALFORMED_FUNCTION_CALL") continue;
        // Nothing usable came back (blocked or empty): keep the earlier conversation as it was.
        return { ok: true, history: JSON.stringify({ gemini: previous }), reply: "I can't help with that request. Please try asking in a different way.", actions };
      }
      // Model turns go back exactly as received: they carry Gemini's thought signatures.
      contents.push({ role: "model", parts });
      const calls = parts.filter((p) => p.functionCall);
      if (!calls.length) return { ok: true, history: save(), reply: geminiText(parts) || "Done.", actions };
      const results: GeminiPart[] = [];
      for (const { functionCall: call } of calls) {
        let response: Record<string, unknown>;
        try {
          response = { output: await runTool(call!.name, call!.args ?? {}, actions) };
        } catch (e) {
          response = { error: (e as Error).message };
        }
        results.push({ functionResponse: { ...(call!.id ? { id: call!.id } : {}), name: call!.name, response } });
      }
      contents.push({ role: "user", parts: results });
    }
    return { ok: true, history: save(), reply: "I ran out of steps for this request. Please try a simpler question.", actions };
  } catch (e) {
    if (e instanceof GeminiError) return { ok: false, error: geminiErrorMessage(e) };
    throw e;
  }
}

async function askClaude(history: unknown, content: Anthropic.Beta.BetaContentBlockParam[]): Promise<ChatResult> {
  const anthropic = getClient();
  const messages = Array.isArray(history) ? (history as Anthropic.Beta.BetaMessageParam[]) : [];
  const hasDocument = content.some((b) => b.type === "document" || b.type === "image");
  messages.push({ role: "user", content });
  const actions: AssistantAction[] = [];
  try {
    for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
      const response = await anthropic.beta.messages.create({
        model: MODEL,
        max_tokens: 8000,
        system: SYSTEM,
        tools: TOOLS,
        messages,
        cache_control: { type: "ephemeral" },
        output_config: { effort: hasDocument ? "medium" : "low" },
        betas: BETAS,
        fallbacks: "default",
      });
      console.log(
        `[assistant] round ${round + 1} ${response.stop_reason} in=${response.usage.input_tokens} cached=${response.usage.cache_read_input_tokens ?? 0} out=${response.usage.output_tokens}`,
      );
      messages.push({ role: "assistant", content: response.content as Anthropic.Beta.BetaContentBlockParam[] });
      if (response.stop_reason === "refusal") {
        return { ok: true, history: JSON.stringify(messages), reply: "I can't help with that request.", actions };
      }
      if (response.stop_reason === "pause_turn") continue;
      const toolUses = response.content.filter((b): b is Anthropic.Beta.BetaToolUseBlock => b.type === "tool_use");
      if (response.stop_reason !== "tool_use" || !toolUses.length) {
        const reply = response.content
          .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
          .map((b) => b.text)
          .join("\n")
          .trim();
        return { ok: true, history: JSON.stringify(messages), reply: reply || "Done.", actions };
      }
      const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];
      for (const tu of toolUses) {
        try {
          const out = await runTool(tu.name, tu.input as Record<string, unknown>, actions);
          results.push({ type: "tool_result", tool_use_id: tu.id, content: JSON.stringify(out) });
        } catch (e) {
          results.push({ type: "tool_result", tool_use_id: tu.id, content: `Error: ${(e as Error).message}`, is_error: true });
        }
      }
      messages.push({ role: "user", content: results });
    }
    return { ok: true, history: JSON.stringify(messages), reply: "I ran out of steps for this request. Please try a simpler question.", actions };
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return { ok: false, error: "The AI API key isn't valid. Please check ANTHROPIC_API_KEY." };
    if (e instanceof Anthropic.RateLimitError) return { ok: false, error: "The AI is busy right now. Please try again in a minute." };
    if (e instanceof Anthropic.APIError) return { ok: false, error: `AI request failed (${e.status ?? "network"}). Please try again.` };
    throw e;
  }
}

/* ------------------------------------------------------------------------------------------ */
/* Fill a form from an attached document                                                      */
/* ------------------------------------------------------------------------------------------ */

type FillInput = { fileName: string; mediaType: string; data: string; fields: string; pageTitle: string };
export type FillResult = { ok: true; fills: { key: string; value: string }[]; summary: string } | { ok: false; error: string };

const FILL_SCHEMA = {
  type: "object",
  properties: {
    fills: {
      type: "array",
      items: {
        type: "object",
        properties: { key: { type: "string" }, value: { type: "string" } },
        required: ["key", "value"],
        additionalProperties: false,
      },
    },
    summary: { type: "string" },
  },
  required: ["fills", "summary"],
  additionalProperties: false,
};

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

const fillInstructions = (data: FillInput) => `The user attached "${data.fileName}" on the ERP page "${data.pageTitle}". Read it and fill the form fields below with what the document says.

Rules:
- Use only keys from the list. Leave out fields the document doesn't answer, and don't overwrite a field that already has a value unless the document clearly gives a different one.
- For select fields use one of the listed options exactly.
- Dates as YYYY-MM-DD. Amounts as plain numbers without currency symbols or commas.
- In "summary", say in one or two short sentences what the document is and list important details that had no matching field.

Form fields (JSON):
${data.fields}`;

const parseFill = (text: string): FillResult => {
  const parsed = JSON.parse(text) as { fills?: { key: string; value: string }[]; summary?: string };
  return { ok: true, fills: parsed.fills ?? [], summary: parsed.summary ?? "" };
};

export const fillFromDocumentFn = createServerFn({ method: "POST" })
  .validator((d: FillInput) => d)
  .handler(async ({ data }): Promise<FillResult> => {
    const provider = activeProvider();
    if (!provider) return { ok: false, error: NOT_CONFIGURED };
    const isPdf = data.mediaType === "application/pdf";
    const imageType = IMAGE_TYPES.find((t) => t === data.mediaType);
    if (!isPdf && !imageType) return { ok: false, error: "Only PDF files and photos (JPG, PNG, WEBP) can be read." };
    try {
      return provider === "gemini" ? await fillWithGemini(data) : await fillWithClaude(data, imageType);
    } catch (e) {
      if (e instanceof SyntaxError) return { ok: false, error: "The AI's answer couldn't be read. Please try again." };
      throw e;
    }
  });

async function fillWithGemini(data: FillInput): Promise<FillResult> {
  try {
    const response = await gemini({
      contents: [{ role: "user", parts: [{ inlineData: { mimeType: data.mediaType, data: data.data } }, { text: fillInstructions(data) }] }],
      generationConfig: {
        maxOutputTokens: 8000,
        responseMimeType: "application/json",
        responseJsonSchema: FILL_SCHEMA,
        thinkingConfig: { thinkingLevel: "MEDIUM" },
      },
    });
    const candidate = response.candidates?.[0];
    const usage = response.usageMetadata;
    console.log(`[assistant] gemini fill ${candidate?.finishReason} in=${usage?.promptTokenCount ?? 0} out=${usage?.candidatesTokenCount ?? 0}`);
    const text = geminiText(candidate?.content?.parts ?? []);
    if (!text) return { ok: false, error: "The AI couldn't read this document." };
    return parseFill(text);
  } catch (e) {
    if (e instanceof GeminiError) return { ok: false, error: geminiErrorMessage(e) };
    throw e;
  }
}

async function fillWithClaude(data: FillInput, imageType: (typeof IMAGE_TYPES)[number] | undefined): Promise<FillResult> {
  const doc: Anthropic.Beta.BetaContentBlockParam = imageType
    ? { type: "image", source: { type: "base64", media_type: imageType, data: data.data } }
    : { type: "document", source: { type: "base64", media_type: "application/pdf", data: data.data }, title: data.fileName };
  try {
    const response = await getClient().beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: "medium", format: { type: "json_schema", schema: FILL_SCHEMA } },
      betas: BETAS,
      fallbacks: "default",
      messages: [{ role: "user", content: [doc, { type: "text", text: fillInstructions(data) }] }],
    });
    console.log(`[assistant] fill ${response.stop_reason} in=${response.usage.input_tokens} out=${response.usage.output_tokens}`);
    if (response.stop_reason === "refusal") return { ok: false, error: "The AI couldn't read this document." };
    return parseFill(
      response.content
        .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
        .map((b) => b.text)
        .join(""),
    );
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return { ok: false, error: "The AI API key isn't valid. Please check ANTHROPIC_API_KEY." };
    if (e instanceof Anthropic.RateLimitError) return { ok: false, error: "The AI is busy right now. Please try again in a minute." };
    if (e instanceof Anthropic.APIError) return { ok: false, error: `AI request failed (${e.status ?? "network"}). Please try again.` };
    throw e;
  }
}
