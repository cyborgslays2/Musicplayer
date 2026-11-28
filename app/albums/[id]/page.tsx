import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AlbumCard from "@/components/AlbumCard";
import PlayAlbumButton from "@/components/PlayAlbumButton";
import SectionHeading from "@/components/SectionHeading";
import TrackRow from "@/components/TrackRow";
import VinylCover from "@/components/VinylCover";
import { albums, getAlbum } from "@/data/albums";
import { formatTime } from "@/lib/format";

type Props = { params: Promise<{ id: string }> };
export const instant = false;

export function generateStaticParams() {
  return albums.map((a) => ({ id: String(a.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const album = getAlbum(Number(id));
  if (!album) return { title: "Album not found" };
  return { title: `${album.title} by ${album.artist}`, description: album.description };
}

// Dynamic route: reads the id from the URL and shows that album.
export default async function AlbumPage({ params }: Props) {
  const { id } = await params;
  const album = getAlbum(Number(id));
  if (!album) notFound(); // unknown id shows app/not-found.tsx

  const totalSeconds = album.tracks.reduce((sum, t) => sum + t.duration, 0);
  const moreByArtist = albums.filter((a) => a.artist === album.artist && a.id !== album.id);

  return (
    <>
      <div className="grid gap-10 md:grid-cols-[minmax(0,26rem)_1fr]">
        <VinylCover album={album} />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-fog">Spinwave-curated collection</p>
          <p className="text-sm font-medium" style={{ color: album.color }}>{album.genre}, {album.year}</p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">{album.title}</h1>
          <p className="mt-1 text-lg text-fog">{album.artist}</p>
          <p className="mt-4 max-w-prose">{album.description}</p>
          <p className="mb-6 mt-2 text-sm text-fog">{album.tracks.length} tracks, {formatTime(totalSeconds)}</p>
          <PlayAlbumButton album={album} />
          <ul className="mt-8 space-y-1">
            {album.tracks.map((track, i) => (
              <TrackRow key={track.id} track={track} queue={album.tracks} number={i + 1} />
            ))}
          </ul>
        </div>
      </div>

      {moreByArtist.length > 0 && (
        <section className="mt-16">
          <SectionHeading title={`More by ${album.artist}`} />
          <div className="grid max-w-md grid-cols-2 gap-4">
            {moreByArtist.map((a) => (
              <AlbumCard key={a.id} album={a} compact />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
