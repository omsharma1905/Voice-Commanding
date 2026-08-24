import { Check, Mic, MicOff, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VoiceStatus } from "@/hooks/useSpeechRecognition";

interface VoiceOrbProps {
  status: VoiceStatus;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: { shell: "h-16 w-16", core: "h-12 w-12", icon: "h-5 w-5" },
  md: { shell: "h-24 w-24", core: "h-[4.5rem] w-[4.5rem]", icon: "h-6 w-6" },
  lg: { shell: "h-32 w-32 sm:h-36 sm:w-36", core: "h-24 w-24 sm:h-28 sm:w-28", icon: "h-8 w-8" },
} as const;

export function VoiceOrb({ status, size = "md", className }: VoiceOrbProps) {
  const s = SIZES[size];
  const listening = status === "listening";
  const processing = status === "processing";
  const success = status === "success";
  const unsupported = status === "unsupported";

  return (
    <div className={cn("relative grid place-items-center", s.shell, className)} aria-hidden="true">
      {listening && (
        <>
          <span
            className="animate-ring-out absolute inset-0 rounded-full border"
            style={{ borderColor: "color-mix(in oklab, var(--coral) 45%, transparent)" }}
          />
          <span
            className="animate-ring-out absolute inset-0 rounded-full border"
            style={{
              borderColor: "color-mix(in oklab, var(--lavender) 45%, transparent)",
              animationDelay: "1.1s",
            }}
          />
        </>
      )}

      <span
        className={cn(
          "relative grid place-items-center rounded-full transition-transform duration-300",
          s.core,
          !listening && !processing && "animate-breathe",
          listening && "scale-105",
        )}
        style={{
          backgroundColor: success
            ? "color-mix(in oklab, var(--success) 16%, var(--background))"
            : listening
              ? "var(--coral)"
              : "color-mix(in oklab, var(--coral) 16%, var(--background))",
          boxShadow: "var(--shadow-soft)",
        }}
      >
        <span
          style={{
            color: success
              ? "var(--success)"
              : listening
                ? "var(--primary-foreground)"
                : "var(--coral)",
          }}
        >
          {unsupported ? (
            <MicOff className={s.icon} />
          ) : success ? (
            <Check className={cn(s.icon, "animate-pop-in")} />
          ) : listening ? (
            <Square className={cn(s.icon, "fill-current")} />
          ) : processing ? (
            <ProcessingDots />
          ) : (
            <Mic className={s.icon} />
          )}
        </span>
      </span>
    </div>
  );
}

function ProcessingDots() {
  return (
    <span className="flex items-end gap-1">
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className="animate-dot-bounce h-1.5 w-1.5 rounded-full bg-current"
          style={{ animationDelay: `${dot * 0.15}s` }}
        />
      ))}
    </span>
  );
}

export function VoiceWave({ active, bars = 9 }: { active: boolean; bars?: number }) {
  if (!active) return null;
  return (
    <div className="flex h-4 items-center justify-center gap-[3px]" aria-hidden="true">
      {Array.from({ length: bars }).map((_, index) => (
        <span
          key={index}
          className="animate-wave-bar w-[3px] origin-center rounded-full"
          style={{
            height: "100%",
            backgroundColor: index % 2 ? "var(--lavender)" : "var(--coral)",
            opacity: 0.75,
            animationDelay: `${index * 80}ms`,
          }}
        />
      ))}
    </div>
  );
}