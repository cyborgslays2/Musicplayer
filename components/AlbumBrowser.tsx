"use client";

import { useMemo, useState } from "react";
import { albums, genres, type Genre } from "@/data/albums";
import AlbumCard from "./AlbumCard";
import EmptyState from "./EmptyState";
import GenreFilter from "./GenreFilter";
import SearchBar from "./SearchBar";
import SortSelect, { type SortKey } from "./SortSelect";

interface AlbumBrowserProps {
  initialGenre?: Genre | "All";
}

// Client Component: search, filter and sort all keep their values in useState.
export default function AlbumBrowser({ initialGenre = "All" }: AlbumBrowserProps) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<Genre | "All">(initialGenre);
  const [sort, setSort] = useState<SortKey>("title");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = albums.filter(
      (a) =>
        (genre === "All" || a.genre === genre) &&
        (q === "" || a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q))
    );
    return list.sort((a, b) => {
      if (sort === "artist") return a.artist.localeCompare(b.artist);
      if (sort === "newest") return b.year - a.year;
      if (sort === "oldest") return a.year - b.year;
      return a.title.localeCompare(b.title);
    });
  }, [query, genre, sort]);

  return (
    <div>
      <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <SearchBar value={query} onChange={setQuery} placeholder="Search by album or artist" />
        <SortSelect value={sort} onChange={setSort} />
      </div>
      <GenreFilter genres={genres} active={genre} onChange={setGenre} />

      <p className="mb-4 mt-6 text-sm text-fog" aria-live="polite">
        Showing {results.length} of {albums.length} albums
      </p>

      {results.length === 0 ? (
        <EmptyState title="No albums match" message="Try a different spelling, or clear the genre filter." />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      )}
    </div>
  );
}
