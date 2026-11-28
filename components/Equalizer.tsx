interface EqualizerProps {
  active: boolean; // bars move only while music is playing
}

export default function Equalizer({ active }: EqualizerProps) {
  return (
    <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="eq-bar w-1 rounded-sm bg-accent"
          style={{ animationDelay: `${i * 0.18}s`, animationPlayState: active ? "running" : "paused" }}
        />
      ))}
    </span>
  );
}
