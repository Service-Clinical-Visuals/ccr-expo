"use client";

import React from "react";
import Link from "next/link";

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  /** outline = dark outline (light sections), white = filled white (teal sections) */
  variant?: "outline" | "white";
  ariaLabel?: string;
}

const VARIANTS = {
  outline:
    "bg-white border-[var(--heading)] text-[var(--heading)] hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:ring-[var(--primary)]",
  white:
    "bg-white border-white text-[var(--heading)] hover:text-[var(--primary)] focus-visible:ring-white focus-visible:ring-offset-[var(--primary)]",
};

/** Matches the design's button states: hover turns teal with an underlined label. */
export default function Button({
  children,
  href,
  onClick,
  className = "",
  type = "button",
  variant = "outline",
  ariaLabel,
}: ButtonProps) {
  const classes = `group btn-text inline-flex items-center justify-center rounded-[8px] min-w-[13.6em] px-[1.4em] py-[0.6em] border font-head font-semibold whitespace-nowrap select-none transition-colors duration-300 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${VARIANTS[variant]} ${className}`;

  const label = (
    <span className="underline-offset-[0.3em] decoration-[1.5px] group-hover:underline">{children}</span>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {label}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {label}
    </button>
  );
}
