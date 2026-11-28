export type SortKey = "title" | "artist" | "newest" | "oldest";

interface SortSelectProps {
  value: SortKey;
  onChange: (value: SortKey) => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className="flex items-center gap-2 text-sm text-fog">
      Sort by
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortKey)}
        className="rounded-full border border-line bg-surface px-4 py-2 text-white focus:border-accent focus:outline-none"
      >
        <option value="title">Title (A to Z)</option>
        <option value="artist">Artist (A to Z)</option>
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
    </label>
  );
}
