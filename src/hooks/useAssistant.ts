import { useCallback, useState } from "react";
import { toast } from "sonner";
import { parseVoiceCommand, searchCatalog, getSubstitutes } from "@/lib/assistant.functions";
import { parseCommand } from "@/lib/parser";
import type { ParsedCommand, Product, SearchFilters } from "@/lib/types";
import type { useShoppingList } from "./useShoppingList";

type List = ReturnType<typeof useShoppingList>;

export interface Ambiguity {
  transcript: string;
  item: string;
}

interface SearchState {
  query: string;
  filters: SearchFilters;
  results: Product[] | null;
  loading: boolean;
}

const AMBIGUITY_THRESHOLD = 0.6;

export function useAssistant(list: List) {
  const [processing, setProcessing] = useState(false);
  const [command, setCommand] = useState<ParsedCommand | null>(null);
  const [parserSource, setParserSource] = useState<"ai" | "fallback" | null>(null);
  const [ambiguity, setAmbiguity] = useState<Ambiguity | null>(null);
  const [search, setSearch] = useState<SearchState>({
    query: "",
    filters: {},
    results: null,
    loading: false,
  });

  const runSearch = useCallback(async (query: string, filters: SearchFilters = {}) => {
    setSearch({ query, filters, results: null, loading: true });
    try {
      const response = await searchCatalog({ data: { query, filters } });
      setSearch({
        query,
        filters: response.appliedFilters,
        results: response.results,
        loading: false,
      });
      return response.results.length;
    } catch {
      setSearch({ query, filters, results: [], loading: false });
      toast.error("We couldn't reach the assistant", {
        description: "Your basic shopping-list features are still available.",
      });
      return 0;
    }
  }, []);

  const showSubstitutes = useCallback(async (item: string) => {
    setSearch({ query: `alternatives to ${item}`, filters: {}, results: null, loading: true });
    try {
      const results = await getSubstitutes({ data: { item } });
      setSearch({ query: `alternatives to ${item}`, filters: {}, results, loading: false });
      return results.length;
    } catch {
      setSearch({ query: item, filters: {}, results: [], loading: false });
      return 0;
    }
  }, []);

  const execute = useCallback(
    async (parsed: ParsedCommand) => {
      const item = parsed.item?.trim() ?? "";

      switch (parsed.action) {
        case "ADD": {
          if (!item) return { status: "error" as const, message: "I couldn't tell what to add." };
          const created = list.addItem(item, parsed.quantity ?? 1, parsed.unit ?? null, "voice");
          return {
            status: "success" as const,
            message: `Added ${created.quantity} × ${created.name}`,
          };
        }
        case "REMOVE": {
          const match = item ? list.findItem(item) : undefined;
          if (!match)
            return {
              status: "error" as const,
              message: `${item || "That item"} isn't on your list.`,
            };
          list.removeItem(match.id);
          return { status: "success" as const, message: `Removed ${match.name}` };
        }
        case "UPDATE": {
          const match = item ? list.findItem(item) : undefined;
          if (!match)
            return {
              status: "error" as const,
              message: `${item || "That item"} isn't on your list.`,
            };
          const quantity = parsed.quantity ?? match.quantity;
          list.updateItem(match.id, { quantity, unit: parsed.unit ?? match.unit });
          return {
            status: "success" as const,
            message:
              `Updated ${match.name} → ${quantity} ${parsed.unit ?? match.unit ?? ""}`.trim(),
          };
        }
        case "COMPLETE": {
          const match = item ? list.findItem(item) : undefined;
          if (!match)
            return {
              status: "error" as const,
              message: `${item || "That item"} isn't on your list.`,
            };
          if (!match.completed) list.toggleItem(match.id);
          return { status: "success" as const, message: `Marked ${match.name} as done` };
        }
        case "SEARCH": {
          const count = await runSearch(item, parsed.filters ?? {});
          return {
            status: "success" as const,
            message: `Found ${count} ${item || "product"} results`,
          };
        }
        case "SUBSTITUTE": {
          const count = await showSubstitutes(item);
          return count
            ? { status: "success" as const, message: `Found ${count} alternatives to ${item}` }
            : {
                status: "error" as const,
                message: `No alternatives found for ${item || "that item"}.`,
              };
        }
        case "SUGGEST":
          return { status: "success" as const, message: "Here are your smart suggestions" };
        case "CLEAR":
          list.clearList();
          return { status: "success" as const, message: "Cleared your list" };
        default:
          return { status: "error" as const, message: "I couldn't understand that. Try again." };
      }
    },
    [list, runSearch, showSubstitutes],
  );

  const handleTranscript = useCallback(
    async (transcript: string, language: string) => {
      if (!transcript.trim()) return;
      setProcessing(true);
      setAmbiguity(null);

      let parsed: ParsedCommand;
      let source: "ai" | "fallback" = "fallback";
      try {
        const response = await parseVoiceCommand({ data: { transcript, language } });
        parsed = response;
        source = response.source;
      } catch {
        parsed = parseCommand(transcript, language);
      }

      setCommand(parsed);
      setParserSource(source);

      if (parsed.action === "UNKNOWN" || parsed.confidence < AMBIGUITY_THRESHOLD) {
        if (parsed.item) {
          setAmbiguity({ transcript, item: parsed.item });
          list.logCommand({ transcript, result: "Needs confirmation", status: "ambiguous" });
        } else {
          toast.error("I couldn't understand that", {
            description: "Try “add two bottles of water”.",
          });
          list.logCommand({ transcript, result: "Not understood", status: "error" });
        }
        setProcessing(false);
        return;
      }

      const outcome = await execute(parsed);
      if (outcome.status === "success") toast.success(outcome.message);
      else toast.error(outcome.message);
      list.logCommand({ transcript, result: outcome.message, status: outcome.status });
      setProcessing(false);
    },
    [execute, list],
  );

  const resolveAmbiguity = useCallback(
    async (choice: "add" | "search" | "cancel") => {
      const pending = ambiguity;
      setAmbiguity(null);
      if (!pending || choice === "cancel") return;

      const parsed: ParsedCommand = {
        action: choice === "add" ? "ADD" : "SEARCH",
        item: pending.item,
        quantity: 1,
        confidence: 1,
        transcript: pending.transcript,
        language: "en-US",
      };
      const outcome = await execute(parsed);
      if (outcome.status === "success") toast.success(outcome.message);
      else toast.error(outcome.message);
      list.logCommand({
        transcript: pending.transcript,
        result: outcome.message,
        status: outcome.status,
      });
    },
    [ambiguity, execute, list],
  );

  return {
    processing,
    command,
    parserSource,
    ambiguity,
    resolveAmbiguity,
    handleTranscript,
    search,
    runSearch,
    showSubstitutes,
  };
}