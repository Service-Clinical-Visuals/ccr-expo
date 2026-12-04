/**
 * Button Component
 *
 * Dual-mode button (`<Link>` when `href` is provided, `<button>` otherwise)
 * with smooth left-to-right color wipe hover animation and responsive wa.png / ba.png arrow scaling.
 */
"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  showIcon?: boolean;
  variant?: "primary" | "secondary" | "white";
  arrowType?: "wa" | "ba";
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
  variant = "primary",
  arrowType,
}: ButtonProps) => {
  const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "bg-[#082A5F] border border-transparent text-white hover:shadow-lg hover:shadow-[#082A5F]/25",
    secondary:
      "bg-[#124379] border border-transparent text-white hover:shadow-lg hover:shadow-[#124379]/25",
    white:
      "bg-white border border-white/25 text-[#082A5F] group-hover:text-white hover:shadow-lg",
  };

  const wipeColors: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: "bg-[#1976D2]",
    secondary: "bg-[#082A5F]",
    white: "bg-[#082A5F]",
  };

  const isWhiteVariant = variant === "white" && !arrowType;
  const arrowSrc =
    arrowType === "ba" ? "/medical/hersill-sl/ba.webp" : "/medical/hersill-sl/wa.webp";

  const content = (
    <div
      className={`relative overflow-hidden flex items-center justify-center px-5 py-3 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-12 min-[3800px]:py-6 rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] shadow-[0px_3px_8px_rgba(0,0,0,0.24)] transition-colors duration-500 ease-out ${variantStyles[variant]} ${className}`}
    >
      {/* Smooth Left-to-Right Color Wipe */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out ${wipeColors[variant]}`}
      />
      <span className="relative z-10 button whitespace-nowrap transition-colors duration-300">
        {text}
      </span>
      {showIcon && (
        <span className="relative z-10 inline-flex items-center justify-center ml-2 sm:ml-2.5 min-[2500px]:ml-4 min-[3800px]:ml-6 shrink-0 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
          {isWhiteVariant ? (
            <>
              <img
                src="/medical/hersill-sl/ba.webp"
                alt="arrow"
                className="w-[15px] h-[11px] min-[2500px]:w-[24px] min-[2500px]:h-[18px] min-[3800px]:w-[36px] min-[3800px]:h-[26px] object-contain transition-opacity duration-300 opacity-100 group-hover:opacity-0"
              />
              <img
                src="/medical/hersill-sl/wa.webp"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-[15px] h-[11px] min-[2500px]:w-[24px] min-[2500px]:h-[18px] min-[3800px]:w-[36px] min-[3800px]:h-[26px] object-contain transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              />
            </>
          ) : (
            <img
              src={arrowSrc}
              alt="arrow"
              className="w-[15px] h-[11px] min-[2500px]:w-[24px] min-[2500px]:h-[18px] min-[3800px]:w-[36px] min-[3800px]:h-[26px] object-contain"
            />
          )}
        </span>
      )}
    </div>
  );

  const wrapperStyles =
    "inline-block cursor-pointer outline-none select-none group";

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
