import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

const PHRASINGS = ["Add milk", "I need some milk", "Don't forget the milk", "Put milk on my list"];

const LANGUAGES = [
  { label: "English", phrase: "Add two bottles of milk" },
  { label: "हिन्दी", phrase: "दूध के दो पैकेट जोड़ो" },
  { label: "Español", phrase: "Añade dos botellas de leche" },
];

export function IntelligenceSection() {
  const { ref, revealed } = useReveal<HTMLElement>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(
      () => setActive((prev) => (prev + 1) % PHRASINGS.length),
      1800,
    );
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="section-label">03 — Voice intelligence</p>
        <h2 className="display-xl mt-4 max-w-2xl text-[clamp(2rem,5.5vw,3.25rem)]">
          Say it your way.
          <br />
          ShopVoice gets it.
        </h2>

        <div
          data-revealed={revealed}
          className="reveal mt-14 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,0.9fr)] lg:items-center"
        >
          <div className="border-border/60 bg-surface/40 rounded-3xl border p-6 sm:p-8">
            <p className="meta mb-4">Different natural phrasing</p>
            <ul className="space-y-3.5">
              {PHRASINGS.map((phrase, index) => (
                <li
                  key={phrase}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-base sm:text-lg transition-all duration-300 font-medium",
                    index === active
                      ? "bg-primary/15 text-foreground font-semibold translate-x-1"
                      : "text-muted-foreground/60 hover:text-muted-foreground",
                  )}
                >
                  “{phrase}”
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:flex flex-col items-center justify-center text-muted-foreground/50">
            <ArrowRight className="h-6 w-6 text-primary" aria-hidden="true" />
            <span className="meta mt-1 text-[11px]">Resolves to</span>
          </div>

          <div
            className="tinted rounded-3xl border border-border/60 p-7 text-center"
            style={{ ["--tint" as string]: "var(--lavender)" }}
          >
            <span
              className="mx-auto grid h-12 w-12 place-items-center rounded-full text-background"
              style={{ backgroundColor: "var(--lavender)" }}
            >
              <Check className="h-6 w-6 stroke-[2.5]" />
            </span>
            <p className="text-foreground mt-4 text-2xl font-bold tracking-tight">Milk × 1</p>
            <div className="mt-2 flex items-center justify-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--lavender)" }}
                aria-hidden="true"
              />
              <p className="meta font-medium">Dairy · Added to list</p>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <p className="section-label">Multilingual understanding</p>
          <h3 className="mt-3 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
            Different languages. Same precision.
          </h3>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {LANGUAGES.map((language, index) => (
              <div
                key={language.label}
                data-revealed={revealed}
                className="reveal hairline border-border/60 bg-surface/30 rounded-2xl border p-5 sm:p-6"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <span className="text-primary font-mono text-xs font-semibold uppercase">
                  {language.label}
                </span>
                <p className="text-foreground mt-3 text-base sm:text-lg font-medium leading-snug">
                  “{language.phrase}”
                </p>
                <p className="text-muted-foreground meta mt-4 flex items-center gap-1.5 pt-3 border-t border-border/40">
                  <Check className="h-3.5 w-3.5 text-primary" /> Milk × 2 bottles
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}