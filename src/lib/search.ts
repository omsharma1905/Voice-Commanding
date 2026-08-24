import { PRODUCTS } from "./catalog";
import type { Product, SearchFilters } from "./types";

function matchesQuery(product: Product, query: string): boolean {
  if (!query) return true;
  const words = query.split(" ").filter(Boolean);
  const haystack =
    `${product.name} ${product.brand} ${product.category} ${product.tags.join(" ")}`.toLowerCase();
  return words.some((word) => haystack.includes(word.replace(/s$/, "")));
}

export function searchProducts(query: string, filters: SearchFilters = {}): Product[] {
  const normalized = query.toLowerCase().trim();

  return PRODUCTS.filter((product) => {
    if (!matchesQuery(product, normalized)) return false;
    if (filters.brand && !product.brand.toLowerCase().includes(filters.brand.toLowerCase()))
      return false;
    if (typeof filters.minPrice === "number" && product.price < filters.minPrice) return false;
    if (typeof filters.maxPrice === "number" && product.price > filters.maxPrice) return false;
    if (filters.category && product.category !== filters.category) return false;
    if (filters.tags?.length && !filters.tags.every((tag) => product.tags.includes(tag)))
      return false;
    if (filters.size) {
      const size = filters.size.toLowerCase();
      const isLarge = Number(product.size) >= 1 && ["L", "kg", "bottle"].includes(product.unit);
      if (size.includes("large") || size.includes("grande"))
        return isLarge || product.tags.includes("large");
      if (size.includes("small") || size.includes("pequeño")) return !isLarge;
    }
    return true;
  }).sort((a, b) => a.price - b.price);
}

export function detectBrand(query: string): string | undefined {
  const normalized = query.toLowerCase();
  const brands = [...new Set(PRODUCTS.map((p) => p.brand))];
  return brands.find((brand) => normalized.includes(brand.toLowerCase()));
}