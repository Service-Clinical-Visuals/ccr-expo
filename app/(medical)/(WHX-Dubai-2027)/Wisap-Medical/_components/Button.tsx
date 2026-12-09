/**
 * Button Component
 *
 * ARCHITECTURAL REFERENCE (Inogen methodology):
 * - Smooth bottom-to-top color wipe on hover (`translate-y-full -> translate-y-0`), triggered strictly on button hover (`group/btn`).
 * - No vertical lift/shift on hover.
 * - Responsive wide arrow reveal on hover, scaling cleanly up to Ultra-wide and 4K.
 */
"use client";

import React from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "outline-primary" | "outline-dark" | "outline-white";

const WideArrowIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 28 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M2 8H25M25 8L18.5 2M25 8L18.5 14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  showIcon?: boolean;
  hoverArrow?: boolean;
  variant?: ButtonVariant;
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = false,
  hoverArrow = true,
  variant = "primary",
}: ButtonProps) => {
  const baseStyles: Record<ButtonVariant, string> = {
    primary:
      "bg-[var(--color-primary)] border border-[var(--color-primary)] text-white",
    "outline-primary":
      "bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] hover:text-white",
    "outline-dark":
      "bg-transparent border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:text-white",
    "outline-white":
      "bg-transparent border border-white text-white hover:text-[var(--color-primary)]",
  };

  const wipeBg: Record<ButtonVariant, string> = {
    primary: "bg-[var(--color-primary-hover)]",
    "outline-primary": "bg-[var(--color-primary)]",
    "outline-dark": "bg-[var(--color-secondary)]",
    "outline-white": "bg-white",
  };

  const content = (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center px-6 py-2.5 min-[2500px]:px-9 min-[2500px]:py-4 min-[3800px]:px-12 min-[3800px]:py-5 rounded-[10px] min-[2500px]:rounded-[14px] min-[3800px]:rounded-[18px] transition-colors duration-300 ease-out ${
        showIcon ? "gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6" : ""
      } ${baseStyles[variant]} ${className}`}
    >
      {/* Smooth Bottom-to-Top Fill Layer */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out ${wipeBg[variant]} z-0`}
      />

      <span className="button whitespace-nowrap relative z-10">{text}</span>

      {showIcon ? (
        <WideArrowIcon className="relative z-10 w-[24px] h-[14px] min-[2500px]:w-[36px] min-[2500px]:h-[21px] min-[3800px]:w-[48px] min-[3800px]:h-[28px] shrink-0" />
      ) : hoverArrow ? (
        <span className="relative z-10 inline-flex items-center overflow-hidden max-w-0 opacity-0 -translate-x-2 ml-0 group-hover/btn:max-w-[28px] min-[2500px]:group-hover/btn:max-w-[40px] min-[3800px]:group-hover/btn:max-w-[54px] group-hover/btn:opacity-100 group-hover/btn:translate-x-0 group-hover/btn:ml-2.5 min-[2500px]:group-hover/btn:ml-4 min-[3800px]:group-hover/btn:ml-6 transition-all duration-300 ease-out shrink-0">
          <WideArrowIcon className="w-[24px] h-[14px] min-[2500px]:w-[36px] min-[2500px]:h-[21px] min-[3800px]:w-[48px] min-[3800px]:h-[28px] shrink-0" />
        </span>
      ) : null}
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
