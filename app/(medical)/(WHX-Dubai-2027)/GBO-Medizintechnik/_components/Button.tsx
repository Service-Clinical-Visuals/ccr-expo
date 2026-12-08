"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  showIcon?: boolean;
  variant?: "primary" | "white" | "outline";
}

/**
 * Reusable pill CTA button with smooth left-to-right colour sweep on button hover only (`group/btn`).
 * No vertical movement on hover; responsive icon scaling across mobile, desktop, 2500px+, and 3800px+.
 */
const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
  variant = "primary",
}: ButtonProps) => {
  const baseStyles =
    variant === "primary"
      ? "bg-[var(--color-primary)] text-white shadow-[3px_4px_4px_rgba(0,0,0,0.25)]"
      : variant === "white"
        ? "bg-white text-[var(--color-primary)] shadow-[3px_4px_4px_rgba(0,0,0,0.25)] group-hover/btn:text-white"
        : "bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] group-hover/btn:text-white";

  const wipeBg =
    variant === "primary"
      ? "bg-[#BF6100]"
      : "bg-[var(--color-primary)]";

  const content = (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center gap-2 sm:gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6 px-5 py-2 sm:px-6 sm:py-2.5 min-[2500px]:px-9 min-[2500px]:py-3.5 min-[3800px]:px-14 min-[3800px]:py-5 rounded-full transition-colors duration-300 ease-in-out ${baseStyles} ${className}`}
    >
      {/* Smooth Left-to-Right Colour Wipe (only on button hover) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${wipeBg} -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300 ease-out rounded-full z-0`}
      />

      <span
        className={`button relative z-10 whitespace-nowrap transition-colors duration-300 ${
          variant !== "primary" ? "!font-bold" : ""
        }`}
      >
        {text}
      </span>
      {showIcon && (
        <ArrowRight
          className="relative z-10 w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 group-hover/btn:translate-x-1 transition-transform duration-300 ease-out shrink-0"
          strokeWidth={2}
        />
      )}
    </div>
  );

  const wrapperStyles =
    "inline-block cursor-pointer outline-none active:scale-95 transition-transform duration-200 ease-in-out select-none group/btn";

  if (href) {
    return (
      <Link href={href} className={wrapperStyles}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={wrapperStyles}>
      {content}
    </button>
  );
};

export default Button;
