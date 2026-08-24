import { useState } from "react";
import { Check, Minus, Plus, Trash2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { ShoppingItem } from "@/lib/types";
import type { Accent } from "@/lib/accents";

interface ShoppingItemRowProps {
  item: ShoppingItem;
  categoryAccent?: Accent;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, patch: Partial<ShoppingItem>) => void;
}

export function ShoppingItemRow({ item, onToggle, onRemove, onUpdate }: ShoppingItemRowProps) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(item.name);

  const saveName = () => {
    const name = draftName.trim();
    if (name) onUpdate(item.id, { name });
    else setDraftName(item.name);
    setEditing(false);
  };

  return (
    <li className="animate-rise-in group flex items-center gap-3 py-2.5">
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-label={
          item.completed ? `Mark ${item.name} as not bought` : `Mark ${item.name} as bought`
        }
        aria-pressed={item.completed}
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
          "focus-visible:ring-ring outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
          item.completed
            ? "bg-primary border-primary text-primary-foreground"
            : "border-border hover:border-primary",
        )}
      >
        {item.completed && <Check className="h-3.5 w-3.5" />}
      </button>

      {editing ? (
        <Input
          autoFocus
          value={draftName}
          onChange={(event) => setDraftName(event.target.value)}
          onBlur={saveName}
          onKeyDown={(event) => event.key === "Enter" && saveName()}
          className="h-8 flex-1"
          aria-label="Item name"
        />
      ) : (
        <span
          className={cn(
            "flex-1 truncate text-[0.95rem]",
            item.completed && "text-muted-foreground line-through",
          )}
        >
          {item.name}
        </span>
      )}

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          aria-label={`Decrease quantity of ${item.name}`}
          onClick={() => onUpdate(item.id, { quantity: Math.max(1, item.quantity - 1) })}
        >
          <Minus className="h-3.5 w-3.5" />
        </Button>
        <span className="text-muted-foreground min-w-[4.5rem] text-center text-xs tabular-nums">
          {item.quantity} {item.unit ?? ""}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          aria-label={`Increase quantity of ${item.name}`}
          onClick={() => onUpdate(item.id, { quantity: item.quantity + 1 })}
        >
          <Plus className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
          aria-label={`Rename ${item.name}`}
          onClick={() => setEditing(true)}
        >
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-destructive h-7 w-7 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
          aria-label={`Remove ${item.name}`}
          onClick={() => onRemove(item.id)}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </li>
  );
}