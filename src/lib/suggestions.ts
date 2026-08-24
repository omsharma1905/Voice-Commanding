import { PRODUCTS, categorize } from "./catalog";
import type { HistoryEntry, Product, Suggestion } from "./types";

const DAY_MS = 86_400_000;

interface ItemStats {
  item: string;
  purchases: number;
  averageIntervalDays: number | null;
  daysSinceLastPurchase: number;
}

export function computeStats(history: HistoryEntry[]): ItemStats[] {
  const byItem = new Map<string, number[]>();
  history.forEach((entry) => {
    const key = entry.item.toLowerCase();
    const dates = byItem.get(key) ?? [];
    dates.push(new Date(entry.purchasedAt).getTime());
    byItem.set(key, dates);
  });

  const now = Date.now();
  return [...byItem.entries()].map(([item, times]) => {
    const sorted = [...times].sort((a, b) => a - b);
    const gaps: number[] = [];
    for (let i = 1; i < sorted.length; i += 1) gaps.push((sorted[i]! - sorted[i - 1]!) / DAY_MS);
    const averageIntervalDays = gaps.length
      ? Math.round(gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length)
      : null;
    return {
      item,
      purchases: sorted.length,
      averageIntervalDays,
      daysSinceLastPurchase: Math.round((now - sorted[sorted.length - 1]!) / DAY_MS),
    };
  });
}

function seasonalProducts(): Product[] {
  return PRODUCTS.filter((product) => product.seasonal);
}

export function findSubstitutes(itemName: string): Product[] {
  const query = itemName.toLowerCase().trim();
  if (!query) return [];
  const source =
    PRODUCTS.find((p) => p.name.toLowerCase() === query) ??
    PRODUCTS.find((p) => p.tags.includes(query)) ??
    PRODUCTS.find((p) => p.name.toLowerCase().includes(query) && p.substitutes?.length) ??
    PRODUCTS.find((p) => p.name.toLowerCase().includes(query));
  if (!source) return [];
  if (source.substitutes?.length) {
    return source.substitutes
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }
  return PRODUCTS.filter(
    (p) =>
      p.id !== source.id &&
      p.category === source.category &&
      p.tags.some((t) => source.tags.includes(t)),
  ).slice(0, 3);
}

export function buildSuggestions(history: HistoryEntry[], currentItems: string[]): Suggestion[] {
  const onList = new Set(currentItems.map((name) => name.toLowerCase()));
  const stats = computeStats(history);
  const suggestions: Suggestion[] = [];

  stats
    .filter((stat) => stat.averageIntervalDays !== null && !onList.has(stat.item))
    .sort(
      (a, b) =>
        b.daysSinceLastPurchase / (b.averageIntervalDays || 1) -
        a.daysSinceLastPurchase / (a.averageIntervalDays || 1),
    )
    .forEach((stat) => {
      const interval = stat.averageIntervalDays!;
      if (stat.daysSinceLastPurchase >= interval) {
        suggestions.push({
          id: `due-${stat.item}`,
          kind: "due",
          title: `You're probably due for ${stat.item}`,
          reason: `You buy it roughly every ${interval} days — last purchase was ${stat.daysSinceLastPurchase} days ago.`,
          item: stat.item,
          category: categorize(stat.item),
          emoji: "✨",
        });
      } else if (stat.purchases >= 3) {
        suggestions.push({
          id: `frequent-${stat.item}`,
          kind: "frequent",
          title: `You buy ${stat.item} often`,
          reason: `${stat.purchases} purchases in the last month. Add it again?`,
          item: stat.item,
          category: categorize(stat.item),
          emoji: "🔁",
        });
      }
    });

  seasonalProducts()
    .filter((product) => !onList.has(product.name.toLowerCase()))
    .slice(0, 2)
    .forEach((product) => {
      suggestions.push({
        id: `seasonal-${product.id}`,
        kind: "seasonal",
        title: `${product.name} is in season`,
        reason: `Seasonal pick — ${product.brand}, $${product.price.toFixed(2)} per ${product.size} ${product.unit}.`,
        item: product.name,
        category: product.category,
        emoji: "🍉",
      });
    });

  currentItems.slice(0, 3).forEach((name) => {
    const [alternative] = findSubstitutes(name);
    if (!alternative || onList.has(alternative.name.toLowerCase())) return;
    suggestions.push({
      id: `sub-${alternative.id}`,
      kind: "substitute",
      title: `Try ${alternative.name} instead of ${name}`,
      reason: `${alternative.brand} · $${alternative.price.toFixed(2)} · ${alternative.tags.slice(0, 2).join(", ")}`,
      item: alternative.name,
      category: alternative.category,
      emoji: "🌱",
    });
  });

  return suggestions.slice(0, 6);
}