import React from "react";

/** Small diamond marker + uppercase label shown above every section title. */
export default function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`eyebrow flex items-center gap-[0.5em] font-body font-medium uppercase text-[var(--primary)] ${className}`}
    >
      <span aria-hidden className="w-[0.45em] h-[0.45em] flex-shrink-0 rotate-45 bg-[var(--primary)]" />
      {children}
    </p>
  );
}
