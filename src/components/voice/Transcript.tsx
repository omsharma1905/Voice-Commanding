import { VoiceWave } from "./VoiceOrb";
import type { ParsedCommand } from "@/lib/types";

interface TranscriptProps {
  listening: boolean;
  transcript: string;
  command: ParsedCommand | null;
  parserSource: "ai" | "fallback" | null;
}

export function Transcript({ listening, transcript, command, parserSource }: TranscriptProps) {
  if (!listening && !transcript && !command) return null;

  return (
    <div className="animate-rise-in mx-auto mt-8 max-w-xl text-center" aria-live="polite">
      {listening && <VoiceWave active />}
      <p className="text-foreground mt-3 text-xl leading-snug font-medium tracking-tight text-balance sm:text-2xl">
        {transcript ? `“${transcript}”` : "Say what you need — “add two bottles of milk”"}
      </p>
      {command && command.action !== "UNKNOWN" && (
        <div className="text-muted-foreground mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[0.7rem] tracking-wide uppercase">
          <span className="text-primary">{command.action}</span>
          {command.item && <span>· {command.item}</span>}
          {command.quantity ? <span>· qty {command.quantity}</span> : null}
          {command.unit ? <span>{command.unit}</span> : null}
          {parserSource && <span>· {parserSource === "ai" ? "AI parser" : "fallback parser"}</span>}
        </div>
      )}
    </div>
  );
}