"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  showIcon?: boolean;
}

export default function Button({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
}: ButtonProps) {
  const content = (
    <div
      className={`inline-flex items-center justify-between gap-3 sm:gap-4 2k:gap-6 4k:gap-8 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white rounded-full pl-5 sm:pl-6 2k:pl-10 4k:pl-14 pr-1.5 2k:pr-2.5 4k:pr-4 py-1.5 2k:py-2.5 4k:py-4 shadow-[3px_4px_4px_rgba(0,0,0,0.25)] hover:shadow-lg hover:shadow-[#F36429]/30 transition-all duration-300 ease-in-out ${className}`}
    >
      <span className="button whitespace-nowrap">{text}</span>
      {showIcon && (
        <span className="w-8 h-8 sm:w-9 sm:h-9 2k:w-14 2k:h-14 4k:w-20 4k:h-20 rounded-full bg-white flex items-center justify-center shrink-0 text-[#333333] transition-transform duration-300 group-hover:scale-105">
          <ArrowUpRight
            className="w-4 h-4 sm:w-5 sm:h-5 2k:w-8 2k:h-8 4k:w-11 4k:h-11 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.5}
          />
        </span>
      )}
    </div>
  );

  const wrapperClass =
    "inline-block cursor-pointer outline-none hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300 ease-in-out select-none group";

  if (href) {
    return (
      <Link href={href} className={wrapperClass}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={wrapperClass}>
      {content}
    </button>
  );
}
