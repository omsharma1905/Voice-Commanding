import type { Category, SuggestionKind } from "@/lib/types";

export type Accent = "coral" | "lavender" | "sky" | "honey";

export const accentVar = (accent: Accent) => `var(--${accent})`;

/** Inline style that drives the `tinted` utility and accent-coloured text. */
export function accentStyle(accent: Accent): React.CSSProperties {
  return { ["--tint" as string]: accentVar(accent), color: undefined };
}

/** Small colour signature per shopping category — used as dots and labels only. */
export const CATEGORY_ACCENT: Record<Category, Accent> = {
  Produce: "sky",
  Dairy: "lavender",
  Meat: "coral",
  Bakery: "honey",
  Beverages: "sky",
  Snacks: "honey",
  Pantry: "coral",
  Household: "lavender",
  "Personal Care": "sky",
  Other: "lavender",
};

export const SUGGESTION_ACCENT: Record<SuggestionKind, Accent> = {
  due: "lavender",
  frequent: "honey",
  seasonal: "coral",
  substitute: "sky",
};