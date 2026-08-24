import { VoiceOrb } from "./VoiceOrb";
import { cn } from "@/lib/utils";
import type { VoiceStatus } from "@/hooks/useSpeechRecognition";

interface VoiceButtonProps {
  status: VoiceStatus;
  onStart: () => void;
  onStop: () => void;
  size?: "sm" | "md" | "lg";
  hint?: string;
}

const LABELS: Record<VoiceStatus, string> = {
  idle: "Tap to speak",
  listening: "Listening…",
  processing: "Understanding…",
  success: "Got it",
  error: "Tap to try again",
  unsupported: "Voice isn't available in this browser",
};

export function VoiceButton({ status, onStart, onStop, size = "md", hint }: VoiceButtonProps) {
  const listening = status === "listening";
  const disabled = status === "unsupported" || status === "processing";

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={listening ? onStop : onStart}
        disabled={disabled}
        aria-label={listening ? "Stop listening" : "Start voice command"}
        aria-pressed={listening}
        className={cn(
          "focus-visible:ring-ring focus-visible:ring-offset-background rounded-full outline-none",
          "transition-transform duration-200 focus-visible:ring-2 focus-visible:ring-offset-4",
          "hover:scale-[1.03] active:scale-95 disabled:cursor-not-allowed disabled:opacity-70",
        )}
      >
        <VoiceOrb status={status} size={size} />
      </button>
      <p
        className="text-muted-foreground text-sm font-medium tracking-tight"
        role="status"
        aria-live="polite"
      >
        {hint ?? LABELS[status]}
      </p>
    </div>
  );
}