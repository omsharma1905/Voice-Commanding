import { useReveal } from "@/hooks/useReveal";
import { Sparkles, History, SunMedium, RefreshCw, Plus } from "lucide-react";

const SUGGESTION_TYPES = [
  {
    icon: Sparkles,
    type: "Smart suggestion",
    accent: "var(--lavender)",
    text: "Restock reminders timed to your consumption pace.",
  },
  {
    icon: History,
    type: "Frequently bought",
    accent: "var(--honey)",
    text: "Your weekly essentials automatically surfaced.",
  },
  {
    icon: SunMedium,
    type: "Seasonal pick",
    accent: "var(--coral)",
    text: "In-season produce at peak quality and value.",
  },
  {
    icon: RefreshCw,
    type: "Substitute",
    accent: "var(--sky)",
    text: "Instant alternatives when favorites are unavailable.",
  },
];

export function SmartSuggestionsSection() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section id="suggestions" ref={ref} className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center">
          <div>
            <p className="section-label">04 — Smart suggestions</p>
            <h2 className="display-xl mt-4 text-[clamp(2rem,5.5vw,3.25rem)]">
              It remembers what
              <br />
              you usually forget.
            </h2>
            <p className="text-muted-foreground mt-6 max-w-md text-lg leading-relaxed">
              ShopVoice learns your rhythm from what you actually buy — intervals, frequency, and
              season — and quietly points it out. No nagging, no ads.
            </p>

            <div className="mt-10 space-y-3">
              {SUGGESTION_TYPES.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.type}
                    data-revealed={revealed}
                    className="reveal hairline flex items-start gap-3.5 py-3.5"
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <span
                      className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md"
                      style={{
                        backgroundColor: `color-mix(in oklab, ${item.accent} 20%, transparent)`,
                        color: item.accent,
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <span className="text-foreground text-sm font-semibold">{item.type}</span>
                      <p className="text-muted-foreground text-sm leading-normal">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            data-revealed={revealed}
            className="reveal space-y-4"
            style={{ transitionDelay: "200ms" }}
          >
            {/* Primary Suggestion Card - Due/Smart */}
            <div
              className="tinted rounded-3xl border border-border/60 p-6 sm:p-7 transition-all"
              style={{ ["--tint" as string]: "var(--lavender)" }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: "var(--lavender)" }}
                />
                <p className="meta font-semibold" style={{ color: "var(--lavender)" }}>
                  Smart suggestion · Restock due
                </p>
              </div>
              <p className="text-foreground mt-3 text-xl font-semibold tracking-tight">
                You usually buy milk every 7 days.
              </p>
              <p className="text-muted-foreground mt-1 text-sm">
                It's been 8 days since your last order.
              </p>

              <div className="border-border/50 bg-surface/60 mt-6 flex items-center justify-between gap-3 rounded-2xl border p-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden="true">
                    🥛
                  </span>
                  <div>
                    <span className="text-foreground text-base font-semibold block">Milk</span>
                    <span className="meta text-xs">Dairy · 2 bottles</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="bg-primary text-primary-foreground press hover:bg-primary/90 inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <Plus className="h-3.5 w-3.5" /> Add
                </button>
              </div>
            </div>

            {/* Secondary Suggestion Card - Substitute */}
            <div
              className="tinted rounded-3xl border border-border/60 p-5 sm:p-6"
              style={{ ["--tint" as string]: "var(--sky)" }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: "var(--sky)" }}
                  />
                  <p className="meta font-semibold" style={{ color: "var(--sky)" }}>
                    Substitute · Plant-based alternative
                  </p>
                </div>
                <span className="meta text-xs">Pantry</span>
              </div>
              <p className="text-foreground mt-2 text-base font-medium">
                Try <span className="font-semibold">Oat Milk</span> or{" "}
                <span className="font-semibold">Almond Milk</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}