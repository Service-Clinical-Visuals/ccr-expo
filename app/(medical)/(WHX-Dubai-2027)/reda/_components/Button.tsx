import React from "react";
import Link from "next/link";

export interface ButtonProps {
  children: React.ReactNode;
  href: string;
  className?: string;
  /** lg = 255px, md = 200px, sm = 152px wide at the 1920 reference */
  size?: "lg" | "md" | "sm";
  /**
   * default = pill that turns into a rounded rectangle on hover
   * pill    = pill in both states
   * rounded = rounded rectangle in both states
   */
  shape?: "default" | "pill" | "rounded";
}

/** Arrow-only at rest; hover fills pink and reveals the label (styles in global.css). */
export default function Button({ children, href, className = "", size = "lg", shape = "default" }: ButtonProps) {
  return (
    <Link href={href} className={`reda-btn reda-btn--${size} reda-btn--${shape} btn-text ${className}`}>
      <span className="reda-btn__label">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="reda-btn__arrow"
      >
        <path d="M2.5 10h15M12 4.5l5.5 5.5-5.5 5.5" />
      </svg>
    </Link>
  );
}
