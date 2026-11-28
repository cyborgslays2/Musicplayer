import Link from "next/link";
import { buttonClasses } from "./Button";

interface EmptyStateProps {
  title: string;
  message: string;
  href?: string;
  linkLabel?: string;
}

export default function EmptyState({ title, message, href, linkLabel }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-fog">{message}</p>
      {href && linkLabel && (
        <Link href={href} className={buttonClasses("outline", "mt-6")}>
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
