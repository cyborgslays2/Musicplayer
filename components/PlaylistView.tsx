"use client";

import { usePlayer } from "@/context/PlayerContext";
import { formatTime } from "@/lib/format";
import Button from "./Button";
import EmptyState from "./EmptyState";
import TrackRow from "./TrackRow";

// Client Component: the playlist is state that changes when tracks are added or removed.
export default function PlaylistView() {
  const { playlist, play, removeFromPlaylist, clearPlaylist } = usePlayer();

  if (playlist.length === 0) {
    return (
      <EmptyState
        title="Your playlist is empty"
        message="Open an album and press Add next to a track to build your own playlist."
        href="/albums"
        linkLabel="Browse albums"
      />
    );
  }

  const total = playlist.reduce((sum, t) => sum + t.duration, 0);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <p className="text-fog">
          {playlist.length} {playlist.length === 1 ? "track" : "tracks"}, {formatTime(total)} total
        </p>
        <Button onClick={() => play(playlist[0], playlist)}>Play playlist</Button>
        <Button variant="quiet" onClick={clearPlaylist}>Clear playlist</Button>
      </div>
      <ul className="space-y-1">
        {playlist.map((track, i) => (
          <TrackRow
            key={track.id}
            track={track}
            queue={playlist}
            number={i + 1}
            showAlbum
            onRemove={() => removeFromPlaylist(track.id)}
          />
        ))}
      </ul>
    </div>
  );
}
