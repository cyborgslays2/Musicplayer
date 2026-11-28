"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Track } from "@/data/albums";

interface PlayerContextValue {
  current: Track | null;
  isPlaying: boolean;
  progress: number; // seconds played of the current track
  playlist: Track[];
  play: (track: Track, queue?: Track[]) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  addToPlaylist: (track: Track) => void;
  removeFromPlaylist: (trackId: string) => void;
  clearPlaylist: () => void;
  inPlaylist: (trackId: string) => boolean;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

// Holds all player state in one place so the player bar, track rows,
// playlist page and pop-out widget always stay in sync.
export function PlayerProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Track | null>(null);
  const [queue, setQueue] = useState<Track[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [playlist, setPlaylist] = useState<Track[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentIdRef = useRef<string | null>(null);

  useEffect(() => {
    currentIdRef.current = current?.id ?? null;
  }, [current]);

  const play = useCallback((track: Track, newQueue?: Track[]) => {
    setCurrent(track);
    setQueue(newQueue ?? [track]);
    setProgress(0);
    setIsPlaying(true);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (!current || queue.length === 0) return;
      const index = queue.findIndex((t) => t.id === current.id);
      setCurrent(queue[(index + direction + queue.length) % queue.length]);
      setProgress(0);
      setIsPlaying(true);
    },
    [current, queue]
  );

  const next = useCallback(() => step(1), [step]);
  const prev = useCallback(() => (progress > 3 ? setProgress(0) : step(-1)), [progress, step]);
  const toggle = useCallback(() => current && setIsPlaying((p) => !p), [current]);
  const seek = useCallback((seconds: number) => {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setProgress(seconds);
  }, []);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const onTimeUpdate = () => setProgress(audio.currentTime);
    const onLoadedMetadata = () => {
      const duration = Number.isFinite(audio.duration) ? Math.round(audio.duration) : 0;
      setCurrent((track) => track ? { ...track, duration } : track);
      setQueue((tracks) => tracks.map((track) =>
        track.id === currentIdRef.current ? { ...track, duration } : track
      ));
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;

    if (current.audioSrc) {
      const absoluteSrc = new URL(current.audioSrc, window.location.origin).href;
      if (audio.src !== absoluteSrc) {
        audio.src = absoluteSrc;
        audio.load();
      }
    }

    if (isPlaying) {
      void audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [current, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => step(1);
    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, [step]);

  // Recolour the whole site to match the album that is playing
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", current?.color ?? "#f472b6");
  }, [current]);

  // Go to the next track when the current one ends

  const addToPlaylist = useCallback((track: Track) => {
    setPlaylist((list) => (list.some((t) => t.id === track.id) ? list : [...list, track]));
  }, []);
  const removeFromPlaylist = useCallback((id: string) => {
    setPlaylist((list) => list.filter((t) => t.id !== id));
  }, []);
  const clearPlaylist = useCallback(() => setPlaylist([]), []);
  const inPlaylist = useCallback((id: string) => playlist.some((t) => t.id === id), [playlist]);

  return (
    <PlayerContext.Provider
      value={{ current, isPlaying, progress, playlist, play, toggle, next, prev, seek,
        addToPlaylist, removeFromPlaylist, clearPlaylist, inPlaylist }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}
