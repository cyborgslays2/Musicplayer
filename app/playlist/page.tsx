import type { Metadata } from "next";
import PlaylistView from "@/components/PlaylistView";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "My playlist",
  description: "The tracks you added to your own Spinwave playlist.",
};

export default function PlaylistPage() {
  return (
    <>
      <SectionHeading title="My playlist" subtitle="Your playlist lives in the browser and resets when you refresh." />
      <PlaylistView />
    </>
  );
}
