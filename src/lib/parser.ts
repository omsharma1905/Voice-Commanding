import { categorize } from "./catalog";
import type { Category, ParsedCommand, SearchFilters } from "./types";

export const LANGUAGES = [
  { code: "en-US", label: "English", short: "en", flag: "🇺🇸" },
  { code: "hi-IN", label: "हिन्दी", short: "hi", flag: "🇮🇳" },
  { code: "es-ES", label: "Español", short: "es", flag: "🇪🇸" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

const NUMBER_WORDS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  a: 1,
  an: 1,
  couple: 2,
  dozen: 12,
  uno: 1,
  una: 1,
  dos: 2,
  tres: 3,
  cuatro: 4,
  cinco: 5,
  seis: 6,
  siete: 7,
  ocho: 8,
  nueve: 9,
  diez: 10,
  ek: 1,
  do: 2,
  teen: 3,
  char: 4,
  paanch: 5,
  chah: 6,
  saat: 7,
  aath: 8,
  nau: 9,
  das: 10,
  एक: 1,
  दो: 2,
  तीन: 3,
  चार: 4,
  पांच: 5,
  पाँच: 6,
  छह: 6,
  सात: 7,
  आठ: 8,
  नौ: 9,
  दस: 10,
};

const UNITS: Record<string, string> = {
  bottle: "bottle",
  bottles: "bottle",
  packet: "packet",
  packets: "packet",
  pack: "pack",
  packs: "pack",
  loaf: "loaf",
  loaves: "loaf",
  box: "box",
  boxes: "box",
  can: "can",
  cans: "can",
  carton: "carton",
  cartons: "carton",
  kg: "kg",
  kilo: "kg",
  kilos: "kg",
  kilogram: "kg",
  kilograms: "kg",
  g: "g",
  gram: "g",
  grams: "g",
  l: "L",
  litre: "L",
  litres: "L",
  liter: "L",
  liters: "L",
  ml: "ml",
  dozen: "dozen",
  bunch: "bunch",
  jar: "jar",
  jars: "jar",
  botella: "bottle",
  botellas: "bottle",
  paquete: "packet",
  paquetes: "packet",
  caja: "box",
  lata: "can",
  पैकेट: "packet",
  बोतल: "bottle",
  किलो: "kg",
  डिब्बा: "box",
  लीटर: "L",
};

interface Keywords {
  add: string[];
  remove: string[];
  update: string[];
  complete: string[];
  search: string[];
  suggest: string[];
  substitute: string[];
  clear: string[];
}

const KEYWORDS: Keywords = {
  add: [
    "add",
    "buy",
    "i need",
    "i want to buy",
    "i want",
    "get me",
    "put",
    "include",
    "pick up",
    "añade",
    "añadir",
    "agrega",
    "agregar",
    "compra",
    "necesito",
    "quiero",
    "जोड़ो",
    "जोड़",
    "डालो",
    "खरीदो",
    "चाहिए",
    "लाओ",
    "जोड़ना",
  ],
  remove: [
    "remove",
    "delete",
    "take off",
    "drop",
    "get rid of",
    "elimina",
    "eliminar",
    "quita",
    "quitar",
    "borra",
    "हटाओ",
    "हटा",
    "निकालो",
    "मिटाओ",
  ],
  update: [
    "change",
    "update",
    "make it",
    "set",
    "modify",
    "cambia",
    "cambiar",
    "actualiza",
    "बदलो",
    "बदल",
  ],
  complete: [
    "mark",
    "done",
    "complete",
    "completed",
    "check off",
    "bought",
    "purchased",
    "marca",
    "completado",
    "comprado",
    "पूरा",
    "हो गया",
    "खरीद लिया",
  ],
  search: [
    "find",
    "search",
    "show me",
    "look for",
    "busca",
    "buscar",
    "encuentra",
    "muestra",
    "ढूंढो",
    "खोजो",
    "दिखाओ",
  ],
  suggest: ["suggest", "recommend", "what should i buy", "sugiere", "recomienda", "सुझाव", "सुझाओ"],
  substitute: [
    "alternative",
    "alternatives",
    "instead of",
    "substitute",
    "replacement",
    "swap",
    "alternativa",
    "alternativas",
    "en vez de",
    "विकल्प",
    "बदले में",
  ],
  clear: [
    "clear list",
    "clear my list",
    "empty list",
    "clear everything",
    "borra la lista",
    "vacía la lista",
    "सूची खाली",
  ],
};

const STOP_WORDS = [
  "please",
  "can you",
  "could you",
  "to my shopping list",
  "from my shopping list",
  "to the shopping list",
  "to my list",
  "from my list",
  "on my list",
  "in my list",
  "to list",
  "my list",
  "shopping list",
  "the",
  "some",
  "a ",
  "an ",
  "of ",
  "for me",
  "por favor",
  "a mi lista",
  "de mi lista",
  "mi lista",
  "lista de compras",
  "मेरी सूची में",
  "सूची से",
  "मेरी लिस्ट में",
  "लिस्ट से",
  "कृपया",
  "के",
];

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.!?¿¡,;]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripStopWords(text: string): string {
  let out = ` ${text} `;
  for (const word of STOP_WORDS) out = out.split(` ${word.trim()} `).join(" ");
  return out.replace(/\s+/g, " ").trim();
}

