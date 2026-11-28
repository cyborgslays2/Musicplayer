"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { Artist } from "@/data/artists";
import Button from "./Button";

interface CircleCarouselProps {
  artists: Artist[];
}

// Repeating pattern: 2 small circles stacked, then 2 large circles.
const PATTERN = [2, 1, 1];
const SPEED = 45; // pixels per second while it moves by itself

function groupArtists(artists: Artist[]): Artist[][] {
  const groups: Artist[][] = [];
  let i = 0;
  let step = 0;
  while (i < artists.length) {
    const size = PATTERN[step % PATTERN.length];
    groups.push(artists.slice(i, i + size));
    i += size;
    step++;
  }
  return groups;
}

interface CircleProps {
  artist: Artist;
  size: "sm" | "lg";
  copy: boolean; // true for the repeated copies that only exist to make the loop seamless
}

function Circle({ artist, size, copy }: CircleProps) {
  const dims = size === "lg" ? "size-[13rem] md:size-[18rem] 2xl:size-[22rem]" : "size-[6rem] md:size-[8.5rem] 2xl:size-[10rem]";
  return (
    <Link
      href={`/artists/${artist.slug}`}
      draggable={false}
      tabIndex={copy ? -1 : undefined}
      aria-hidden={copy || undefined}
      aria-label={copy ? undefined : `View albums by ${artist.name}`}
      style={{ "--ring": "var(--accent)" } as CSSProperties}
      className={`group relative block shrink-0 overflow-hidden rounded-full transition-shadow hover:shadow-[0_0_0_4px_var(--ring)] ${dims}`}
    >
      <Image
        src={artist.image}
        alt=""
        width={400}
        height={400}
        draggable={false}
        className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <span className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 p-2 text-center opacity-0 transition-opacity group-hover:opacity-100">
        <span className={size === "lg" ? "text-lg font-bold" : "text-xs font-bold leading-tight"}>{artist.name}</span>
      </span>
    </Link>
  );
}

// Client Component: it needs refs to the scroll track, an animation loop, drag state and a pause button.
export default function CircleCarousel({ artists }: CircleCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });
  const holdUntil = useRef(0); // pause autoplay briefly after Prev/Next
  const hover = useRef(false);
  const keyboardFocus = useRef(false);
  const autoRef = useRef(true);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    autoRef.current = auto;
  }, [auto]);

  // The list is rendered 3 times. We keep scrolling inside the middle copy and jump by one
  // copy's width when we leave it, so the loop never shows an end.
  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const third = el.scrollWidth / 3;
    if (el.scrollLeft >= third * 2) el.scrollLeft -= third;
    else if (el.scrollLeft < third) el.scrollLeft += third;
    const ratio = Math.max(0, Math.min(1, (el.scrollLeft - third) / third));
    if (thumbRef.current) thumbRef.current.style.left = `${ratio * 78}%`;
  }, []);

  // Autoplay loop
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let pos = 0;
    let initFrame = 0;
    let last = performance.now();
    let frame = 0;

    initFrame = requestAnimationFrame(() => {
      const copyWidth = el.scrollWidth / 3;
      if (copyWidth > 0) {
        pos = copyWidth;
        el.scrollLeft = pos;
      }
    });

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const paused = !autoRef.current || hover.current || keyboardFocus.current || drag.current.active || now < holdUntil.current;
      if (paused) {
        pos = el.scrollLeft; // follow whatever the person did
      } else {
        pos += SPEED * dt;
        const copyWidth = el.scrollWidth / 3;
        if (copyWidth > 0) {
          if (pos >= copyWidth * 2) pos = copyWidth + ((pos - copyWidth) % copyWidth);
          el.scrollLeft = pos;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(initFrame);
      cancelAnimationFrame(frame);
    };
  }, []);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !trackRef.current) return; // touch already scrolls natively
    if ((e.target as HTMLElement).closest("a")) return;
    drag.current = { active: true, startX: e.clientX, startScroll: trackRef.current.scrollLeft };
  }
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d.active || !trackRef.current) return;
    const dx = e.clientX - d.startX;
    trackRef.current.scrollLeft = d.startScroll - dx;
  }
  function endDrag() {
    drag.current.active = false;
  }
  function page(direction: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    holdUntil.current = performance.now() + 800;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  const groups = groupArtists(artists);

  return (
    <div>
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label="Artist carousel. It moves by itself; use the Pause button to stop it."
        onScroll={sync}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={() => { hover.current = true; }}
        onPointerLeave={() => { hover.current = false; endDrag(); }}
        onFocusCapture={() => { keyboardFocus.current = true; }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            keyboardFocus.current = false;
          }
        }}
        className="no-scrollbar flex cursor-grab select-none items-center gap-5 overflow-x-auto px-6 py-3 active:cursor-grabbing md:gap-8 md:px-10"
      >
        {[0, 1, 2].flatMap((copy) =>
          groups.map((group, i) =>
            group.length === 2 ? (
              <div key={`${copy}-${i}`} className="flex shrink-0 flex-col gap-4">
                {group.map((artist) => (
                  <Circle key={artist.name} artist={artist} size="sm" copy={copy !== 1} />
                ))}
              </div>
            ) : (
              <Circle key={`${copy}-${group[0].name}`} artist={group[0]} size="lg" copy={copy !== 1} />
            )
          )
        )}
      </div>

      <div className="mx-auto mt-8 h-0.5 max-w-xs bg-white/20" aria-hidden="true">
        <div className="relative h-full">
          <span ref={thumbRef} className="absolute h-full w-[22%] bg-accent" />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 px-6">
        <p className="max-w-xs text-xs text-white/60">Moves continuously. Use Pause to stop, or drag, scroll and use the buttons.</p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setAuto((a) => !a)} aria-pressed={!auto}>
            {auto ? "Pause" : "Play"}
          </Button>
          <Button variant="outline" onClick={() => page(-1)} aria-label="Scroll left">Prev</Button>
          <Button variant="outline" onClick={() => page(1)} aria-label="Scroll right">Next</Button>
        </div>
      </div>
    </div>
  );
}
