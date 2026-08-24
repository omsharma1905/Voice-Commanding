import { useEffect, useState } from "react";
import { Mic, Search, Check, Sparkles } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

const STAGES = ["Listening", "Understanding", "Filtering", "Results"] as const;

const RESULTS = [
  { name: "Colgate Total Clean", brand: "Colgate", size: "100 ml", price: "$4.49" },
  { name: "Sensodyne Fresh Mint", brand: "Sensodyne", size: "75 ml", price: "$4.79" },
  { name: "Himalaya Herbal Complete", brand: "Himalaya", size: "100 ml", price: "$3.29" },
  { name: "Store Brand Mint Gel", brand: "Daily Care", size: "120 ml", price: "$2.49" },
];

export function VoiceSearchSection() {
  const { ref, revealed } = useReveal<HTMLElement>();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!revealed) return;
    const interval = window.setInterval(
      () => setStage((prev) => (prev + 1) % (STAGES.length + 1)),
      1400,
    );
    return () => window.clearInterval(interval);
  }, [revealed]);

  const showResults = stage >= STAGES.length - 1;

  return (
    <section id="search" ref={ref} className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="section-label">05 — Search &amp; alternatives</p>
        <h2 className="display-xl mt-4 max-w-2xl text-[clamp(2rem,5.5vw,3.25rem)]">
          Ask for what you want.
          <br />
          Filter as you speak.
        </h2>

        <div
          data-revealed={revealed}
          className="reveal mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start"
        >
          <div>
            <div className="border-border/60 bg-surface/40 rounded-3xl border p-6 sm:p-7">
              <p className="meta mb-2">Spoken query</p>
              <p className="text-foreground flex items-start gap-2.5 text-xl sm:text-2xl font-semibold tracking-tight">
                <Mic className="text-primary mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                “Find toothpaste under five dollars”
              </p>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-border/40">
                <div
                  className="tinted flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ ["--tint" as string]: "var(--sky)" }}
                >
                  <Search className="h-3 w-3 text-sky" />
                  Item: <span className="text-foreground">Toothpaste</span>
                </div>
                <div
                  className="tinted flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ ["--tint" as string]: "var(--honey)" }}
                >
                  Max: <span className="text-foreground">&lt; $5.00</span>
                </div>
              </div>
            </div>

            <ol className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-hidden="true">
              {STAGES.map((label, index) => (
                <li
                  key={label}
                  className={cn(
                    "font-mono text-xs tracking-wider uppercase transition-colors duration-500",
                    index <= stage ? "text-primary font-bold" : "text-muted-foreground/40",
                  )}
                >
                  {label}
                </li>
              ))}
            </ol>

            <p className="text-muted-foreground mt-6 max-w-md text-sm leading-relaxed">
              Brand, size, and price filters are pulled directly out of what you say. If something
              is out of stock, ask for an alternative and ShopVoice suggests a close substitute.
            </p>
          </div>

          <div className="border-border/60 bg-surface/40 rounded-3xl border p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-border/50">
              <span className="text-foreground text-sm font-semibold">
                {showResults ? "4 results found" : "Searching products…"}
              </span>
              <span className="meta text-xs">Under $5.00</span>
            </div>

            <ul className="divide-border/40 divide-y">
              {RESULTS.map((result, index) => (
                <li
                  key={result.name}
                  className={cn(
                    "flex items-center justify-between gap-4 py-3.5 transition-all duration-500",
                    showResults ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                  )}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="min-w-0">
                    <span className="text-foreground block truncate text-sm font-medium">
                      {result.name}
                    </span>
                    <span className="meta text-xs">
                      {result.brand} · {result.size}
                    </span>
                  </div>
                  <span className="text-primary text-sm font-semibold tabular-nums shrink-0">
                    {result.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}