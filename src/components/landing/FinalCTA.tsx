import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

export function FinalCTA() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="pt-16 pb-28 sm:pt-24 sm:pb-36">
      <div data-revealed={revealed} className="reveal mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="section-label">06 — Get started</p>
        <h2 className="display-xl mt-5 text-[clamp(2.2rem,7vw,4rem)]">Ready to stop typing?</h2>
        <p className="text-muted-foreground mt-5 text-lg">Just say what you need.</p>
        <Link
          to="/app"
          className="bg-primary text-primary-foreground press focus-visible:ring-ring focus-visible:ring-offset-background mt-10 inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          Try ShopVoice <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}