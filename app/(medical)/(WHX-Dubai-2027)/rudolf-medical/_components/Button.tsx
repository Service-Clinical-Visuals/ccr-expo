/**
 * Button Component
 *
 * Dual-mode interactive button/link matching the RUDOLF Medical Figma design
 * (`border-2 border-[#89B20D]`, `rounded-[5px]`, `Space Grotesk` bold),
 * with responsive padding, typography, and arrow icon scaling through 4K.
 */
"use client";

import React from "react";
import Link from "next/link";

export const LongArrowIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <line x1="2" y1="7" x2="21" y2="7" />
    <polyline points="16 2 21 7 16 12" />
  </svg>
);

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  showIcon?: boolean;
  icon?: React.ReactNode;
  variant?: "outline" | "solid";
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
  icon,
  variant = "outline",
}: ButtonProps) => {
  const variantStyles =
    variant === "outline"
      ? "bg-transparent border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[#0A0D0B]"
      : "bg-[var(--color-primary)] border-2 border-[var(--color-primary)] text-[#0A0D0B] hover:bg-[var(--color-primary-bright)] hover:border-[var(--color-primary-bright)]";

  const content = (
    <div
      className={`inline-flex items-center justify-center px-5 py-2.5 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-12 min-[3800px]:py-5 rounded-[5px] min-[2500px]:rounded-[8px] min-[3800px]:rounded-[10px] gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6 transition-all duration-300 ease-in-out ${variantStyles} ${className}`}
    >
      <span className="button whitespace-nowrap">{text}</span>
      {showIcon &&
        (icon ?? (
          <LongArrowIcon
            className="w-[18px] h-3 sm:w-5 sm:h-3.5 lg:w-[22px] lg:h-3.5 2k:w-8 2k:h-5 4k:w-11 4k:h-7 group-hover:translate-x-1.5 transition-transform duration-300 ease-out shrink-0"
          />
        ))}
    </div>
  );

  const wrapperStyles =
    "inline-block cursor-pointer outline-none hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300 ease-in-out select-none group";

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
