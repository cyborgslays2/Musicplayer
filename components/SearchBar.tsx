interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

// Controlled input: the parent owns the text.
export default function SearchBar({ value, onChange, placeholder = "Search" }: SearchBarProps) {
  return (
    <label className="block">
      <span className="sr-only">{placeholder}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-line bg-surface px-5 py-2.5 text-white placeholder:text-fog focus:border-accent focus:outline-none"
      />
    </label>
  );
}
