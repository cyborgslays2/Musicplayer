import Link from "next/link";
import { buttonClasses } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="text-7xl font-extrabold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold">We couldn’t find that page</h1>
      <p className="mx-auto mt-3 max-w-md text-fog">
        The link may be wrong, or the album is no longer in the library.
      </p>
      <Link href="/albums" className={buttonClasses("solid", "mt-8")}>Browse albums</Link>
    </div>
  );
}
