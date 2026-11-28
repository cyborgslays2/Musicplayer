import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "solid" | "outline" | "quiet";

// Exported so <Link> elements can look like buttons too.
export function buttonClasses(variant: ButtonVariant = "solid", extra = ""): string {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50";
  const styles: Record<ButtonVariant, string> = {
    solid: "bg-accent text-ink hover:brightness-110",
    outline: "border border-fog/40 text-white hover:border-accent hover:text-accent",
    quiet: "text-fog hover:text-white",
  };
  return `${base} ${styles[variant]} ${extra}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({ variant = "solid", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
