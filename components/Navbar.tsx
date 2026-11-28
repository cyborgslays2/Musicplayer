"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { usePlayer } from "@/context/PlayerContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/albums", label: "Albums" },
  { href: "/playlist", label: "My playlist" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Client Component: needs useState (mobile menu) and usePathname (active link).
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { playlist } = usePlayer();

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Main">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <span className="vinyl-spin inline-block size-6 rounded-full border-4 border-accent bg-ink" aria-hidden="true" />
          Spinwave
        </Link>

        <button
          type="button"
          className="rounded-full border border-line px-4 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-ink p-4 md:static md:flex md:flex-row md:gap-2 md:border-0 md:p-0`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(l.href) ? "bg-accent text-ink" : "text-fog hover:text-white"
                }`}
              >
                {l.label}
                {l.href === "/playlist" && playlist.length > 0 && (
                  <span className="ml-2 rounded-full bg-ink/30 px-2 text-xs">{playlist.length}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
