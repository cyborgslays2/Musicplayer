export interface Artist {
  name: string;
  slug: string;
  image: string;
  description: string;
  sources: { label: string; url: string }[];
}

export const artists: Artist[] = [
  {
    name: "Young Stunners",
    slug: "young-stunners",
    image: "/artists/youngstunners.jfif",
    description: "Young Stunners are a Karachi hip-hop duo formed by rappers Talha Anjum and Talhah Yunus, with producers Jokhay and Umair associated with their sound. Their Urdu-language writing brings street-level observation, personal reflection, and tightly structured verses into contemporary rap production. The selections on Spinwave move between romantic vulnerability and narrative-driven tracks; they are curated picks, not a complete or official discography.",
    sources: [
      { label: "Artist background", url: "https://en.wikipedia.org/wiki/Young_Stunners" },
    ],
  },
  {
    name: "Kavish",
    slug: "kavish",
    image: "/artists/kavish.jfif",
    description: "Kaavish is a Pakistani semi-classical band formed in Karachi by vocalist and pianist Jaffer Zaidi and guitarist Maaz Maudood. Its music brings Urdu melodic phrasing and South Asian classical influences into contemporary band arrangements, leaving space for expressive vocals, piano, and guitar. The Spinwave collections gather songs around longing, distance, and patient romantic storytelling; the band spells its name Kaavish.",
    sources: [
      { label: "Official Kaavish profile", url: "https://www.kaavish.com/" },
      { label: "Band background", url: "https://en.wikipedia.org/wiki/Kaavish" },
    ],
  },
  {
    name: "Hassan Raheem",
    slug: "hassan-raheem",
    image: "/artists/hassan%20raheim.jfif",
    description: "Hasan Raheem is a Pakistani singer, songwriter, and rapper whose music is associated with a relaxed blend of R&B and hip-hop. Rather than relying on oversized vocal delivery, his songs often let melody and an easy, conversational tone carry the feeling. These Spinwave selections trace that contrast through romantic, playful, and reflective moods, grouped here as listening collections rather than official albums.",
    sources: [
      { label: "Artist background", url: "https://en.wikipedia.org/wiki/Hasan_Raheem" },
      { label: "Official YouTube channel", url: "https://www.youtube.com/@HasanRaheem" },
    ],
  },
  {
    name: "Dua Lipa",
    slug: "dua-lipa",
    image: "/artists/dua%20lipa.jfif",
    description: "Dua Lipa is an English singer and songwriter whose best-known pop work is built for movement: clear hooks, confident vocals, and sleek dance production. Her sound draws on disco, pop, and club traditions while keeping a modern, polished edge. The three Spinwave sets follow that dance-floor energy across songs about attraction, self-possession, and anticipation; they are custom groupings, not official album releases.",
    sources: [
      { label: "Britannica biography", url: "https://www.britannica.com/biography/Dua-Lipa" },
      { label: "Artist background", url: "https://en.wikipedia.org/wiki/Dua_Lipa" },
    ],
  },
  {
    name: "BTS",
    slug: "bts",
    image: "/artists/bts.jfif",
    description: "BTS is a South Korean group whose seven members—RM, Jin, SUGA, j-hope, Jimin, V, and Jung Kook—contribute to a wide-ranging catalogue. Starting from hip-hop roots, the group has moved across pop and other styles while returning often to themes of growing up, identity, resilience, and connection. These Spinwave selections balance buoyant group tracks with more intimate moments, including solo work by V.",
    sources: [
      { label: "Official BIGHIT profile", url: "https://ibighit.com/bts/eng/profile/" },
      { label: "Artist background", url: "https://en.wikipedia.org/wiki/BTS" },
    ],
  },
  {
    name: "Aleem",
    slug: "aleem",
    image: "/artists/aleem.jfif",
    description: "Aleem, credited as aleemrk in the supplied recordings, is represented here through six tracks that move between Urdu rap, melodic refrains, and inward-looking writing. The Spinwave sets emphasize different shades of that material: quiet reflection, restless late-night energy, and a more hopeful closing mood. This profile describes the tracks in this catalog rather than claiming to summarize his entire career.",
    sources: [
      { label: "Aleemrk artist page", url: "https://genius.com/artists/Aleemrk" },
      { label: "Official YouTube channel", url: "https://www.youtube.com/@aleemrk" },
    ],
  },
];
