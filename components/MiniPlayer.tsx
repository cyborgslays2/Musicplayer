"use client";

import type { CSSProperties } from "react";
import { usePlayer } from "@/context/PlayerContext";
import { formatTime } from "@/lib/format";

// The compact player shown inside the pop-out (Picture-in-Picture) window.
export default function MiniPlayer() {
  const { current, isPlaying, progress, toggle, next, prev } = usePlayer();

  if (!current) {
    return <p className="p-4 text-sm text-fog">Nothing is playing.</p>;
  }

  return (
    <div className="flex h-screen flex-col justify-center gap-3 bg-ink p-4 text-white" style={{ "--accent": current.color } as CSSProperties}>
      <div className="min-w-0">
        <p className="truncate font-bold">{current.title}</p>
        <p className="truncate text-sm text-fog">{current.artist}</p>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full bg-accent" style={{ width: `${Math.min(100, (progress / current.duration) * 100)}%` }} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-fog tabular-nums">{formatTime(progress)} / {formatTime(current.duration)}</span>
        <div className="flex gap-2">
          <button type="button" onClick={prev} aria-label="Previous track" className="rounded-full border border-line px-3 py-1">Prev</button>
          <button type="button" onClick={toggle} className="rounded-full bg-accent px-4 py-1 font-semibold text-ink">
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={next} aria-label="Next track" className="rounded-full border border-line px-3 py-1">Next</button>
        </div>
      </div>
    </div>
  );
}
