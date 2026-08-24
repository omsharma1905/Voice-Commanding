import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { IntelligenceSection } from "@/components/landing/IntelligenceSection";
import { SmartSuggestionsSection } from "@/components/landing/SmartSuggestionsSection";
import { VoiceSearchSection } from "@/components/landing/VoiceSearchSection";
import { FinalCTA } from "@/components/landing/FinalCTA";

export function Landing() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <IntelligenceSection />
        <SmartSuggestionsSection />
        <VoiceSearchSection />
        <FinalCTA />
      </main>
    </div>
  );
}