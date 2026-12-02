import React from "react";
import Typography from "./Typography";

interface SectionBadgeProps {
  text: string;
  variant?: "dark" | "light";
  className?: string;
}

export default function SectionBadge({
  text,
  variant = "dark",
  className = "",
}: SectionBadgeProps) {
  const isLight = variant === "light";

  return (
    <div
      className={`inline-flex items-center gap-2.5 2k:gap-3.5 4k:gap-5 px-4 py-1.5 2k:px-6 2k:py-2.5 4k:px-8 4k:py-3.5 rounded-full border ${
        isLight ? "border-white text-white" : "border-[#5C5C5C]/50 text-[#4B5563]"
      } ${className}`}
    >
      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 2k:w-3 2k:h-3 4k:w-4 4k:h-4 rounded-full bg-[var(--color-accent)] shrink-0" />
      <Typography
        variant="section-badge"
        color={isLight ? "white" : "muted"}
        className="uppercase tracking-wide leading-none"
      >
        {text}
      </Typography>
    </div>
  );
}
