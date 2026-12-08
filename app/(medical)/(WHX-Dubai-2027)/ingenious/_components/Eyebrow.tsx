import React from "react";

/**
 * Small uppercase label shown above every section title.
 * - default: lime text (light sections)
 * - light:   white text (dark / green sections)
 * - deep:    deep green text (lime sections)
 */
export default function Eyebrow({
  children,
  className = "",
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "light" | "deep";
}) {
  const color = {
    default: "text-[var(--primary)]",
    light: "text-white",
    deep: "text-[var(--primary-dark)]",
  }[variant];

  return (
    <p className={`eyebrow block font-body font-medium uppercase tracking-[0.01em] ${color} ${className}`}>
      {children}
    </p>
  );
}
