import React from "react";

/**
 * Small uppercase label shown above every section title.
 * - default: blue text (light sections)
 * - light:   white text (blue sections / banner)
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

  return (
    <span className={`eyebrow block font-body font-medium uppercase tracking-[0.01em] ${color} ${className}`}>
      {children}
    </span>
  );
}
