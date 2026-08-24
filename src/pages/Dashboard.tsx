import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { ArrowLeft, Info } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { VoiceButton } from "@/components/voice/VoiceButton";
import { Transcript } from "@/components/voice/Transcript";
import { ShoppingList } from "@/components/shopping/ShoppingList";
import { AddItemDialog } from "@/components/shopping/AddItemDialog";
import { SuggestionsPanel } from "@/components/suggestions/SuggestionsPanel";
import { SearchPanel } from "@/components/search/SearchPanel";
import { CommandHistory } from "@/components/history/CommandHistory";
import { useShoppingList } from "@/hooks/useShoppingList";
import { useSpeechRecognition, type VoiceStatus } from "@/hooks/useSpeechRecognition";
import { useAssistant } from "@/hooks/useAssistant";
import { getSuggestions } from "@/lib/assistant.functions";
import { LANGUAGES } from "@/lib/parser";
import type { Product, Suggestion } from "@/lib/types";

const EXAMPLES = [
  "Add two bottles of milk",
  "I need five apples",
  "Remove milk",
  "Change apples to ten",
  "Find toothpaste under five dollars",
  "Show me alternatives to milk",
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function Section({
  id,
  title,
  subtitle,
  action,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-24">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-foreground">{title}</h2>
          {subtitle && <p className="meta mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Dashboard() {
  const list = useShoppingList();
  const assistant = useAssistant(list);
  const [language, setLanguage] = useState<string>(LANGUAGES[0].code);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [suggestionsLoading, setSuggestionsLoading] = useState(true);
  const [suggestionsError, setSuggestionsError] = useState(false);
  const [justSucceeded, setJustSucceeded] = useState(false);

  const speech = useSpeechRecognition({
    language,
    onResult: (transcript) => void assistant.handleTranscript(transcript, language),
  });

  const itemNames = useMemo(() => list.items.map((item) => item.name), [list.items]);
  const itemsKey = itemNames.join("|");
  const historyKey = list.history.length;

  useEffect(() => {
    if (!list.hydrated) return;
    let cancelled = false;
    setSuggestionsLoading(true);
    getSuggestions({ data: { items: itemsKey ? itemsKey.split("|") : [], history: list.history } })
      .then((result) => {
        if (cancelled) return;
        setSuggestions(result as Suggestion[]);
        setSuggestionsError(false);
      })
      .catch(() => !cancelled && setSuggestionsError(true))
      .finally(() => !cancelled && setSuggestionsLoading(false));
    return () => {
      cancelled = true;
    };
  }, [itemsKey, historyKey, list.hydrated]);

  useEffect(() => {
    if (speech.error) toast.error(speech.error);
  }, [speech.error]);

  const lastLogId = list.log[0]?.id;
  useEffect(() => {
    if (!lastLogId || list.log[0]?.status !== "success") return;
    setJustSucceeded(true);
    const timer = window.setTimeout(() => setJustSucceeded(false), 1400);
    return () => window.clearTimeout(timer);
  }, [lastLogId, list.log]);

  const status: VoiceStatus = !speech.supported
    ? "unsupported"
    : assistant.processing
      ? "processing"
      : speech.listening
        ? "listening"
        : justSucceeded
          ? "success"
          : speech.error
            ? "error"
            : "idle";

  const addProduct = (product: Product) => {
    list.addItem(product.name, 1, product.unit, "suggestion");
    toast.success(`Added ${product.name}`);
  };

  const addSuggestion = (suggestion: Suggestion) => {
    list.addItem(suggestion.item, 1, null, "suggestion");
    setDismissed((prev) => [...prev, suggestion.id]);
    toast.success(`Added ${suggestion.item} to your list`);
  };

  const visibleSuggestions = suggestions
    .filter((suggestion) => !dismissed.includes(suggestion.id))
    .slice(0, 4);
  const remaining = list.items.filter((item) => !item.completed).length;

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <Toaster position="top-center" richColors />

      <header className="border-border/60 bg-background/80 sticky top-0 z-30 border-b backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex items-center gap-1.5 rounded-full text-sm font-medium outline-none transition-colors focus-visible:ring-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <Link
            to="/"
            className="text-base font-bold tracking-tight text-foreground transition-opacity hover:opacity-90"
            aria-label="ShopVoice home"
          >
            Shop<span className="text-primary">Voice</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger
                className="border-border/70 h-9 w-[112px] rounded-full text-xs"
                aria-label="Recognition language"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((option) => (
                  <SelectItem key={option.code} value={option.code}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
        <section
          aria-label="Voice assistant"
          className="animate-fade-up py-12 text-center sm:py-16"
        >
          <p className="text-muted-foreground text-sm font-medium">{greeting()}.</p>
          <h1 className="display-xl mt-2 text-[clamp(1.9rem,6vw,3rem)]">What do you need?</h1>

          <div className="mt-10 flex justify-center">
            <VoiceButton status={status} onStart={speech.start} onStop={speech.stop} size="lg" />
          </div>

          <Transcript
            listening={speech.listening}
            transcript={speech.transcript}
            command={assistant.command}
            parserSource={assistant.parserSource}
          />

          {assistant.ambiguity && (
            <div className="animate-rise-in border-border/70 bg-surface/70 mx-auto mt-8 max-w-md rounded-3xl border p-5 text-left">
              <p className="text-sm font-semibold">I'm not sure I caught that.</p>
              <p className="text-muted-foreground mt-1 text-sm">Did you mean:</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void assistant.resolveAmbiguity("add")}
                  className="bg-primary text-primary-foreground press rounded-full px-4 py-2 text-sm font-semibold"
                >
                  Add {assistant.ambiguity.item}
                </button>
                <button
                  type="button"
                  onClick={() => void assistant.resolveAmbiguity("search")}
                  className="border-border press rounded-full border px-4 py-2 text-sm"
                >
                  Search for {assistant.ambiguity.item}
                </button>
                <button
                  type="button"
                  onClick={() => void assistant.resolveAmbiguity("cancel")}
                  className="text-muted-foreground hover:text-foreground px-3 py-2 text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {!speech.supported && (
            <p className="text-muted-foreground mx-auto mt-8 flex max-w-md items-start justify-center gap-2 text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />I can't hear you in
              this browser — you can still add, search and manage everything by hand.
            </p>
          )}

          <div className="mt-10 flex flex-wrap justify-center gap-1.5">
            {EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => void assistant.handleTranscript(example, language)}
                className="border-border/70 text-muted-foreground hover:text-foreground hover:border-primary/50 focus-visible:ring-ring rounded-full border px-3.5 py-1.5 text-xs transition-colors outline-none focus-visible:ring-2"
              >
                “{example}”
              </button>
            ))}
          </div>
        </section>

        <div className="grid gap-14 pt-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="space-y-14">
            <Section
              id="list"
              title="Your list"
              subtitle={`${remaining} ${remaining === 1 ? "item" : "items"} to buy`}
              action={
                <AddItemDialog
                  onAdd={(name, quantity, unit) => list.addItem(name, quantity, unit, "text")}
                />
              }
            >
              <ShoppingList
                items={list.items}
                onToggle={list.toggleItem}
                onRemove={list.removeItem}
                onUpdate={list.updateItem}
              />
            </Section>

            <Section id="search" title="Search products">
              <SearchPanel
                query={assistant.search.query}
                filters={assistant.search.filters}
                results={assistant.search.results}
                loading={assistant.search.loading}
                onSearch={(query) => void assistant.handleTranscript(`find ${query}`, language)}
                onVoiceSearch={speech.start}
                onAdd={addProduct}
                voiceAvailable={speech.supported}
              />
            </Section>
          </div>

          <div className="space-y-14">
            <Section id="suggestions" title="You might need this">
              <SuggestionsPanel
                suggestions={visibleSuggestions}
                loading={suggestionsLoading}
                error={suggestionsError}
                onAdd={addSuggestion}
                onDismiss={(id) => setDismissed((prev) => [...prev, id])}
              />
            </Section>

            <Section
              id="history"
              title="Recent activity"
              action={
                <button
                  type="button"
                  onClick={list.resetDemo}
                  className="text-muted-foreground hover:text-foreground text-xs font-medium transition-colors"
                >
                  Reset demo
                </button>
              }
            >
              <CommandHistory entries={list.log} />
            </Section>
          </div>
        </div>
      </main>
    </div>
  );
}