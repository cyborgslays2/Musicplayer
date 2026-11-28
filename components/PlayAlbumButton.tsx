"use client";

import type { Album } from "@/data/albums";
import { usePlayer } from "@/context/PlayerContext";
import Button from "./Button";

interface PlayAlbumButtonProps {
  album: Album;
}

export default function PlayAlbumButton({ album }: PlayAlbumButtonProps) {
  const { current, isPlaying, play, toggle, addToPlaylist } = usePlayer();
  const albumIsPlaying = current?.albumId === album.id;

  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => (albumIsPlaying ? toggle() : play(album.tracks[0], album.tracks))}>
        {albumIsPlaying && isPlaying ? "Pause album" : "Play album"}
      </Button>
      <Button variant="outline" onClick={() => album.tracks.forEach(addToPlaylist)}>
        Add all to playlist
      </Button>
    </div>
  );
}
