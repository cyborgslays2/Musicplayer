import type { Metadata } from "next";
import Link from "next/link";
import AlbumCard from "@/components/AlbumCard";
import { buttonClasses } from "@/components/Button";
import CircleCarousel from "@/components/CircleCarousel";
import SectionHeading from "@/components/SectionHeading";
import TrackRow from "@/components/TrackRow";
import { artists } from "@/data/artists";
import { albums, genres, type Track } from "@/data/albums";

export const metadata: Metadata = {
  title: { absolute: "Spinwave: pick a record, change the room" },
  description: "Discover artists, explore curated song lists, browse albums, build a playlist and play music.",
};

function TrackListSection({ title, subtitle, tracks }: { title: string; subtitle: string; tracks: Track[] }) {
  return (
    <section className="mt-14">
      <SectionHeading title={title} subtitle={subtitle} />
      <ul className="grid gap-x-8 md:grid-cols-2">
        {tracks.map((track) => (
          <TrackRow key={track.id} track={track} queue={tracks} showAlbum />
        ))}
      </ul>
    </section>
  );
}

// Server Component: it only displays data. The interactive carousel is its own Client Component.
export default function HomePage() {
  const newReleases = albums.filter((a) => a.year === 2025);
  const allTracks = albums.flatMap((album) => album.tracks);
  const topPicks = ["1-1", "4-1", "7-1", "13-1", "16-1", "10-1"]
    .map((id) => allTracks.find((track) => track.id === id))
    .filter((track): track is Track => track !== undefined);
  const lofiPicks = albums.filter((album) => album.genre === "Lofi").flatMap((album) => album.tracks).slice(0, 6);
  const acousticPicks = albums.filter((album) => album.genre === "Acoustic").flatMap((album) => album.tracks);

  return (
    <>
      <section className="relative left-1/2 flex min-h-[calc(100svh-3.5rem)] w-[calc(100%+2rem)] -translate-x-1/2 flex-col justify-center overflow-hidden bg-black py-10 sm:py-14 lg:w-screen">
        <h1 className="text-center text-5xl font-extrabold uppercase tracking-wide sm:text-7xl">Artists</h1>
        <p className="mx-auto mb-10 mt-3 max-w-md px-4 text-center text-white/70">
          Explore the artists behind the music.
        </p>
        <CircleCarousel artists={artists} />
      </section>

      <TrackListSection title="Spinwave top picks" subtitle="A hand-picked mix from across the catalog." tracks={topPicks} />
      <TrackListSection title="Lofi & late night" subtitle="Easygoing tracks for a slower moment." tracks={lofiPicks} />
      <TrackListSection title="Acoustic listening" subtitle="Melodic, stripped-back selections." tracks={acousticPicks} />

      <section className="mt-16">
        <SectionHeading
          title="New in 2025"
          subtitle="The latest records in the Spinwave catalog."
          action={<Link href="/albums" className={buttonClasses("quiet")}>See all albums</Link>}
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {newReleases.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading title="Browse by genre" />
        <div className="flex flex-wrap gap-3">
          {genres.map((g) => (
            <Link key={g} href={`/albums?genre=${g}`} className={buttonClasses("outline")}>
              {g}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
