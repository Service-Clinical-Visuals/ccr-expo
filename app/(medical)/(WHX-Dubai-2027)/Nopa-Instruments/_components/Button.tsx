/**
 * Button Component
 *
 * - Smooth bottom-to-top color sweep on hover, triggered only when hovering the button itself (`group/btn`).
 * - No positional shift on hover.
 * - Scales icon responsively across standard, ultra-wide (`min-[2500px]`), and 4K (`min-[3800px]`) displays.
 */
"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "outline" | "text";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  showIcon?: boolean;
  variant?: ButtonVariant;
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
  variant = "primary",
}: ButtonProps) => {
  const isText = variant === "text";
  const isOutline = variant === "outline";
  const isSecondary = variant === "secondary";

  const variantStyles =
    variant === "primary"
      ? "bg-[var(--color-primary)] border border-transparent text-white hover:shadow-lg hover:shadow-[#373737]/25 px-4 py-2 min-[2500px]:px-7 min-[2500px]:py-3 min-[3800px]:px-10 min-[3800px]:py-4.5 rounded-[15px] min-[2500px]:rounded-[20px] min-[3800px]:rounded-[26px]"
      : isSecondary
      ? "bg-[var(--color-secondary)] border border-transparent text-white hover:shadow-lg hover:shadow-[#D20202]/25 px-4 py-2 min-[2500px]:px-7 min-[2500px]:py-3 min-[3800px]:px-10 min-[3800px]:py-4.5 rounded-[15px] min-[2500px]:rounded-[20px] min-[3800px]:rounded-[26px]"
      : isOutline
      ? "bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] group-hover/btn:text-white hover:shadow-md px-4 py-2 min-[2500px]:px-7 min-[2500px]:py-3 min-[3800px]:px-10 min-[3800px]:py-4.5 rounded-[15px] min-[2500px]:rounded-[20px] min-[3800px]:rounded-[26px]"
      : "bg-transparent text-[var(--color-primary)] group-hover/btn:text-[#373737] px-0 py-0.5";

  const content = (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center transition-colors duration-300 ease-out ${variantStyles} ${className}`}
    >
      {/* Smooth bottom-to-top color sweep: red -> grey (#373737), grey/outline -> red (#D20202) */}
      {!isText && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-350 ease-out pointer-events-none ${
            isSecondary || isOutline ? "bg-[#D20202]" : "bg-[#373737]"
          }`}
        />
      )}

      {/* Smooth bottom underline sweep for text buttons (e.g. Read More) */}
      {isText && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-[2px] bg-[#373737] scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-350 ease-out pointer-events-none"
        />
      )}

      <span className="relative z-10 inline-flex items-center">
        <span className="button whitespace-nowrap">{text}</span>
        {showIcon && (
          <ArrowUpRight
            className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-11 min-[3800px]:h-11 ml-1.5 sm:ml-2 min-[2500px]:ml-3.5 min-[3800px]:ml-5 shrink-0"
            strokeWidth={2.25}
          />
        )}
      </span>
    </div>
  );

  const wrapperStyles =
    "inline-block cursor-pointer outline-none select-none group/btn";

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
