import type { Metadata } from "next";
import Link from "next/link";
import AlbumCard from "@/components/AlbumCard";
import { buttonClasses } from "@/components/Button";
import CircleCarousel from "@/components/CircleCarousel";
import SectionHeading from "@/components/SectionHeading";
import { artists } from "@/data/artists";
import { albums, genres } from "@/data/albums";

export const metadata: Metadata = {
  title: { absolute: "Spinwave: pick a record, change the room" },
  description: "Meet artists in a full-screen circle carousel, explore albums, build a playlist and play the selected songs.",
};

// Server Component: it only displays data. The interactive carousel is its own Client Component.
export default function HomePage() {
  const newReleases = albums.filter((a) => a.year === 2025);

  return (
    <>
      <section className="relative left-1/2 flex min-h-[calc(100svh-3.5rem)] w-screen -translate-x-1/2 flex-col justify-center overflow-hidden bg-black py-10 sm:py-14">
        <h1 className="text-center text-5xl font-extrabold uppercase tracking-wide sm:text-7xl">Artists</h1>
        <p className="mx-auto mb-10 mt-3 max-w-md px-4 text-center text-white/70">
          Explore the artists behind the music.
        </p>
        <CircleCarousel artists={artists} />
      </section>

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
