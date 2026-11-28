import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import AlbumCard from "@/components/AlbumCard";
import SectionHeading from "@/components/SectionHeading";
import { albums } from "@/data/albums";
import { artists } from "@/data/artists";

type Props = { params: Promise<{ slug: string }> };
export const instant = false;

export function generateStaticParams() {
  return artists.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const artist = artists.find((item) => item.slug === slug);
  if (!artist) return { title: "Artist not found" };
  return { title: `${artist.name} albums`, description: artist.description };
}

export default async function ArtistPage({ params }: Props) {
  const { slug } = await params;
  const artist = artists.find((item) => item.slug === slug);
  if (!artist) notFound();

  const artistAlbums = albums.filter((album) => album.artist === artist.name);

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl border border-line bg-surface/60 p-6 sm:p-9">
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: "var(--accent)" }} />
        <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:gap-8 sm:text-left">
          <Image
            src={artist.image}
            alt={artist.name}
            width={220}
            height={220}
            className="size-40 shrink-0 rounded-full object-cover ring-4 ring-line sm:size-48"
          />
          <div className="pt-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Artist profile</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">{artist.name}</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-white/80">{artist.description}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-fog sm:justify-start">
              <span>Profile references:</span>
              {artist.sources.map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-white"
                >
                  {source.label}
                </a>
              ))}
            </div>
            <p className="mt-5 text-sm font-medium text-fog">
              {artistAlbums.length} curated albums <span className="px-2 text-line">/</span>{" "}
              {artistAlbums.reduce((count, album) => count + album.tracks.length, 0)} tracks
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          title="Albums"
          subtitle="Spinwave-curated collections. These titles group selected tracks; they are not official album releases."
        />
        {artistAlbums.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {artistAlbums.map((album) => (
              <AlbumCard key={album.id} album={album} showDescription />
            ))}
          </div>
        ) : (
          <p className="text-fog">No albums have been added yet.</p>
        )}
      </section>
    </>
  );
}
