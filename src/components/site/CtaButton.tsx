import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

const styles: Record<Variant, string> = {
  primary:
    "bg-gradient-accent text-primary-foreground shadow-[0_10px_40px_-14px_var(--primary)] hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-14px_var(--violet)]",
  ghost:
    "border border-border bg-surface/50 text-foreground backdrop-blur hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surface",
};

export function CtaButton({
  to,
  children,
  variant = "primary",
  className = "",
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link to={to} className={`${base} ${styles[variant]} ${className}`}>
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </Link>
  );
}

export function ActionButton({
  children,
  variant = "primary",
  className = "",
  type = "submit",
  disabled,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  type?: "submit" | "button";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${styles[variant]} disabled:pointer-events-none disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}
