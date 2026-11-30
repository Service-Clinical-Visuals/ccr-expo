"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  showIcon?: boolean;
  variant?: "primary" | "secondary";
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
      ? "bg-[var(--color-primary)] border border-transparent text-white hover:bg-[var(--color-primary-hover)] shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-lg hover:shadow-[#7EBA27]/30"
      : "bg-transparent border border-white text-white hover:bg-white/10 hover:shadow-lg";

  const content = (
    <div
      className={`inline-flex items-center justify-center px-5 py-2.5 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-12 min-[3800px]:py-5 rounded-[30px] transition-all duration-300 ease-in-out ${variantStyles} ${className}`}
    >
      <span className="button whitespace-nowrap">{text}</span>
      {showIcon && (
        <svg
          viewBox="0 0 19 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-3.5 h-3 sm:w-4 sm:h-3.5 lg:w-[19px] lg:h-[15px] min-[2500px]:w-7 min-[2500px]:h-[22px] min-[3800px]:w-10 min-[3800px]:h-8 ml-2 sm:ml-2.5 min-[2500px]:ml-4 min-[3800px]:ml-6 group-hover:translate-x-1.5 transition-transform duration-300 ease-out shrink-0"
        >
          <path
            d="M1 7.5H17.5M17.5 7.5L11.5 1.5M17.5 7.5L11.5 13.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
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