function matched(text: string, list: string[]): string | null {
  const padded = ` ${text} `;
  const hit = list
    .filter((k) => padded.includes(` ${k} `) || text.startsWith(`${k} `) || text.includes(k))
    .sort((a, b) => b.length - a.length)[0];
  return hit ?? null;
}

function parseNumber(token: string): number | null {
  if (/^\d+(\.\d+)?$/.test(token)) return Number(token);
  return NUMBER_WORDS[token] ?? null;
}

function extractQuantity(text: string): {
  quantity: number | null;
  unit: string | null;
  rest: string;
} {
  const tokens = text.split(" ");
  let quantity: number | null = null;
  let unit: string | null = null;
  const rest: string[] = [];

  tokens.forEach((token) => {
    const value = parseNumber(token);
    if (value !== null && quantity === null) {
      quantity = value;
      return;
    }
    if (UNITS[token] && unit === null) {
      unit = UNITS[token];
      return;
    }
    rest.push(token);
  });

  return { quantity, unit, rest: rest.join(" ").trim() };
}

function extractPriceFilters(text: string): { filters: SearchFilters; rest: string } {
  const filters: SearchFilters = {};
  let rest = text;

  const money = (raw: string) => {
    const numeric = parseNumber(raw.trim());
    return numeric ?? null;
  };

  const between = rest.match(
    /(?:between|entre|के बीच)?\s*\$?([\w.]+)\s*(?:and|to|-|y|और)\s*\$?([\w.]+)\s*(?:dollars|dollar|euros|rupees|रुपये)?/,
  );
  const under = rest.match(
    /(?:under|below|less than|cheaper than|menos de|por debajo de|से कम|के अंदर)\s*\$?([\w.]+)/,
  );
  const over = rest.match(/(?:over|above|more than|más de|से ज्यादा|से अधिक)\s*\$?([\w.]+)/);

  if (under) {
    const value = money(under[1] ?? "");
    if (value !== null) {
      filters.maxPrice = value;
      rest = rest.replace(under[0], " ");
    }
  } else if (over) {
    const value = money(over[1] ?? "");
    if (value !== null) {
      filters.minPrice = value;
      rest = rest.replace(over[0], " ");
    }
  } else if (between && /between|entre|के बीच/.test(rest)) {
    const min = money(between[1] ?? "");
    const max = money(between[2] ?? "");
    if (min !== null && max !== null) {
      filters.minPrice = Math.min(min, max);
      filters.maxPrice = Math.max(min, max);
      rest = rest.replace(between[0], " ").replace(/between|entre|के बीच/, " ");
    }
  }

  rest = rest.replace(/\b(dollars?|euros?|rupees|bucks|रुपये)\b/g, " ");

  if (/\borganic|orgánico|जैविक\b/.test(rest)) {
    filters.tags = [...(filters.tags ?? []), "organic"];
    rest = rest.replace(/organic|orgánico|जैविक/g, " ");
  }
  for (const size of ["large", "small", "family size", "grande", "pequeño"]) {
    if (rest.includes(size)) {
      filters.size = size;
      rest = rest.replace(size, " ");
    }
  }

  return { filters, rest: rest.replace(/\s+/g, " ").trim() };
}

