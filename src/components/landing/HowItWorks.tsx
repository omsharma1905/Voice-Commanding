import { useReveal } from "@/hooks/useReveal";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function HowItWorks() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section id="how" ref={ref} className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="section-label">02 — How it works</p>
        <h2 className="display-xl mt-4 max-w-2xl text-[clamp(2rem,5.5vw,3.25rem)]">
          One sentence in.
          <br />A finished list out.
        </h2>

        <div className="mt-16 space-y-0">
          <div
            data-revealed={revealed}
            className="reveal hairline grid gap-6 py-10 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-10 lg:grid-cols-[6rem_16rem_minmax(0,1fr)]"
            style={{ transitionDelay: "0ms" }}
          >
            <span className="text-primary font-mono text-sm font-semibold">01</span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">You speak</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Tap once and talk naturally. No rigid syntax or robot commands to memorize.
              </p>
            </div>
            <div className="flex items-center">
              <div className="border-border/60 bg-surface/50 w-full max-w-md rounded-2xl border p-5 sm:p-6">
                <p className="meta">Audio input</p>
                <p className="text-foreground mt-2 text-xl font-medium tracking-tight">
                  “Add two bottles of milk”
                </p>
              </div>
            </div>
          </div>

          <div
            data-revealed={revealed}
            className="reveal hairline grid gap-6 py-10 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-10 lg:grid-cols-[6rem_16rem_minmax(0,1fr)]"
            style={{ transitionDelay: "120ms" }}
          >
            <span className="text-primary font-mono text-sm font-semibold">02</span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                ShopVoice understands
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Extracts intent, item name, unit, and quantity with automatic category assignment.
              </p>
            </div>
            <div className="flex items-center">
              <div className="border-border/60 bg-surface/50 w-full max-w-md rounded-2xl border p-5 sm:p-6">
                <p className="meta">Parsed intent</p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground text-xs block">Item</span>
                    <span className="text-foreground font-semibold">Milk</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-xs block">Quantity &amp; Unit</span>
                    <span className="text-foreground font-semibold">2 bottles</span>
                  </div>
                  <div className="col-span-2 flex items-center gap-2 pt-1 border-t border-border/40">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: "var(--lavender)" }}
                      aria-hidden="true"
                    />
                    <span className="text-muted-foreground text-xs">Category:</span>
                    <span className="text-foreground text-xs font-semibold">Dairy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            data-revealed={revealed}
            className="reveal hairline grid gap-6 py-10 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-10 lg:grid-cols-[6rem_16rem_minmax(0,1fr)]"
            style={{ transitionDelay: "240ms" }}
          >
            <span className="text-primary font-mono text-sm font-semibold">03</span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Your list updates
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Categorized, counted, and saved to your list the moment you finish talking.
              </p>
            </div>
            <div className="flex items-center">
              <div
                className="tinted w-full max-w-md rounded-2xl border border-border/60 p-5 sm:p-6"
                style={{ ["--tint" as string]: "var(--lavender)" }}
              >
                <p className="meta">Shopping list</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-6 w-6 place-items-center rounded-full text-background"
                      style={{ backgroundColor: "var(--lavender)" }}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span className="text-foreground text-base font-semibold">Milk</span>
                  </div>
                  <span className="text-muted-foreground text-sm font-medium">2 bottles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}