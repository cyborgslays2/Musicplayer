import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description: "What Spinwave is, how it works and what it is built with.",
};

const features = [
  "Browse 18 albums and search, filter by genre or sort them.",
  "Open an album to see its tracks and watch the vinyl spin while it plays.",
  "Add tracks to a playlist that you can play in order.",
  "The site recolours itself to match the album that is playing.",
  "Pop the player out into a small always-on-top window (Chrome and Edge).",
];

export default function AboutPage() {
  return (
    <div className="max-w-2xl">
      <SectionHeading title="About Spinwave" />
      <p className="text-lg">
        Spinwave is a frontend-only music player built for a Web Programming semester project. There is no backend:
        the catalog contains 6 artists, 18 albums and 36 playable tracks, with album and artist details stored in the project.
      </p>
      <p className="mt-4 text-fog">
        Added MP3 tracks play through the browser player. Playback requires the files to remain inside the public folders.
      </p>

      <h2 className="mb-3 mt-10 text-2xl font-bold">What you can do</h2>
      <ul className="list-disc space-y-2 pl-5">
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <h2 className="mb-3 mt-10 text-2xl font-bold">Built with</h2>
      <p>Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS.</p>
    </div>
  );
}
