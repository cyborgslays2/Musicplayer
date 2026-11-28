import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-8 text-sm text-fog sm:flex-row">
        <p>Spinwave is a semester project. Album titles and groupings are custom-curated, not official releases.</p>
        <div className="flex gap-4">
          <Link href="/albums" className="hover:text-white">Albums</Link>
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
