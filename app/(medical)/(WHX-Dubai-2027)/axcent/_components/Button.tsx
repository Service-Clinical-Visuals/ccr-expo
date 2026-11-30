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
  variant?: "primary" | "outline-white";
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
  variant = "primary",
}: ButtonProps) => {
  const variantStyles =
    variant === "primary"
      ? "bg-[var(--color-primary)] border border-transparent text-white hover:bg-[var(--color-primary-hover)] hover:shadow-lg hover:shadow-[#2B9C96]/25"
      : "bg-transparent border border-white text-white hover:bg-white/10 hover:shadow-lg";

  const content = (
    <div
      className={`flex items-center justify-center gap-2 sm:gap-2.5 2k:gap-4 4k:gap-6 px-5 py-2.5 2k:px-8 2k:py-4 4k:px-11 4k:py-5 rounded-[5px] 2k:rounded-[8px] 4k:rounded-[10px] transition-all duration-300 ease-in-out ${variantStyles} ${className}`}
    >
      <span className="button whitespace-nowrap">{text}</span>
      {showIcon && (
        <ArrowRight
          className="w-4 h-4 sm:w-5 sm:h-5 2k:w-7 2k:h-7 4k:w-10 4k:h-10 group-hover:translate-x-1 transition-transform duration-300 ease-out shrink-0"
          strokeWidth={2.25}
        />
      )}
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
