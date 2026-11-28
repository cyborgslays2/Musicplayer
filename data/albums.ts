// Catalog data for the app. Audio files are served from the public folder.
export type Genre = "Lofi" | "Synthwave" | "Indie" | "Jazz" | "Electronic" | "Acoustic";

export interface Track {
  id: string;
  title: string;
  duration: number;
  audioSrc: string;
  lyricsSrc?: string;
  cover?: string;
  albumId: number;
  albumTitle: string;
  artist: string;
  color: string;
}

export interface Album {
  id: number;
  title: string;
  artist: string;
  genre: Genre;
  year: number;
  color: string;
  description: string;
  cover?: string;
  tracks: Track[];
}

export const genres: Genre[] = ["Lofi", "Synthwave", "Indie", "Jazz", "Electronic", "Acoustic"];

type AlbumSeed = Omit<Album, "tracks"> & {
  trackTitles: [string, string];
  audioFiles: [string, string];
};

const seeds: AlbumSeed[] = [
  {
    id: 1, title: "Lofi Letters", artist: "Young Stunners", genre: "Lofi", year: 2025, color: "#8b5cf6",
    description: "A Spinwave-curated pair that places the uneasy introspection of “Gumaan” beside the more exposed heartbreak of “Love Lost.” Together, the tracks trace two sides of the Young Stunners’ Urdu-rap storytelling: tightly controlled verses, personal detail, and hooks that linger after the beat fades.",
    cover: "Young stunners]/Album1/A1.jpg",
    trackTitles: ["Gumaan", "Love Lost"],
    audioFiles: [
      "Young stunners]/Album1/GUMAAN - Young Stunners Talha Anjum Talhah Yunus Prod. By Jokhay (Official Music Video).mp3",
      "Young stunners]/Album1/Umair, Talha Anjum - love lost (Official Audio).mp3",
    ],
  },
  {
    id: 2, title: "Indie Signals", artist: "Young Stunners", genre: "Indie", year: 2025, color: "#38bdf8",
    description: "This collection is built around the uploaded “Smile” track, with the second file currently an identical duplicate rather than a separate song. The bright title contrasts with the reflective tone of the lyrics, giving the set a playful surface and a more thoughtful center.",
    cover: "Young stunners]/Album2/A2.jpg",
    trackTitles: ["Smile", "Smile (duplicate upload)"],
    audioFiles: [
      "Young stunners]/Album2/Umair, Talha Anjum - smile (Official Music Video).mp3",
      "Young stunners]/Album2/Umair, Talha Anjum - smile (Official Music Video) (1).mp3",
    ],
  },
  {
    id: 3, title: "Late Night Sessions", artist: "Young Stunners", genre: "Electronic", year: 2025, color: "#f472b6",
    description: "“Jani” and “Afsanay” bring romance and memory into a late-night rap setting. The pairing moves between direct address and story-like reflection, balancing rhythmic Urdu verses with melodic passages that soften the edges of the production.",
    cover: "Young stunners]/Album3/A3.jpg",
    trackTitles: ["Jani", "Afsanay"],
    audioFiles: [
      "Young stunners]/Album3/JANI - Since Tum ft. Talha Anjum - Prod by @superdupersultan.mp3",
      "Young stunners]/Album3/AFSANAY - Young Stunners Talhah Yunus Talha Anjum Prod. By Jokhay (Official Music Video).mp3",
    ],
  },
  {
    id: 4, title: "Soft Focus", artist: "Hassan Raheem", genre: "Lofi", year: 2025, color: "#fb923c",
    description: "A close-listening pairing that places “Radha” beside “Faltu Pyar,” circling around affection, uncertainty, and the awkward honesty of falling for someone. Its relaxed pacing and conversational vocal delivery make this collection feel intimate rather than oversized or theatrical.",
    cover: "hassan raheem songs/album1/A1.jpg",
    trackTitles: ["Radha", "Faltu Pyar"],
    audioFiles: [
      "hassan raheem songs/album1/Hasan Raheem - Radha Prod by UMAIR.mp3",
      "hassan raheem songs/album1/FALTU PYAR (Official Video) Hasan Raheem Natasha Noorani Talal Qureshi.mp3",
    ],
  },
  {
    id: 5, title: "Indie Bloom", artist: "Hassan Raheem", genre: "Indie", year: 2025, color: "#fb7185",
    description: "“Hungama” brings lively energy while “Roop” leans toward a more romantic, melodic mood. Together they show two shades of Hassan Raheem’s contemporary South Asian pop: rhythmic and playful on one side, softer and more emotionally direct on the other.",
    cover: "hassan raheem songs/album2/A2.gif",
    trackTitles: ["Hungama", "Roop"],
    audioFiles: [
      "hassan raheem songs/album2/Hasan Raheem - Hungama ft Abdullah Kasumbi.mp3",
      "hassan raheem songs/album2/ROOP - NAYEL Hasan Raheem (Official Music Video) LATEST PUNJABI SONGS 2024.mp3",
    ],
  },
  {
    id: 6, title: "Jazz Memories", artist: "Hassan Raheem", genre: "Jazz", year: 2025, color: "#a3e635",
    description: "This pair turns toward recollection: “Memories” frames the past as something tender, while “Rangeen” adds a brighter, more communal feel. The contrast gives the collection its shape, moving from private nostalgia to a colorful, collaborative pop sound.",
    cover: "hassan raheem songs/album3/A3.gif",
    trackTitles: ["Memories", "Rangeen"],
    audioFiles: [
      "hassan raheem songs/album3/MEMORIES - Hasan Raheem ft Justin Bibis (Official Music Video) Latest Urdu Punjabi Song 2025.mp3",
      "hassan raheem songs/album3/Rangeen Coke Studio Nu.WAV Hasan Raheem x Izzchughtai x Umair.mp3",
    ],
  },
  {
    id: 7, title: "Future Pulse", artist: "Dua Lipa", genre: "Electronic", year: 2025, color: "#60a5fa",
    description: "“Houdini” and “One Kiss” make a sleek, dance-focused opening set, linking playful self-possession with club-ready attraction. The production puts crisp electronic rhythms and instantly recognizable hooks at the center, keeping the mood polished, kinetic, and built for movement.",
    cover: "dua lipa/Album1/A1.jpg",
    trackTitles: ["Houdini", "One Kiss"],
    audioFiles: [
      "dua lipa/Album1/Dua Lipa - Houdini (Official Music Video).mp3",
      "dua lipa/Album1/Calvin Harris, Dua Lipa - One Kiss (Official Video).mp3",
    ],
  },
  {
    id: 8, title: "Rules of the Night", artist: "Dua Lipa", genre: "Indie", year: 2025, color: "#c084fc",
    description: "This pairing sets the self-protective clarity of “New Rules” against the flirtatious pull of “No Lie.” Both tracks are designed around memorable refrains and buoyant rhythm, but their different perspectives give the collection a small narrative arc—from drawing a line to choosing to take a chance.",
    cover: "dua lipa/Album2/A2.jpg",
    trackTitles: ["New Rules", "No Lie (feat. Dua Lipa)"],
    audioFiles: [
      "dua lipa/Album2/Dua Lipa - New Rules (Official Music Video).mp3",
      "dua lipa/Album2/Sean Paul - No Lie ft. Dua Lipa.mp3",
    ],
  },
  {
    id: 9, title: "Neon Hours", artist: "Dua Lipa", genre: "Synthwave", year: 2025, color: "#22d3ee",
    description: "“Training Season” and “Levitating” bring confident vocals and buoyant dance production into a bright, after-dark set. One leans into the search for a worthy connection; the other turns attraction into lift and momentum, giving the collection both attitude and escapism.",
    cover: "dua lipa/Album3/A3 cover.jpg",
    trackTitles: ["Training Season", "Levitating"],
    audioFiles: [
      "dua lipa/Album3/Dua Lipa - Training Season.mp3",
      "dua lipa/Album3/Dua Lipa - Levitating Featuring DaBaby (Official Music Video).mp3",
    ],
  },
  {
    id: 10, title: "Blue Hour", artist: "Aleem", genre: "Lofi", year: 2025, color: "#34d399",
    description: "“Kabhi Kabhi” and “No Need” create a reflective opening chapter, pairing an inward-looking mood with a more assured, self-contained stance. The close focus on voice, rhythm, and personal perspective makes this collection feel suited to solitary listening rather than a crowded room.",
    cover: "Aleem songs/album1/A1.jpg",
    trackTitles: ["Kabhi Kabhi", "No Need"],
    audioFiles: [
      "Aleem songs/album1/KABHI KABHI - aleemrk (Official Audio).mp3",
      "Aleem songs/album1/aleemrk - No Need Prod. by UMAIR.mp3",
    ],
  },
  {
    id: 11, title: "Indie Nights", artist: "Aleem", genre: "Indie", year: 2025, color: "#f59e0b",
    description: "The restless pulse of “Raat Din” sits beside “Ends,” giving this collection a tension between persistence and closure. Its contemporary Urdu-rap framing keeps the words and rhythmic delivery upfront, while the two-song sequence gives the listener a compact arc instead of a loose singles list.",
    cover: "Aleem songs/album2/A2.jpg",
    trackTitles: ["Raat Din", "Ends"],
    audioFiles: [
      "Aleem songs/album2/RAAT DIN - aleemrk (Official Audio).mp3",
      "Aleem songs/album2/Umair, Anaaz, aleemrk - ENDS (Official Audio).mp3",
    ],
  },
  {
    id: 12, title: "Morning Reverie", artist: "Aleem", genre: "Acoustic", year: 2025, color: "#fcd34d",
    description: "“Life Goes On” and “Wake Me Up” close the set with forward motion: one accepts change as part of living, while the other reaches for renewed awareness. Their reflective tone and measured pacing make this a quiet, hopeful finish rather than a dramatic finale.",
    cover: "Aleem songs/album3/A3.jpg",
    trackTitles: ["Life Goes On", "Wake Me Up"],
    audioFiles: [
      "Aleem songs/album3/LIFE GOES ON - aleemrk (Official Audio).mp3",
      "Aleem songs/album3/WAKE ME UP - aleemrk Prod. by @Jokhay.mp3",
    ],
  },
  {
    id: 13, title: "Seoul Afterglow", artist: "BTS", genre: "Lofi", year: 2025, color: "#c084fc",
    description: "A contrast-led pairing: “Anpanman” approaches perseverance with playful, self-aware energy, while “Life Goes On” turns toward comfort and steadiness during uncertain times. Together, they move from an animated stage-ready mood to a gentler reassurance, showing how BTS can make optimism feel both exuberant and intimate.",
    cover: "BTS/album1/A1.jpg",
    trackTitles: ["Anpanman", "Life Goes On"],
    audioFiles: [
      "BTS/album1/BTS (방탄소년단) 'Anpanman' @ TODAY Citi Music Series.mp3",
      "BTS/album1/BTS (방탄소년단) 'Life Goes On' Official MV.mp3",
    ],
  },
  {
    id: 14, title: "Neon Orbit", artist: "BTS", genre: "Synthwave", year: 2025, color: "#818cf8",
    description: "This collection centers on V’s solo material, placing the sleek, late-night tension of “Shot Glass of Tears” beside the softer and more intimate “Winter Bear.” The shift in energy lets the listener hear two different colors of his performance—one polished for the dance floor, the other close and understated.",
    cover: "BTS/Album2/A2.jpg",
    trackTitles: ["Shot Glass of Tears", "Winter Bear"],
    audioFiles: [
      "BTS/Album2/Shot Glass of Tears.mp3",
      "BTS/Album2/Winter Bear by V.mp3",
    ],
  },
  {
    id: 15, title: "Dance the Night", artist: "BTS", genre: "Electronic", year: 2025, color: "#f43f5e",
    description: "“Make It Right” and “Permission to Dance” frame connection as something hopeful and shared. The first is a collaborative pop song about trying to repair a relationship; the second opens into an uncomplicated, communal dance-floor release, making the two tracks a natural upbeat finale.",
    cover: "BTS/Album3/A3.jpg",
    trackTitles: ["Make It Right", "Permission to Dance"],
    audioFiles: [
      "BTS/Album3/BTS (방탄소년단) 'Make It Right (feat. Lauv)' Official MV.mp3",
      "BTS/Album3/BTS (방탄소년단) 'Permission to Dance' Official MV.mp3",
    ],
  },
  {
    id: 16, title: "Acoustic Reverie", artist: "Kavish", genre: "Acoustic", year: 2025, color: "#f59e0b",
    description: "“Baat Unkahi” and “Piya Dekho Na” foreground Kaavish’s melodic, guitar-led approach and the emotional pull of an unspoken or newly recognized love. The songs leave room for the vocal lines to breathe, giving the collection a warm, intimate character shaped more by feeling than by spectacle.",
    cover: "Kavish/Album1/A1cover.jpg",
    trackTitles: ["Baat Unkahi", "Piya Dekho Na"],
    audioFiles: [
      "Kavish/Album1/Kaavish - Baat Unkahi feat. Samra Khan.mp3",
      "Kavish/Album1/Kaavish - Piya Dekho Na.mp3",
    ],
  },
  {
    id: 17, title: "Unsaid Stories", artist: "Kavish", genre: "Indie", year: 2025, color: "#06b6d4",
    description: "“Faasle” and “Tere Pyaar Main” explore the distance that can grow between longing and closeness. Their measured melodies and romantic perspective make this collection feel patient and wistful, with the emotional weight carried by the vocal phrasing rather than a forceful arrangement.",
    cover: "Kavish/Album2/A2 cover.jpg",
    trackTitles: ["Faasle", "Tere Pyaar Main"],
    audioFiles: [
      "Kavish/Album2/Faasle.mp3",
      "Kavish/Album2/Kaavish - Tere Pyaar Main.mp3",
    ],
  },
  {
    id: 18, title: "Jazz in the Rain", artist: "Kavish", genre: "Jazz", year: 2025, color: "#2dd4bf",
    description: "The waiting implied by “Intezaar” meets the earthy, devotional character suggested by “Moray Sayyaan,” giving this pair a more contemplative finish. Its spacious melodic approach and South Asian tonal color invite slower listening, letting each song unfold rather than rushing toward a pop climax.",
    cover: "Kavish/Album3/A3.jpg",
    trackTitles: ["Intezaar", "Moray Sayyaan"],
    audioFiles: [
      "Kavish/Album3/Kaavish - Intezaar.mp3",
      "Kavish/Album3/Kaavish - Moray Sayyaan.mp3",
    ],
  },
];

const publicAssetUrl = (path: string) =>
  `/${path.split("/").map((segment) => encodeURIComponent(segment)).join("/")}`;

export const albums: Album[] = seeds.map(({ trackTitles, audioFiles, ...seed }) => {
  const album = {
    ...seed,
    cover: seed.cover ? publicAssetUrl(seed.cover) : undefined,
  };

  return {
    ...album,
    tracks: trackTitles.map((title, index) => ({
      id: `${album.id}-${index + 1}`,
      title,
      duration: 0,
      audioSrc: publicAssetUrl(audioFiles[index]),
      cover: album.cover,
      albumId: album.id,
      albumTitle: album.title,
      artist: album.artist,
      color: album.color,
    })),
  };
});

export function getAlbum(id: number): Album | undefined {
  return albums.find((album) => album.id === id);
}
