import { ShoppingItemRow } from "./ShoppingItemRow";
import { CATEGORIES, type Category, type ShoppingItem } from "@/lib/types";
import { CATEGORY_ACCENT, accentVar } from "@/lib/accents";

interface ShoppingListProps {
  items: ShoppingItem[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, patch: Partial<ShoppingItem>) => void;
}

export function ShoppingList({ items, onToggle, onRemove, onUpdate }: ShoppingListProps) {
  if (items.length === 0) {
    return (
      <div className="border-border/70 rounded-2xl border border-dashed px-6 py-12 text-center">
        <p className="text-foreground text-sm font-medium">Your list is empty</p>
        <p className="text-muted-foreground mt-1 text-sm">
          Tap the microphone and say “add two bottles of water”.
        </p>
      </div>
    );
  }

  const grouped = CATEGORIES.map((category) => ({
    category,
    accent: CATEGORY_ACCENT[category] || "lavender",
    items: items.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <div className="space-y-6">
      {grouped.map(({ category, accent, items: groupItems }) => (
        <section key={category} aria-labelledby={`category-${category}`}>
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: accentVar(accent) }}
                aria-hidden="true"
              />
              <h3 id={`category-${category}`} className="section-label">
                {category}
              </h3>
            </div>
            <span className="text-muted-foreground text-xs tabular-nums">{groupItems.length}</span>
          </div>
          <ul className="divide-border/70 divide-y">
            {groupItems.map((item) => (
              <ShoppingItemRow
                key={item.id}
                item={item}
                categoryAccent={accent}
                onToggle={onToggle}
                onRemove={onRemove}
                onUpdate={onUpdate}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}