import React from "react";
import { Check } from "lucide-react";

/** Vertical list of statements with a check mark, used in the video sections. */
export default function CheckList({
  items,
  tone = "dark",
  className = "",
}: {
  items: string[];
  /** dark = body text + lime check (light bg), light = white text + white check (green bg) */
  tone?: "dark" | "light";
  className?: string;
}) {
  const text = tone === "light" ? "text-white" : "text-[var(--body)]";
  const icon = tone === "light" ? "text-white" : "text-[var(--primary)]";

  return (
    <ul className={`flex flex-col gap-[1.1em] small-text font-body ${text} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-[0.9em]">
          <Check strokeWidth={3} className={`w-[1.5em] h-[1.5em] flex-shrink-0 mt-[0.05em] ${icon}`} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
