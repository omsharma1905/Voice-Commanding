import { useEffect, useState } from "react";
import { Check, Search, Sparkles } from "lucide-react";
import { VoiceOrb, VoiceWave } from "@/components/voice/VoiceOrb";
import { cn } from "@/lib/utils";

interface DemoStep {
  said: string;
  understood: string;
  result: string;
  category: string;
  accent: string;
  icon: "check" | "search" | "sparkle";
}

const SCRIPT: DemoStep[] = [
  {
    said: "Add two bottles of milk",
    understood: "Add · milk · 2 bottles",
    result: "Milk × 2",
    category: "Dairy",
    accent: "var(--lavender)",
    icon: "check",
  },
  {
    said: "I need five apples",
    understood: "Add · apples · 5",
    result: "Apples × 5",
    category: "Produce",
    accent: "var(--sky)",
    icon: "check",
  },
  {
    said: "Find toothpaste under $5",
    understood: "Search · toothpaste · max $5",
    result: "4 results",
    category: "Personal care",
    accent: "var(--sky)",
    icon: "search",
  },
  {
    said: "Suggest something I usually buy",
    understood: "Suggest · from your history",
    result: "You're due for rice",
    category: "Pantry",
    accent: "var(--coral)",
    icon: "sparkle",
  },
];

const PHASES = ["listening", "understanding", "done"] as const;
type Phase = (typeof PHASES)[number];
const DURATIONS: Record<Phase, number> = { listening: 2200, understanding: 1100, done: 2200 };

const ICONS = { check: Check, search: Search, sparkle: Sparkles };

export function VoiceDemo({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("listening");
  const [typed, setTyped] = useState("");

  const step = SCRIPT[index]!;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (phase === "done") {
        setIndex((prev) => (prev + 1) % SCRIPT.length);
        setPhase("listening");
      } else {
        setPhase(PHASES[PHASES.indexOf(phase) + 1]!);
      }
    }, DURATIONS[phase]);
    return () => window.clearTimeout(timer);
  }, [phase, index]);

  useEffect(() => {
    if (phase !== "listening") return;
    setTyped("");
    let position = 0;
    const interval = window.setInterval(() => {
      position += 1;
      setTyped(step.said.slice(0, position));
      if (position >= step.said.length) window.clearInterval(interval);
    }, 1500 / step.said.length);
    return () => window.clearInterval(interval);
  }, [phase, step.said]);

  const Icon = ICONS[step.icon];

  return (
    <div className={cn("card-soft mx-auto w-full max-w-md p-7 sm:p-9", compact && "p-5")}>
      <div className="flex flex-col items-center text-center">
        <VoiceOrb
          status={
            phase === "listening"
              ? "listening"
              : phase === "understanding"
                ? "processing"
                : "success"
          }
          size={compact ? "sm" : "md"}
        />

        <div className="mt-6 min-h-[8.5rem] w-full" aria-live="polite">
          <p className="meta">
            {phase === "listening"
              ? "You say"
              : phase === "understanding"
                ? "ShopVoice understands"
                : "Your list"}
          </p>

          <p
            className={cn(
              "text-foreground mt-2 text-xl leading-snug font-semibold tracking-tight text-balance",
              phase === "done" && "text-muted-foreground",
            )}
          >
            “{typed || step.said}”
          </p>

          {phase === "listening" && (
            <div className="mt-4">
              <VoiceWave active />
            </div>
          )}

          {phase === "understanding" && (
            <p className="text-muted-foreground animate-rise-in mt-4 text-sm">{step.understood}</p>
          )}

          {phase === "done" && (
            <div
              className="tinted animate-pop-in mt-4 flex items-center gap-3 rounded-2xl px-4 py-3 text-left"
              style={{ ["--tint" as string]: step.accent }}
            >
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full"
                style={{ backgroundColor: step.accent, color: "var(--background)" }}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{step.result}</span>
                <span className="meta block">{step.category}</span>
              </span>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
          {SCRIPT.map((item, itemIndex) => (
            <span
              key={item.said}
              className={cn(
                "h-1 rounded-full transition-all duration-500",
                itemIndex === index ? "bg-primary w-6" : "bg-border w-1.5",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}