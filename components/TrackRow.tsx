"use client";

import type { Track } from "@/data/albums";
import { usePlayer } from "@/context/PlayerContext";
import { formatTime } from "@/lib/format";
import Equalizer from "./Equalizer";

interface TrackRowProps {
  track: Track;
  queue: Track[]; // tracks that play next after this one
  number?: number;
  showAlbum?: boolean;
  onRemove?: () => void; // when given, the row shows "Remove" instead of "Add"
}

// Client Component: it reacts to clicks and reads the live player state.
export default function TrackRow({ track, queue, number, showAlbum = false, onRemove }: TrackRowProps) {
  const { current, isPlaying, play, toggle, addToPlaylist, inPlaylist } = usePlayer();
  const isCurrent = current?.id === track.id;
  const saved = inPlaylist(track.id);

  return (
    <li className={`flex min-w-0 items-center gap-3 rounded-xl px-3 py-2 ${isCurrent ? "bg-surface" : "hover:bg-surface/60"}`}>
      <button
        type="button"
        onClick={() => (isCurrent ? toggle() : play(track, queue))}
        aria-label={isCurrent && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-sm hover:border-accent hover:text-accent"
      >
        {isCurrent ? (isPlaying ? "II" : "▶") : number ?? "▶"}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`truncate font-semibold ${isCurrent ? "text-accent" : ""}`}>{track.title}</p>
        <p className="truncate text-sm text-fog">{showAlbum ? `${track.artist}, ${track.albumTitle}` : track.artist}</p>
      </div>

      {isCurrent && <Equalizer active={isPlaying} />}
      <span className="w-12 text-right text-sm text-fog tabular-nums">{formatTime(track.duration)}</span>

      {onRemove ? (
        <button type="button" onClick={onRemove} className="rounded-full px-2 py-1 text-sm text-fog hover:text-white sm:px-3">
          Remove
        </button>
      ) : (
        <button
          type="button"
          onClick={() => addToPlaylist(track)}
          disabled={saved}
          className="rounded-full px-2 py-1 text-sm text-fog hover:text-white disabled:text-accent sm:px-3"
        >
          {saved ? "Added" : "Add"}
        </button>
      )}
    </li>
  );
}
