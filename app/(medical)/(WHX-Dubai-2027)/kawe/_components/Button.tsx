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
  variant?: "primary" | "outline";
}

/**
 * Reusable KaWe CTA Button
 * Styled per Figma design (#009FE3 primary, 5px radius, Plus Jakarta Sans 600)
 * with a smooth left-to-right colour sweep on hover and responsive scaling up to 4K.
 */
const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = false,
  variant = "primary",
}: ButtonProps) => {
  const variantStyles =
    variant === "primary"
      ? "bg-[var(--color-primary)] text-white border border-transparent hover:shadow-lg hover:shadow-[#009FE3]/30"
      : "bg-transparent text-white border border-white hover:shadow-lg";

  const sweepColor =
    variant === "primary" ? "bg-[#007BB5]" : "bg-white/15";

  const content = (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center px-5 py-2.5 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-11 min-[3800px]:py-5 rounded-[5px] min-[2500px]:rounded-[8px] min-[3800px]:rounded-[10px] transition-all duration-300 ease-out ${variantStyles} ${className}`}
    >
      {/* Left-to-right smooth colour sweep */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${sweepColor} -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-400 ease-out pointer-events-none`}
      />

      <span className="relative z-10 inline-flex items-center justify-center gap-2 min-[2500px]:gap-3 min-[3800px]:gap-4">
        <span className="button whitespace-nowrap">{text}</span>
        {showIcon && (
          <ArrowRight
            className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 shrink-0 transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
            strokeWidth={2.25}
          />
        )}
      </span>
    </div>
  );

  const wrapperStyles =
    "inline-block cursor-pointer outline-none active:scale-95 transition-all duration-300 ease-out select-none group/btn";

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
