"use client";

import Image from "next/image";
import type { Album } from "@/data/albums";
import { usePlayer } from "@/context/PlayerContext";

interface VinylCoverProps {
  album: Album;
}

// The record slides out of the sleeve and spins while this album is playing.
export default function VinylCover({ album }: VinylCoverProps) {
  const { current, isPlaying } = usePlayer();
  const spinning = isPlaying && current?.albumId === album.id;

  return (
    <div className="relative mx-auto w-full max-w-sm pr-[18%]">
      <div
        className={`absolute right-0 top-[5%] aspect-square w-[88%] rounded-full ${spinning ? "vinyl-spin" : ""}`}
        style={{ background: "repeating-radial-gradient(circle, #0d0a14 0 2px, #1d1729 3px 4px)" }}
        aria-hidden="true"
      >
        <span className="absolute inset-[34%] rounded-full" style={{ backgroundColor: album.color }} />
        <span className="absolute inset-[48%] rounded-full bg-ink" />
      </div>
      <Image
        src={album.cover ?? "/covers/placeholder.svg"}
        alt={`Cover of ${album.title}`}
        width={480}
        height={480}
        priority
        className="relative z-10 aspect-square w-full rounded-xl object-cover shadow-2xl"
      />
    </div>
  );
}
