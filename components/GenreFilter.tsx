import type { Genre } from "@/data/albums";

interface GenreFilterProps {
  genres: Genre[];
  active: Genre | "All";
  onChange: (genre: Genre | "All") => void;
}

export default function GenreFilter({ genres, active, onChange }: GenreFilterProps) {
  const options: (Genre | "All")[] = ["All", ...genres];
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
      {options.map((g) => (
        <button
          key={g}
          type="button"
          aria-pressed={active === g}
          onClick={() => onChange(g)}
          className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
            active === g ? "border-accent bg-accent text-ink" : "border-line text-fog hover:text-white"
          }`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
