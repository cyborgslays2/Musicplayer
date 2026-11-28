"use client";

import Image from "next/image";
import { usePlayer } from "@/context/PlayerContext";
import { formatTime } from "@/lib/format";
import Equalizer from "./Equalizer";
import PopOutPlayer from "./PopOutPlayer";

// Fixed bar at the bottom of every page. Client Component: play/pause state and a seek slider.
export default function PlayerBar() {
  const { current, isPlaying, progress, toggle, next, prev, seek } = usePlayer();
  if (!current) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur" role="region" aria-label="Music player">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 md:grid-cols-[1fr_2fr_1fr]">
        <div className="flex min-w-0 items-center gap-3">
          <Image src={current.cover ?? "/covers/placeholder.svg"} alt="" width={48} height={48} className="size-12 rounded-lg" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{current.title}</p>
            <p className="truncate text-sm text-fog">{current.artist}</p>
          </div>
          <Equalizer active={isPlaying} />
        </div>

        <div className="order-3 col-span-2 flex items-center gap-3 md:order-none md:col-span-1">
          <span className="w-10 text-right text-xs text-fog tabular-nums">{formatTime(progress)}</span>
          <input
            type="range"
            min={0}
            max={current.duration}
            value={Math.min(progress, current.duration)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Seek"
            className="h-1 flex-1 cursor-pointer accent-accent"
          />
          <span className="w-10 text-xs text-fog tabular-nums">{formatTime(current.duration)}</span>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button type="button" onClick={prev} className="rounded-full px-3 py-1.5 text-sm text-fog hover:text-white">Prev</button>
          <button type="button" onClick={toggle} className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-ink">
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={next} className="rounded-full px-3 py-1.5 text-sm text-fog hover:text-white">Next</button>
          <span className="hidden items-center gap-2 lg:flex"><PopOutPlayer /></span>
        </div>
      </div>
    </div>
  );
}
