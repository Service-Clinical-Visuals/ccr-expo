"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  showIcon?: boolean;
  variant?: "primary" | "outline";
}

const Button = ({
  text,
  href,
  onClick,
  type = "button",
  className = "",
  showIcon = true,
  variant = "primary",
}: ButtonProps) => {
  const isPrimary = variant === "primary";

  const variantStyles = isPrimary
    ? "bg-[#2B3A67] border border-[#2B3A67] text-white group-hover:text-[#2B3A67] hover:shadow-lg hover:shadow-[#2B3A67]/25"
    : "bg-transparent border border-[#2B3A67] text-[#2B3A67] group-hover:text-white hover:shadow-lg hover:shadow-[#2B3A67]/20";

  const sweepColor = isPrimary ? "bg-[#CBD0DA]" : "bg-[#2B3A67]";

  const content = (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center gap-2.5 uw:gap-4 fk:gap-5 px-5 py-2 uw:px-8 uw:py-3 fk:px-11 fk:py-4 rounded-[3px] uw:rounded-[5px] fk:rounded-[8px] transition-all duration-300 ease-out ${variantStyles} ${className}`}
    >
      {/* Smooth bottom-to-top colour wave fill on hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 -bottom-1 top-0 translate-y-[105%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-t-[40%] group-hover:rounded-t-none ${sweepColor}`}
      />
      <span className="button relative z-10 whitespace-nowrap transition-colors duration-300">{text}</span>
      {showIcon && (
        <ArrowRight
          className="relative z-10 w-5 h-4 uw:w-7 uw:h-6 fk:w-10 fk:h-8 scale-x-125 shrink-0 group-hover:translate-x-1 transition-all duration-300 ease-out"
          strokeWidth={2}
        />
      )}
    </div>
  );

  const wrapperStyles =
    "inline-block cursor-pointer outline-none hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300 ease-out select-none group";

  if (href) {
    return (
      <Link href={href} className={wrapperStyles}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={wrapperStyles}>
      {content}
    </button>
  );
};

export default Button;
