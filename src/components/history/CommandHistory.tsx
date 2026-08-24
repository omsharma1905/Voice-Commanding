import { Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CommandLogEntry } from "@/lib/types";

const TONE = {
  success: "text-primary",
  ambiguous: "text-warning",
  error: "text-destructive",
} as const;

function time(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function CommandHistory({ entries }: { entries: CommandLogEntry[] }) {
  if (entries.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">
        Nothing yet. Your recent commands will show up here.
      </p>
    );
  }

  return (
    <ol className="space-y-0">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="hairline animate-rise-in grid grid-cols-[3.2rem_minmax(0,1fr)] gap-3 py-3"
        >
          <span className="text-muted-foreground pt-0.5 font-mono text-[0.7rem] tabular-nums">
            {time(entry.at)}
          </span>
          <div className="min-w-0">
            <p className="flex items-start gap-1.5 text-sm">
              <Mic
                className="text-muted-foreground mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span className="min-w-0 truncate">{entry.transcript}</span>
            </p>
            <p className={cn("mt-0.5 pl-5 text-xs", TONE[entry.status])}>{entry.result}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}