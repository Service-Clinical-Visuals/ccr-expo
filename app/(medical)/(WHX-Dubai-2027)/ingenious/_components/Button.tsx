"use client";

import React from "react";
import Link from "next/link";

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  /** primary = lime pill, dark = charcoal pill, white = white pill with lime text (on green sections) */
  variant?: "primary" | "dark" | "white";
  ariaLabel?: string;
}

const VARIANTS = {
  // Hover state for every variant is the charcoal pill (per design frames).
  primary: "bg-[var(--primary)] text-white hover:bg-[var(--btn-dark)] focus-visible:ring-[var(--primary)]",
  dark: "bg-[var(--btn-dark)] text-white hover:bg-[var(--primary)] focus-visible:ring-[var(--btn-dark)]",
  white: "bg-white text-[var(--primary)] hover:bg-[var(--btn-dark)] hover:text-white focus-visible:ring-white",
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
  const classes = `btn-text inline-flex items-center justify-center rounded-full px-[1.3em] py-[0.6em] font-head font-normal whitespace-nowrap select-none transition-colors duration-300 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${VARIANTS[variant]} ${className}`;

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
