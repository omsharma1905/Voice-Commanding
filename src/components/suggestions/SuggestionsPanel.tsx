import { SuggestionCard } from "./SuggestionCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { Suggestion } from "@/lib/types";

interface SuggestionsPanelProps {
  suggestions: Suggestion[];
  loading: boolean;
  error: boolean;
  onAdd: (suggestion: Suggestion) => void;
  onDismiss: (id: string) => void;
}

export function SuggestionsPanel({
  suggestions,
  loading,
  error,
  onAdd,
  onDismiss,
}: SuggestionsPanelProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[0, 1].map((index) => (
          <Skeleton key={index} className="h-32 w-full rounded-2xl" />
        ))}
        <p className="text-muted-foreground text-xs">Loading suggestions…</p>
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-muted-foreground text-sm">
        We couldn't reach the assistant for suggestions. Your list still works normally.
      </p>
    );
  }

  if (suggestions.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">
        Nothing to suggest right now — your list looks complete.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {suggestions.map((suggestion) => (
        <SuggestionCard
          key={suggestion.id}
          suggestion={suggestion}
          onAdd={onAdd}
          onDismiss={onDismiss}
        />
      ))}
    </div>
  );
}