"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePlayer } from "@/context/PlayerContext";
import Image from "next/image";
import Equalizer from "./Equalizer";
import { formatTime } from "@/lib/format";
import { albums } from "@/data/albums";

interface LyricLine {
  time: number;
  text: string;
}

interface LyricsRecord {
  trackName: string;
  artistName: string;
  duration: number;
  syncedLyrics: string | null;
}

const lyricsCache = new Map<string, LyricLine[]>();

function parseLrc(source: string): LyricLine[] {
  const lines: LyricLine[] = [];
  for (const rawLine of source.split(/\r?\n/)) {
    const matches = [...rawLine.matchAll(/\[(\d{1,3}):(\d{2}(?:\.\d+)?)\]/g)];
    const text = rawLine.replace(/\[(?:\d{1,3}):(?:\d{2}(?:\.\d+)?)\]/g, "").trim();
    if (!text) continue;
    for (const match of matches) {
      lines.push({ time: Number(match[1]) * 60 + Number(match[2]), text });
    }
  }
  return lines.sort((a, b) => a.time - b.time);
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

async function fetchOnlineLyrics(artist: string, title: string, duration: number): Promise<LyricLine[]> {
  const cacheKey = `${normalize(artist)}:${normalize(title)}`;
  const cached = lyricsCache.get(cacheKey);
  if (cached) return cached;

  const headers = {
    "X-User-Agent": "Spinwave/1.0 (https://github.com/cyborgslays2/Musicplayer)",
  };

  let record: LyricsRecord | null = null;
  const artistCandidates = [...new Set([
    artist,
    artist === "Hassan Raheem" ? "Hasan Raheem" : artist,
    artist === "Kavish" ? "Kaavish" : artist,
  ])];

  for (const candidate of artistCandidates) {
    const exactParams = new URLSearchParams({ artist_name: candidate, track_name: title });
    if (duration > 0) exactParams.set("duration", String(duration));
    const exactResponse = await fetch(`https://lrclib.net/api/get?${exactParams}`, { headers });
    if (exactResponse.ok) {
      record = await exactResponse.json() as LyricsRecord;
      if (record.syncedLyrics) break;
    }
  }

  if (!record?.syncedLyrics) {
    const queries = [...new Set(artistCandidates.map((candidate) => `${candidate} ${title}`))];
    let results: LyricsRecord[] = [];
    for (const query of queries) {
      const searchResponse = await fetch(
        `https://lrclib.net/api/search?${new URLSearchParams({ q: query })}`,
        { headers }
      );
      if (searchResponse.ok) results = await searchResponse.json() as LyricsRecord[];
      if (results.length) break;
    }
    if (results.length) {
      const titleName = normalize(title);
      const artistName = normalize(artist);
      record = results
        .filter((item) => item.syncedLyrics)
        .sort((a, b) => {
          const exactA = normalize(a.trackName) === titleName && normalize(a.artistName) === artistName ? 0 : 1;
          const exactB = normalize(b.trackName) === titleName && normalize(b.artistName) === artistName ? 0 : 1;
          if (exactA !== exactB) return exactA - exactB;
          if (duration > 0) return Math.abs(a.duration - duration) - Math.abs(b.duration - duration);
          return 0;
        })[0] ?? null;
    }
  }

  const lines = record?.syncedLyrics ? parseLrc(record.syncedLyrics) : [];
  if (lines.length) lyricsCache.set(cacheKey, lines);
  return lines;
}

export default function LyricsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { current, progress, isPlaying, seek, toggle, next, prev, play } = usePlayer();
  const [lyricsResult, setLyricsResult] = useState<{
    key: string;
    lines: LyricLine[];
    status: "ready" | "missing";
  } | null>(null);
  const activeRef = useRef<HTMLButtonElement>(null);
  const lyricsSrc = current?.lyricsSrc;
  const currentId = current?.id;
  const artistName = current?.artist;
  const trackTitle = current?.title;
  const trackDuration = current?.duration ?? 0;
  const hasCurrent = current !== null;
  const artistAlbums = current ? albums.filter((album) => album.artist === current.artist) : [];
  const activeAlbumIndex = Math.max(0, artistAlbums.findIndex((album) => album.id === current?.albumId));
  const coverOffsets = artistAlbums.length > 1 ? [-1, 0, 1] : [0];
  const lookupKey = [currentId, lyricsSrc, artistName, trackTitle, trackDuration].join(":");
  const lyricsAreCurrent = lyricsResult?.key === lookupKey;
  const lines = lyricsAreCurrent ? lyricsResult.lines : [];
  const status = !open ? "idle" : lyricsAreCurrent ? lyricsResult.status : "loading";

  let activeIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].time <= progress) activeIndex = i;
    else break;
  }

  useEffect(() => {
    if (!open || !hasCurrent) return;
    let cancelled = false;
    void (async () => {
      try {
        let parsed: LyricLine[];
        if (lyricsSrc) {
          const response = await fetch(lyricsSrc);
          if (!response.ok) throw new Error(`Lyrics request failed: ${response.status}`);
          parsed = parseLrc(await response.text());
        } else {
          parsed = await fetchOnlineLyrics(artistName ?? "", trackTitle ?? "", trackDuration);
        }
        if (cancelled) return;
        setLyricsResult({ key: lookupKey, lines: parsed, status: parsed.length ? "ready" : "missing" });
      } catch {
        if (!cancelled) setLyricsResult({ key: lookupKey, lines: [], status: "missing" });
      }
    })();

    return () => { cancelled = true; };
  }, [open, hasCurrent, currentId, lyricsSrc, artistName, trackTitle, trackDuration, lookupKey]);

  useEffect(() => {
    if (open && activeIndex >= 0) {
      activeRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [open, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <aside
      className="fixed inset-0 z-[60] flex flex-col overflow-hidden text-white"
      style={{ background: "radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--accent) 52%, transparent), transparent 62%), linear-gradient(160deg, #21183b 0%, #17152f 52%, #071326 100%)" }}
      aria-label={`Now playing: ${current?.title}`}
      role="dialog"
      aria-modal="true"
    >
      <header className="flex shrink-0 items-center justify-center px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white/70">
          <span className="vinyl-spin inline-block size-5 rounded-full border-4 border-accent bg-ink" aria-hidden="true" />
          Spinwave
        </div>
        <button type="button" onClick={onClose} className="absolute right-5 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:bg-white/10 hover:text-white sm:right-8" aria-label="Close now playing">
          Close
        </button>
      </header>

      <main className="flex min-h-0 flex-1 flex-col">
        <section className="relative flex h-[clamp(12.5rem,24vh,18rem)] shrink-0 items-center justify-center overflow-hidden px-4" aria-label="Album carousel">
          {coverOffsets.map((offset) => {
            const albumIndex = (activeAlbumIndex + offset + artistAlbums.length) % artistAlbums.length;
            const album = artistAlbums[albumIndex];
            if (!album) return null;
            const selected = offset === 0;
            return (
              <button
                key={`${album.id}-${offset}`}
                type="button"
                onClick={() => {
                  if (!selected) play(album.tracks[0], album.tracks);
                }}
                aria-label={selected ? `Current album: ${album.title}` : `Play ${album.title} by ${album.artist}`}
                aria-current={selected ? "true" : undefined}
                className={`absolute top-1/2 w-[min(42vw,10rem)] -translate-y-1/2 overflow-hidden rounded-2xl border border-white/25 bg-white/10 shadow-2xl transition-all duration-500 sm:w-44 ${
                  selected
                    ? "z-20 scale-100"
                    : `z-10 scale-[0.82] opacity-70 hover:opacity-95 ${offset < 0 ? "-translate-x-[72%] -rotate-3" : "translate-x-[72%] rotate-3"}`
                }`}
              >
                <Image
                  src={album.cover ?? "/covers/placeholder.svg"}
                  alt={`Cover of ${album.title}`}
                  width={320}
                  height={320}
                  priority={selected}
                  className="aspect-square w-full object-cover"
                />
                <span className="block truncate px-2 py-1.5 text-xs font-bold sm:text-sm">{album.title}</span>
                <span className="block truncate px-2 pb-2 text-[10px] text-white/60 sm:text-xs">{album.artist}</span>
              </button>
            );
          })}
        </section>

        <section className="shrink-0 px-5 pb-5 pt-2 text-center sm:px-8" aria-label="Current track">
          <div className="mx-auto flex max-w-2xl flex-col items-center">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{current?.title}</h1>
              <Equalizer active={isPlaying} />
            </div>
            <p className="mt-1 text-base text-white/70">{current?.artist}</p>
            <p className="text-sm text-white/45">{current?.albumTitle}</p>
          </div>
        </section>

        <section className="min-h-0 flex-1 overflow-y-auto border-t border-white/10 px-5 py-5 text-center sm:px-8" aria-label="Synchronized lyrics">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/45">Synchronized lyrics</p>
          {status === "loading" && <p className="py-8 text-white/60">Loading synced lyrics...</p>}
          {status === "missing" && <p className="py-8 text-white/60">No synced lyrics were found for this track.</p>}
          {status === "ready" && (
            <div className="mx-auto max-w-2xl space-y-3 pb-8">
              {lines.map((line, index) => (
                <button
                  ref={index === activeIndex ? activeRef : undefined}
                  key={`${line.time}-${line.text}`}
                  type="button"
                  onClick={() => seek(line.time)}
                  className={`block w-full rounded-lg px-3 py-1 text-center text-lg transition sm:text-xl ${
                    index === activeIndex ? "scale-[1.02] font-bold text-accent" : "text-white/45 hover:text-white/80"
                  }`}
                >
                  {line.text}
                </button>
              ))}
            </div>
          )}
          <p className="mt-5 text-xs text-white/40">
            Synced lyrics provided by <a href="https://lrclib.net/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">LRCLIB</a>
          </p>
        </section>
      </main>

      <footer className="shrink-0 px-3 pb-3 pt-2 sm:px-8">
        <div className="mx-auto flex max-w-xl items-center gap-2 rounded-full border border-white/20 bg-white/10 px-2 py-2 shadow-2xl backdrop-blur-xl sm:gap-3 sm:px-4">
          <button type="button" onClick={prev} className="flex size-8 shrink-0 items-center justify-center rounded-full text-xs text-white/75 hover:bg-white/10 hover:text-white" aria-label="Previous track">&lt;</button>
          <button type="button" onClick={toggle} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-ink hover:scale-105" aria-label={isPlaying ? "Pause track" : "Play track"}>
            {isPlaying ? "II" : "▶"}
          </button>
          <button type="button" onClick={next} className="flex size-8 shrink-0 items-center justify-center rounded-full text-xs text-white/75 hover:bg-white/10 hover:text-white" aria-label="Next track">&gt;</button>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-black/25 p-1.5">
            <Image src={current?.cover ?? "/covers/placeholder.svg"} alt="" width={32} height={32} className="size-8 shrink-0 rounded-md object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold">{current?.title}<span className="font-normal text-white/55"> · {current?.artist}</span></p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[8px] tabular-nums text-white/50">{formatTime(progress)}</span>
                <input
                  type="range"
                  min={0}
                  max={current?.duration ?? 0}
                  value={Math.min(progress, current?.duration ?? 0)}
                  onChange={(event) => seek(Number(event.target.value))}
                  aria-label="Seek through song"
                  className="block h-1 min-w-0 flex-1 cursor-pointer accent-accent"
                />
                <span className="text-[8px] tabular-nums text-white/50">{formatTime(current?.duration ?? 0)}</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </aside>,
    document.body
  );
}
