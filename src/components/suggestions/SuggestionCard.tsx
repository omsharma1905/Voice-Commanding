import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { SUGGESTION_ACCENT, accentStyle, accentVar } from "@/lib/accents";
import type { Suggestion } from "@/lib/types";

const KIND_LABEL: Record<Suggestion["kind"], string> = {
  due: "Smart suggestion",
  frequent: "Frequently bought",
  seasonal: "Seasonal pick",
  substitute: "Alternative",
};

interface SuggestionCardProps {
  suggestion: Suggestion;
  onAdd: (suggestion: Suggestion) => void;
  onDismiss: (id: string) => void;
}

export function SuggestionCard({ suggestion, onAdd, onDismiss }: SuggestionCardProps) {
  const [added, setAdded] = useState(false);
  const accent = SUGGESTION_ACCENT[suggestion.kind] || "lavender";

  return (
    <article
      className={cn(
        "tinted animate-rise-in rounded-2xl p-4 sm:p-4.5 border border-border/50 transition-opacity",
        added && "opacity-60",
      )}
      style={accentStyle(accent)}
    >
      <div className="flex items-center justify-between gap-2">
        <p
          className="meta flex items-center gap-1.5 font-semibold"
          style={{ color: accentVar(accent) }}
        >
          <span aria-hidden="true">{suggestion.emoji}</span>
          {KIND_LABEL[suggestion.kind]}
        </p>
      </div>
      <h3 className="text-foreground mt-2 text-base leading-snug font-semibold tracking-tight">
        {suggestion.title}
      </h3>
      <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{suggestion.reason}</p>

      <div className="mt-4 flex items-center gap-3">
        {added ? (
          <span className="text-primary animate-pop-in inline-flex items-center gap-1.5 text-sm font-semibold">
            <Check className="h-4 w-4" /> Added to your list
          </span>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setAdded(true);
                onAdd(suggestion);
              }}
              className="bg-primary text-primary-foreground press hover:bg-primary/90 focus-visible:ring-ring rounded-full px-4 py-1.5 text-xs font-semibold outline-none focus-visible:ring-2"
            >
              + Add
            </button>
            <button
              type="button"
              onClick={() => onDismiss(suggestion.id)}
              className="text-muted-foreground hover:text-foreground text-xs font-medium transition-colors"
            >
              Not now
            </button>
          </>
        )}
      </div>
    </article>
  );
}