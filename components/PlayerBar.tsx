"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { usePlayer } from "@/context/PlayerContext";
import { formatTime } from "@/lib/format";
import Equalizer from "./Equalizer";
import PopOutPlayer from "./PopOutPlayer";
import LyricsPanel from "./LyricsPanel";

// Fixed bar at the bottom of every page. Client Component: play/pause state and a seek slider.
export default function PlayerBar() {
  const { current, isPlaying, progress, toggle, next, prev, seek } = usePlayer();
  const [lyricsOpen, setLyricsOpen] = useState(false);
  const closeLyrics = useCallback(() => setLyricsOpen(false), []);
  if (!current) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur" role="region" aria-label="Music player">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-3 md:grid-cols-[1fr_2fr_1fr]">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setLyricsOpen(true)}
            aria-label={`Open now playing: ${current.title} by ${current.artist}`}
            className="flex min-w-0 items-center gap-3 rounded-lg text-left hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Image src={current.cover ?? "/covers/placeholder.svg"} alt="" width={48} height={48} className="size-12 shrink-0 rounded-lg" />
            <span className="min-w-0">
              <span className="block truncate font-semibold">{current.title}</span>
              <span className="block truncate text-sm text-fog">{current.artist}</span>
            </span>
          </button>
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

        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <button type="button" onClick={prev} aria-label="Previous track" className="rounded-full px-1 py-1.5 text-sm text-fog hover:text-white sm:px-3">
            <span className="sm:hidden" aria-hidden="true">‹</span>
            <span className="hidden sm:inline">Prev</span>
          </button>
          <button type="button" onClick={toggle} className="rounded-full bg-accent px-3 py-2 text-sm font-bold text-ink sm:px-5">
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={next} aria-label="Next track" className="rounded-full px-1 py-1.5 text-sm text-fog hover:text-white sm:px-3">
            <span className="sm:hidden" aria-hidden="true">›</span>
            <span className="hidden sm:inline">Next</span>
          </button>
          <button type="button" onClick={() => setLyricsOpen((open) => !open)} aria-expanded={lyricsOpen} className="rounded-full px-2 py-1.5 text-sm text-fog hover:text-white sm:px-3">
            Lyrics
          </button>
          <span className="hidden items-center gap-2 lg:flex"><PopOutPlayer /></span>
        </div>
      </div>
      <LyricsPanel open={lyricsOpen} onClose={closeLyrics} />
    </div>
  );
}
