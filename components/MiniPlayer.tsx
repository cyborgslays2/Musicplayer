"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { usePlayer } from "@/context/PlayerContext";
import { formatTime } from "@/lib/format";
import Equalizer from "./Equalizer";

export default function MiniPlayer() {
  const { current, isPlaying, progress, toggle, next, prev, seek } = usePlayer();

  if (!current) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#fafafa] p-4 text-sm text-[#62616a]">
        Nothing is playing.
      </div>
    );
  }

  const progressPercent = current.duration > 0 ? Math.min(100, (progress / current.duration) * 100) : 0;

  return (
    <div
      className="flex h-screen items-center justify-center bg-[#fafafa] p-3 text-[#17171b]"
      style={{ "--accent": current.color } as CSSProperties}
    >
      <section className="flex h-full max-h-[312px] w-full max-w-[292px] flex-col overflow-hidden rounded-[2rem] bg-[#d8d6da] shadow-[0_16px_40px_rgba(20,18,30,0.2)]">
        <div
          className="relative h-[53%] shrink-0 overflow-hidden"
          style={{ borderBottomLeftRadius: "46% 14%", borderBottomRightRadius: "46% 14%" }}
        >
          <Image
            src={current.cover ?? "/covers/placeholder.svg"}
            alt={`Cover of ${current.albumTitle}`}
            fill
            sizes="292px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
          <div className="absolute -top-10 left-1/2 z-10 size-20 -translate-x-1/2 rounded-full border-[6px] border-white/50 bg-[radial-gradient(circle,#d4d4d8_0_13%,#71717a_14%_17%,#e4e4e7_18%_100%)] shadow-lg" aria-hidden="true" />
          <div className="absolute inset-x-5 bottom-7 text-white drop-shadow">
            <p className="truncate text-sm font-bold">{current.artist}</p>
            <p className="truncate text-xs">{current.title}</p>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col items-center px-5 pb-3 pt-1.5">
          <Equalizer active={isPlaying} />
          <p className="mt-1 truncate text-xs text-[#74717b]">{current.artist}</p>
          <p className="mt-0.5 max-w-full truncate text-sm font-bold">{current.title}</p>

          <input
            type="range"
            min={0}
            max={current.duration}
            value={Math.min(progress, current.duration)}
            onChange={(event) => seek(Number(event.target.value))}
            aria-label="Seek through song"
            className="mt-2 h-1 w-full cursor-pointer accent-accent"
            style={{ background: `linear-gradient(to right, var(--accent) ${progressPercent}%, #aaa7af ${progressPercent}%)` }}
          />
          <div className="mt-1 flex w-full items-center justify-between text-[10px] tabular-nums text-[#74717b]">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(current.duration)}</span>
          </div>

          <div className="mt-auto flex items-center justify-center gap-8 pt-1">
            <button type="button" onClick={prev} aria-label="Previous track" className="text-lg text-[#44414b] hover:text-black">‹</button>
            <button
              type="button"
              onClick={toggle}
              aria-label={isPlaying ? "Pause track" : "Play track"}
              className="flex size-9 items-center justify-center rounded-full bg-[#24212a] text-sm font-bold text-white shadow"
            >
              {isPlaying ? "Ⅱ" : "▶"}
            </button>
            <button type="button" onClick={next} aria-label="Next track" className="text-lg text-[#44414b] hover:text-black">›</button>
          </div>
        </div>
      </section>
    </div>
  );
}
