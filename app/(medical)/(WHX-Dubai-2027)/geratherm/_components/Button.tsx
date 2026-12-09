"use client";

import React from "react";
import Link from "next/link";

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  /** primary = solid blue (light sections), outline-light = white outline (blue sections) */
  variant?: "primary" | "outline-light";
  ariaLabel?: string;
}

const VARIANTS = {
  primary:
    "bg-[var(--primary)] border-[var(--primary)] text-white hover:bg-[var(--primary-hover)] hover:border-[var(--primary-hover)] focus-visible:ring-[var(--primary)]",
  "outline-light":
    "bg-transparent border-white text-white hover:bg-white hover:text-[var(--primary)] focus-visible:ring-white",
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
  const classes = `btn-text inline-flex items-center justify-center rounded-[4px] px-[1.65em] py-[0.6em] border font-body font-semibold whitespace-nowrap select-none transition-colors duration-300 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${VARIANTS[variant]} ${className}`;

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
