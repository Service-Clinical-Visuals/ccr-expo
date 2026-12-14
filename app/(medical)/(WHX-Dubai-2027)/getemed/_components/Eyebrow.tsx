import React from "react";

/**
 * Small square marker + uppercase label shown above every section title.
 * - default: teal (light sections)
 * - light:   white (dark / teal sections)
 */
export default function Eyebrow({
  children,
  className = "",
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "light";
}) {
  const color = variant === "light" ? "text-white" : "text-[var(--primary)]";
  const square = variant === "light" ? "bg-white" : "bg-[var(--primary)]";

  return (
    <span className={`eyebrow inline-flex items-center gap-[0.55em] font-body font-medium uppercase ${color} ${className}`}>
      <span aria-hidden className={`w-[1.05em] h-[1.05em] flex-shrink-0 ${square}`} />
      {children}
    </span>
  );
}
