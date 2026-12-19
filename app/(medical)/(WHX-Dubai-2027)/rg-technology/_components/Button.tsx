import React from "react";
import Link from "next/link";

export interface ButtonProps {
  children: React.ReactNode;
  href: string;
  className?: string;
  /**
   * outline = white pill, red outline, dark label (light backgrounds)
   * light   = transparent pill, white outline + label (dark / red backgrounds)
   * solid   = red pill, white outline + label (header CTA)
   */
  variant?: "outline" | "light" | "solid";
}

/** Pill button with a diagonal arrow (styles in global.css). */
export default function Button({ children, href, className = "", variant = "outline" }: ButtonProps) {
  return (
    <Link href={href} className={`rg-btn rg-btn--${variant} btn-text ${className}`}>
      <span>{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="rg-btn__arrow"
      >
        <path d="M5.5 14.5l9-9M7 5.5h7.5V13" />
      </svg>
    </Link>
  );
}
