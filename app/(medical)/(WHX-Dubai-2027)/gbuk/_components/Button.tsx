"use client";

import React from "react";
import Link from "next/link";

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  /** primary = magenta outline (light sections), light = white outline (dark sections) */
  variant?: "primary" | "light";
  ariaLabel?: string;
}

const VARIANTS = {
  primary:
    "bg-white border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white focus-visible:ring-[var(--primary)]",
  light:
    "bg-transparent border-white text-white hover:bg-white hover:text-[var(--dark)] focus-visible:ring-white",
};

export default function Button({
  children,
  href,
  onClick,
  className = "",
  type = "button",
  variant = "primary",
  ariaLabel,
}: ButtonProps) {
  const classes = `btn-text inline-flex items-center justify-center rounded-[8px] px-[1.3em] py-[0.65em] border font-head font-semibold whitespace-nowrap select-none transition-colors duration-300 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${VARIANTS[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}
