import { parseCommand, type ParseResult } from "./parser";
import { categorize } from "./catalog";
import type { Category, CommandAction, SearchFilters } from "./types";

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/chat/completions";
const MODEL = "google/gemini-3-flash";

const SYSTEM_PROMPT = `You convert shopping voice commands (English, Hindi or Spanish) into JSON.
Respond with JSON only, no prose, using this shape:
{"action":"ADD|REMOVE|UPDATE|COMPLETE|SEARCH|SUGGEST|SUBSTITUTE|CLEAR|UNKNOWN","item":"english item name","quantity":number|null,"unit":"bottle|packet|kg|null","filters":{"brand":string|null,"minPrice":number|null,"maxPrice":number|null,"size":string|null,"tags":string[]},"confidence":0-1}
Always translate the item name into English. Use UNKNOWN when unsure.`;

const ACTIONS: CommandAction[] = [
  "ADD",
  "REMOVE",
  "UPDATE",
  "COMPLETE",
  "SEARCH",
  "SUGGEST",
  "SUBSTITUTE",
  "CLEAR",
  "UNKNOWN",
];

interface AiPayload {
  action?: string;
  item?: string | null;
  quantity?: number | null;
  unit?: string | null;
  filters?: Record<string, unknown> | null;
  confidence?: number;
}

function cleanFilters(raw: Record<string, unknown> | null | undefined): SearchFilters {
  if (!raw) return {};
  const filters: SearchFilters = {};
  if (typeof raw["brand"] === "string") filters.brand = raw["brand"];
  if (typeof raw["minPrice"] === "number") filters.minPrice = raw["minPrice"];
  if (typeof raw["maxPrice"] === "number") filters.maxPrice = raw["maxPrice"];
  if (typeof raw["size"] === "string") filters.size = raw["size"];
  if (Array.isArray(raw["tags"]))
    filters.tags = (raw["tags"] as unknown[]).filter((t): t is string => typeof t === "string");
  return filters;
}

export async function understand(
  transcript: string,
  language: string,
): Promise<ParseResult & { source: "ai" | "fallback" }> {
  const deterministic = parseCommand(transcript, language);
  const apiKey = process.env["LOVABLE_API_KEY"];

  if (!apiKey || !transcript.trim()) {
    return { ...deterministic, source: "fallback" };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    const response = await fetch(GATEWAY_URL, {
      method: "POST",
      signal: controller.signal,
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: transcript },
        ],
      }),
    });
    clearTimeout(timeout);
    if (!response.ok) return { ...deterministic, source: "fallback" };

    const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const content = data.choices?.[0]?.message?.content ?? "";
    const json = content.slice(content.indexOf("{"), content.lastIndexOf("}") + 1);
    const payload = JSON.parse(json) as AiPayload;

    const action = ACTIONS.includes(payload.action as CommandAction)
      ? (payload.action as CommandAction)
      : "UNKNOWN";
    if (action === "UNKNOWN") return { ...deterministic, source: "fallback" };

    const item =
      typeof payload.item === "string" && payload.item.trim()
        ? payload.item.trim().toLowerCase()
        : deterministic.item;
    const category: Category = categorize(item ?? "");

    return {
      action,
      item,
      quantity: typeof payload.quantity === "number" ? payload.quantity : deterministic.quantity,
      unit: typeof payload.unit === "string" ? payload.unit : (deterministic.unit ?? null),
      filters: { ...deterministic.filters, ...cleanFilters(payload.filters) },
      confidence: typeof payload.confidence === "number" ? payload.confidence : 0.85,
      transcript,
      language,
      category,
      source: "ai",
    };
  } catch {
    return { ...deterministic, source: "fallback" };
  }
}