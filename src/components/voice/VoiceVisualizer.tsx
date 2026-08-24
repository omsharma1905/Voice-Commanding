interface VoiceVisualizerProps {
  active: boolean;
}

export function VoiceVisualizer({ active }: VoiceVisualizerProps) {
  if (!active) return null;
  return (
    <div className="flex h-6 items-end justify-center gap-1" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((index) => (
        <span
          key={index}
          className="animate-wave-bar w-1 origin-bottom rounded-full bg-primary/70"
          style={{ height: "100%", animationDelay: `${index * 90}ms` }}
        />
      ))}
    </div>
  );
}