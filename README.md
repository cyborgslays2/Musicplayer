# Spinwave: Music Player (Next.js Frontend)

**Course:** CS4032 Web Programming, Assignment 3
**Topic:** 35, Music player

| Member | Roll number |
| --- | --- |
| `Uswa Farman` | `24i2093` |
| `Syeda Nigh e Zanaib` | `24i2112` |
| `Harma Hussain` | `24i2032` |

## About the app

Spinwave is a music player website. It currently includes 6 artist profiles, 18 curated collections and 36 MP3 tracks, with search, genre filtering and sorting, a persistent player bar, playlists and a validated contact form. Artist profiles include biographies and collection descriptions. The whole site recolours itself to match the album that is playing, and the player can pop out into a small always-on-top widget window.

## How to run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Routes

| Route | What it shows |
| --- | --- |
| `/` | Home: auto-moving circle carousel, new releases, genre shortcuts |
| `/albums` | Listing with search, genre filter and sort (supports `?genre=Jazz`) |
| `/albums/[id]` | Dynamic route: one album with its track list, vinyl and "more by artist" |
| `/artists/[slug]` | Artist profile with biography and curated collections |
| `/playlist` | Your playlist (play, remove, clear) |
| `/about` | About the project |
| `/contact` | Contact form with client-side validation |
| any unknown URL or album id | `not-found.tsx` (404 page) |

## Server vs Client Components

- **Server:** all `page.tsx` files, `Footer`, `AlbumCard`, `SectionHeading`, `EmptyState`. They only display data.
- **Client (`'use client'`):** `PlayerProvider` and `PlayerBar` (play/pause state and timer), `TrackRow`, `PlayAlbumButton`, `VinylCover` (read the player state and handle clicks), `Navbar` (mobile menu state), `AlbumBrowser` (search/filter/sort state), `ContactForm` (controlled inputs), `CircleCarousel` (auto-moving home carousel: refs, drag and pause state), `PopOutPlayer` and `MiniPlayer` (browser window API).

## Contribution table

| Member | Pages | Components |
| --- | --- | --- |
| Member A | `app/layout.tsx`, `/`, `/about`, `not-found.tsx`, `globals.css` | `Navbar`, `Footer`, `Button`, `SectionHeading` |
| Member B | `/albums`, `/albums/[id]`, `loading.tsx`, `data/albums.ts` | `AlbumBrowser`, `AlbumCard`, `SearchBar`, `GenreFilter`, `SortSelect`, `VinylCover`, `EmptyState` |
| Member C | `/contact`, `/playlist` | `ContactForm`, `PlaylistView`, `TrackRow`, `PlayAlbumButton`, `PlayerBar`, `MiniPlayer`, `PopOutPlayer`, `Equalizer`, `context/PlayerContext.tsx` |



## Links

- Repository: https://github.com/cyborgslays2/Musicplayer
- Video: Not added
- Vercel (bonus): Not deployed

## AI tools used

Claude was used to help generate the first version of the project structure and code. Every member has reviewed the project and can explain the parts they present.

## Notes

- Six catalog artists currently have 3 albums and 2 MP3 tracks per album. Browser audio handles play, pause, seek and track changes.
- The pop-out widget uses the Document Picture-in-Picture API, which works in Chrome and Edge only.
- Synced lyrics are fetched by artist and track name from LRCLIB. Tracks can also use an optional local `lyricsSrc` `.lrc` URL.
