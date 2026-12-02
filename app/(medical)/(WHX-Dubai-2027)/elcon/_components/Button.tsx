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

const Button = ({
  text,
  href,
  onClick,
  className = "",
  showIcon = true,
}: ButtonProps) => {
  const content = (
    <div
      className={`inline-flex items-center justify-between gap-2.5 sm:gap-3.5 min-[1036px]:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8 pl-4 sm:pl-5 min-[1036px]:pl-6 min-[2500px]:pl-10 min-[3800px]:pl-14 pr-1 sm:pr-1.5 min-[2500px]:pr-2.5 min-[3800px]:pr-3.5 py-1 sm:py-1.5 min-[2500px]:py-2.5 min-[3800px]:py-3.5 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white shadow-[3px_4px_4px_rgba(0,0,0,0.25)] hover:shadow-lg transition-all duration-300 ease-in-out ${className}`}
    >
      <span className="button whitespace-nowrap">{text}</span>
      {showIcon && (
        <span className="w-7 h-7 sm:w-8 sm:h-8 min-[1036px]:w-10 min-[1036px]:h-10 min-[1280px]:w-[42px] min-[1280px]:h-[42px] min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-full bg-white text-[#333333] flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:rotate-45">
          <ArrowUpRight
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 min-[1036px]:w-5 min-[1036px]:h-5 min-[1280px]:w-6 min-[1280px]:h-6 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-11 min-[3800px]:h-11"
            strokeWidth={2}
          />
        </span>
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
