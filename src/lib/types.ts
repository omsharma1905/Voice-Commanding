export type Category =
  | "Produce"
  | "Dairy"
  | "Meat"
  | "Bakery"
  | "Beverages"
  | "Snacks"
  | "Pantry"
  | "Household"
  | "Personal Care"
  | "Other";

export const CATEGORIES: Category[] = [
  "Produce",
  "Dairy",
  "Meat",
  "Bakery",
  "Beverages",
  "Snacks",
  "Pantry",
  "Household",
  "Personal Care",
  "Other",
];

export type AddedVia = "voice" | "text" | "suggestion" | "manual";

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unit: string | null;
  category: Category;
  completed: boolean;
  addedVia: AddedVia;
  createdAt: string;
  updatedAt: string;
}

export interface HistoryEntry {
  item: string;
  quantity: number;
  category: Category;
  purchasedAt: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  size: string;
  unit: string;
  tags: string[];
  seasonal?: boolean | undefined;
  substitutes?: string[] | undefined;
}

export type CommandAction =
  | "ADD"
  | "REMOVE"
  | "UPDATE"
  | "COMPLETE"
  | "SEARCH"
  | "SUGGEST"
  | "SUBSTITUTE"
  | "CLEAR"
  | "UNKNOWN";

export interface SearchFilters {
  brand?: string | undefined;
  minPrice?: number | undefined;
  maxPrice?: number | undefined;
  size?: string | undefined;
  category?: Category | undefined;
  tags?: string[] | undefined;
}

export interface ParsedCommand {
  action: CommandAction;
  item?: string | undefined;
  quantity?: number | undefined;
  unit?: string | null | undefined;
  filters?: SearchFilters | undefined;
  confidence: number;
  transcript: string;
  language: string;
}

export type SuggestionKind = "due" | "frequent" | "seasonal" | "substitute";

export interface Suggestion {
  id: string;
  kind: SuggestionKind;
  title: string;
  reason: string;
  item: string;
  category: Category;
  emoji: string;
}

export interface CommandLogEntry {
  id: string;
  transcript: string;
  result: string;
  status: "success" | "error" | "ambiguous";
  at: string;
}