import { useState } from "react";
import { Check } from "lucide-react";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  return (
    <article className="hairline animate-rise-in flex items-center gap-3 py-3.5">
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-[0.95rem] font-medium">{product.name}</h3>
        <p className="text-muted-foreground truncate text-xs">
          {product.brand} · {product.size} {product.unit}
        </p>
      </div>
      <span className="text-primary text-sm font-semibold tabular-nums">
        ${product.price.toFixed(2)}
      </span>
      {added ? (
        <span className="text-primary inline-flex items-center gap-1 text-sm font-semibold">
          <Check className="h-4 w-4" />
        </span>
      ) : (
        <button
          type="button"
          onClick={() => {
            setAdded(true);
            onAdd(product);
          }}
          className="border-border press hover:border-primary/60 focus-visible:ring-ring rounded-full border px-3 py-1.5 text-xs font-semibold outline-none focus-visible:ring-2"
          aria-label={`Add ${product.name} to list`}
        >
          + Add
        </button>
      )}
    </article>
  );
}