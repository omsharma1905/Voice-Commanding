import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { VoiceDemo } from "./VoiceDemo";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pt-40 lg:pb-24">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-45"
        style={{ backgroundColor: "color-mix(in oklab, var(--honey) 16%, var(--background))" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-20 h-64 w-64 rounded-full opacity-40"
        style={{ backgroundColor: "color-mix(in oklab, var(--lavender) 14%, var(--background))" }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10">
        <div className="animate-fade-up max-w-xl">
          <p className="eyebrow">Voice-first shopping</p>
          <h1 className="display-xl mt-4 text-[clamp(2.6rem,9vw,4.5rem)]">
            Your shopping list,
            <br />
            without the <span className="text-primary">typing.</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-md text-lg leading-relaxed">
            Say what you need. ShopVoice turns your words into a smarter list — in English, Hindi or
            Spanish.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/app"
              className="bg-primary text-primary-foreground press hover:bg-primary/90 focus-visible:ring-ring focus-visible:ring-offset-background inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              Try ShopVoice <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#how"
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-base transition-colors outline-none focus-visible:ring-2"
            >
              See how it works <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-5">
            {[
              ["Voice-first", "No typing needed", "var(--coral)"],
              ["Your words", "Say it your way", "var(--lavender)"],
              ["Smarter list", "Learns your rhythm", "var(--sky)"],
            ].map(([term, detail, colour]) => (
              <div key={term}>
                <span
                  aria-hidden="true"
                  className="mb-2 block h-1 w-6 rounded-full"
                  style={{ backgroundColor: colour }}
                />
                <dt className="text-foreground text-sm font-semibold tracking-tight">{term}</dt>
                <dd className="text-muted-foreground mt-0.5 text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-fade-up lg:pl-6" style={{ animationDelay: "150ms" }}>
          <VoiceDemo />
        </div>
      </div>
    </section>
  );
}