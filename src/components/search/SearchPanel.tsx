import { useEffect, useState } from "react";
import { Search, Mic } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "./ProductCard";
import type { Product, SearchFilters } from "@/lib/types";

interface SearchPanelProps {
  query: string;
  filters: SearchFilters;
  results: Product[] | null;
  loading: boolean;
  onSearch: (query: string) => void;
  onVoiceSearch: () => void;
  onAdd: (product: Product) => void;
  voiceAvailable: boolean;
}

function filterChips(filters: SearchFilters): string[] {
  const chips: string[] = [];
  if (filters.brand) chips.push(`Brand: ${filters.brand}`);
  if (typeof filters.minPrice === "number") chips.push(`Min $${filters.minPrice}`);
  if (typeof filters.maxPrice === "number") chips.push(`Max $${filters.maxPrice}`);
  if (filters.size) chips.push(`Size: ${filters.size}`);
  filters.tags?.forEach((tag) => chips.push(tag));
  return chips;
}

export function SearchPanel({
  query,
  filters,
  results,
  loading,
  onSearch,
  onVoiceSearch,
  onAdd,
  voiceAvailable,
}: SearchPanelProps) {
  const [draft, setDraft] = useState(query);
  const chips = filterChips(filters);

  useEffect(() => {
    setDraft(query);
  }, [query]);

  return (
    <div className="space-y-4">
      <form
        className="relative flex items-center"
        onSubmit={(event) => {
          event.preventDefault();
          if (draft.trim()) {
            onSearch(draft.trim());
          }
        }}
        role="search"
      >
        <Search className="text-muted-foreground pointer-events-none absolute left-3.5 h-4 w-4" />
        <input
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Find toothpaste under five dollars…"
          aria-label="Search products"
          className="border-input bg-surface text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 h-11 w-full rounded-full border py-2 pr-11 pl-10 text-sm shadow-none transition-[color,box-shadow] outline-none focus-visible:ring-[3px]"
        />
        {voiceAvailable && (
          <button
            type="button"
            aria-label="Search by voice"
            onClick={onVoiceSearch}
            className="text-muted-foreground hover:text-primary hover:bg-secondary focus-visible:ring-ring absolute right-2.5 flex h-7 w-7 items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2"
          >
            <Mic className="h-4 w-4" />
          </button>
        )}
      </form>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="section-label">Filters detected:</span>
          {chips.map((chip) => (
            <Badge key={chip} variant="secondary" className="rounded-full font-normal">
              {chip}
            </Badge>
          ))}
        </div>
      )}

      {loading && (
        <div className="space-y-2">
          {[0, 1, 2].map((index) => (
            <Skeleton key={index} className="h-16 w-full rounded-2xl" />
          ))}
          <p className="text-muted-foreground animate-pulse text-xs">Searching products…</p>
        </div>
      )}

      {!loading && results && results.length === 0 && (
        <div className="border-border/70 rounded-2xl border border-dashed px-6 py-10 text-center">
          <p className="text-foreground text-sm font-medium">No products found</p>
          <p className="text-muted-foreground mt-1 text-sm">
            Try a different product or price range.
          </p>
        </div>
      )}

      {!loading && results && results.length > 0 && (
        <>
          <p className="text-muted-foreground text-xs font-medium tabular-nums">
            {results.length} results
          </p>
          <div className="space-y-1">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={onAdd} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}