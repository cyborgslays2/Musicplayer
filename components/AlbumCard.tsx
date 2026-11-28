import Image from "next/image";
import Link from "next/link";
import type { Album } from "@/data/albums";

interface AlbumCardProps {
  album: Album;
  compact?: boolean; // compact hides the genre/year line (used for "more by this artist")
  showDescription?: boolean;
}

// Reused on Home, Albums and the album detail page with different props.
export default function AlbumCard({ album, compact = false, showDescription = false }: AlbumCardProps) {
  return (
    <Link
      href={`/albums/${album.id}`}
      className="group block rounded-2xl p-2 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent"
    >
      <Image
        src={album.cover ?? "/covers/placeholder.svg"}
        alt={`Cover of ${album.title}`}
        width={400}
        height={400}
        className="aspect-square w-full rounded-xl object-cover"
      />
      <h3 className="mt-3 truncate font-bold">{album.title}</h3>
      <p className="truncate text-sm text-fog">{album.artist}</p>
      {!compact && (
        <p className="mt-1 text-xs text-fog">
          <span style={{ color: album.color }}>{album.genre}</span>, {album.year}
        </p>
      )}
      {showDescription && (
        <p className="mt-2 text-sm leading-relaxed text-fog">{album.description}</p>
      )}
    </Link>
  );
}
