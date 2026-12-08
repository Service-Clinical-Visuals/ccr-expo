/**
 * Button Component
 *
 * 1. Dual Mode Rendering: `<Link>` if `href` is supplied, `<button>` otherwise.
 * 2. Smooth Colour Wipe Hover Animation:
 *    - Sweeps smoothly left-to-right on hover (`group-hover/btn:translate-x-0`) with no vertical/scale jump.
 * 3. Responsive Typography & Icon Scaling:
 *    - Text uses `.button` class (matching body paragraph scale across all breakpoints).
 *    - Arrow icon scales across standard, ultra-wide (`min-[2500px]`), and 4K (`min-[3800px]`) displays.
 */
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

const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
  variant = "primary",
}: ButtonProps) => {
  const baseColors =
    variant === "primary"
      ? "bg-[#017582] border border-transparent text-white shadow-[0_3px_8px_rgba(0,0,0,0.24)]"
      : variant === "white"
      ? "bg-white border border-transparent text-[#1A252F] group-hover/btn:text-white shadow-[0_3px_8px_rgba(0,0,0,0.24)]"
      : "bg-transparent border border-white text-white";

  const wipeColor =
    variant === "primary"
      ? "bg-[#004B54]"
      : variant === "white"
      ? "bg-[#017582]"
      : "bg-white/20";

  const content = (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center px-5 py-2.5 min-[2500px]:px-8 min-[2500px]:py-3.5 min-[3800px]:px-12 min-[3800px]:py-5 transition-colors duration-300 ease-out ${baseColors} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${wipeColor} -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300 ease-out`}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6">
        <span className="button whitespace-nowrap">{text}</span>
        {showIcon && (
          <ArrowRight
            className="w-[15px] h-[15px] min-[2500px]:w-[24px] min-[2500px]:h-[24px] min-[3800px]:w-[34px] min-[3800px]:h-[34px] shrink-0"
            strokeWidth={2.2}
          />
        )}
      </span>
    </div>
  );

  const wrapperStyles = "inline-block cursor-pointer outline-none select-none group/btn";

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
