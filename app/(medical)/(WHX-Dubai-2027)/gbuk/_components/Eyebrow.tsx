import React from "react";

/**
 * Rounded pill label shown above every section title.
 * - default: magenta outline + magenta text (light sections)
 * - light:   white outline + white text (dark sections)
 * - filled:  white pill + magenta text (patterned sections)
 */
export default function Eyebrow({
  children,
  className = "",
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "light" | "filled";
}) {
  const styles = {
    default: "border-[var(--primary)] text-[var(--primary)] bg-white",
    light: "border-white text-white bg-transparent",
    filled: "border-[var(--primary)] text-[var(--primary)] bg-white",
  }[variant];

  return (
    <span
      className={`eyebrow inline-flex items-center rounded-full border px-[1.1em] py-[0.35em] font-body font-medium uppercase tracking-[0.02em] ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
