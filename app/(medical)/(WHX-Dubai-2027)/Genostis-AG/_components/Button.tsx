/**
 * Button Component
 *
 * Dual-mode (<Link> or <button>) with Genostis asymmetric corner geometry
 * (`rounded-tr-[20px] rounded-bl-[20px]`) and responsive arrow icon scaling
 * across standard, ultra-wide (2500px+), and 4K (3800px+) displays.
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
  variant?: "primary" | "white";
  sweepColor?: "red" | "grey";
  arrowSrc?: string;
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
  variant = "primary",
  sweepColor,
  arrowSrc,
}: ButtonProps) => {
  const variantStyles =
    variant === "primary"
      ? "bg-[#9F0215] text-white shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-lg hover:shadow-[#688391]/25"
      : "bg-white text-[#688391] group-hover/btn:text-white shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl hover:shadow-black/20";

  const resolvedSweep = sweepColor ?? (variant === "primary" ? "grey" : "red");
  const sweepBg = resolvedSweep === "grey" ? "bg-[#688391]" : "bg-[#9F0215]";

  const content = (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6 px-5 py-3 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-12 min-[3800px]:py-6 rounded-tr-[20px] rounded-bl-[20px] rounded-tl-none rounded-br-none min-[2500px]:rounded-tr-[30px] min-[2500px]:rounded-bl-[30px] min-[3800px]:rounded-tr-[40px] min-[3800px]:rounded-bl-[40px] transition-colors duration-300 ease-in-out ${variantStyles} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${sweepBg} translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out pointer-events-none`}
      />
      <span className="button whitespace-nowrap relative z-10">{text}</span>
      {showIcon &&
        (arrowSrc ? (
          <img
            src={arrowSrc}
            alt="arrow"
            className="relative z-10 w-[15px] h-[11px] min-[2500px]:w-[24px] min-[2500px]:h-[18px] min-[3800px]:w-[36px] min-[3800px]:h-[26px] transition-transform duration-300 ease-out shrink-0 object-contain"
          />
        ) : (
          <ArrowRight
            className="relative z-10 w-[15px] h-[15px] min-[2500px]:w-[24px] min-[2500px]:h-[24px] min-[3800px]:w-[36px] min-[3800px]:h-[36px] transition-transform duration-300 ease-out shrink-0"
            strokeWidth={2}
          />
        ))}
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
