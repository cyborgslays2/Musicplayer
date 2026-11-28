import type { Metadata } from "next";
import AlbumBrowser from "@/components/AlbumBrowser";
import SectionHeading from "@/components/SectionHeading";
import { genres } from "@/data/albums";

export const metadata: Metadata = {
  title: "Albums",
  description: "Search, filter and sort every album in the Spinwave library.",
};

export default async function AlbumsPage({ searchParams }: { searchParams: Promise<{ genre?: string }> }) {
  const { genre } = await searchParams; // e.g. /albums?genre=Jazz from the home page
  const initialGenre = genres.find((g) => g === genre) ?? "All";

  return (
    <>
      <SectionHeading title="All albums" subtitle="Find something by name, artist or genre." />
      {/* key makes the browser reset when the genre in the URL changes */}
      <AlbumBrowser key={initialGenre} initialGenre={initialGenre} />
    </>
  );
}
