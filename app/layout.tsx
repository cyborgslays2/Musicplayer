import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PlayerBar from "@/components/PlayerBar";
import { PlayerProvider } from "@/context/PlayerContext";

export const metadata: Metadata = {
  title: { default: "Spinwave", template: "%s | Spinwave" },
  description: "Spinwave is a music player website that changes colour to match the album you play.",
};

// Root layout: shared navbar, footer and player bar on every page.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen pb-28 antialiased">
        <PlayerProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 pt-10">{children}</main>
          <Footer />
          <PlayerBar />
        </PlayerProvider>
      </body>
    </html>
  );
}