function cleanItem(text: string): string {
  return stripStopWords(text)
    .replace(/\b(to|from|in|on|my|me|is|as|please|it|that|those|these|list)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface ParseResult extends ParsedCommand {
  category: Category;
}

export function parseCommand(rawTranscript: string, language = "en-US"): ParseResult {
  const transcript = rawTranscript.trim();
  const text = normalize(transcript);
  const base = { transcript, language } as const;

  if (!text) {
    return { ...base, action: "UNKNOWN", confidence: 0, category: "Other" };
  }

  if (matched(text, KEYWORDS.clear)) {
    return { ...base, action: "CLEAR", confidence: 0.95, category: "Other" };
  }

  if (matched(text, KEYWORDS.substitute)) {
    const keyword = matched(text, KEYWORDS.substitute)!;
    const item = cleanItem(text.split(keyword).pop() ?? "");
    return {
      ...base,
      action: "SUBSTITUTE",
      item: item || undefined,
      confidence: item ? 0.9 : 0.5,
      category: categorize(item),
    };
  }

  if (matched(text, KEYWORDS.suggest)) {
    return { ...base, action: "SUGGEST", confidence: 0.9, category: "Other" };
  }

  const searchKeyword = matched(text, KEYWORDS.search);
  if (searchKeyword) {
    const tail = text.split(searchKeyword).slice(1).join(searchKeyword);
    const { filters, rest } = extractPriceFilters(tail);
    const { quantity: _q, unit: _u, rest: withoutQty } = extractQuantity(rest);
    const item = cleanItem(withoutQty);
    return {
      ...base,
      action: "SEARCH",
      item: item || undefined,
      filters,
      confidence: item ? 0.9 : 0.5,
      category: categorize(item),
    };
  }

  const completeKeyword = matched(text, KEYWORDS.complete);
  if (completeKeyword) {
    const item = cleanItem(
      text.replace(
        /mark|as done|as complete|done|completed|bought|purchased|marca|comprado|पूरा|हो गया|खरीद लिया/g,
        " ",
      ),
    );
    return {
      ...base,
      action: "COMPLETE",
      item: item || undefined,
      confidence: item ? 0.9 : 0.4,
      category: categorize(item),
    };
  }

  const updateKeyword = matched(text, KEYWORDS.update);
  if (updateKeyword) {
    const tail = text.split(updateKeyword).slice(1).join(" ");
    const [left, right] = tail.split(/ to | a | में |=/);
    const target = cleanItem(left ?? "");
    const { quantity, unit } = extractQuantity(right ?? tail);
    const fallback = extractQuantity(tail);
    return {
      ...base,
      action: "UPDATE",
      item: target || undefined,
      quantity: quantity ?? fallback.quantity ?? undefined,
      unit: unit ?? fallback.unit,
      confidence: target && (quantity ?? fallback.quantity) ? 0.9 : 0.5,
      category: categorize(target),
    };
  }

  const removeKeyword = matched(text, KEYWORDS.remove);
  if (removeKeyword) {
    const item = cleanItem(text.split(removeKeyword).slice(1).join(" "));
    return {
      ...base,
      action: "REMOVE",
      item: item || undefined,
      confidence: item ? 0.92 : 0.4,
      category: categorize(item),
    };
  }

  const addKeyword = matched(text, KEYWORDS.add);
  if (addKeyword) {
    const tail = text.split(addKeyword).slice(1).join(" ") || text;
    const { quantity, unit, rest } = extractQuantity(tail);
    const item = cleanItem(rest);
    return {
      ...base,
      action: "ADD",
      item: item || undefined,
      quantity: quantity ?? 1,
      unit,
      confidence: item ? 0.9 : 0.4,
      category: categorize(item),
    };
  }

  const { quantity, unit, rest } = extractQuantity(text);
  const item = cleanItem(rest);
  if (item && item.split(" ").length <= 4) {
    return {
      ...base,
      action: "ADD",
      item,
      quantity: quantity ?? 1,
      unit,
      confidence: 0.45,
      category: categorize(item),
    };
  }

  return { ...base, action: "UNKNOWN", confidence: 0, category: "Other" };
}