"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline";
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  variant = "primary",
}: ButtonProps) => {
  const variantStyles =
    variant === "primary"
      ? "bg-[var(--color-primary)] border border-white text-white hover:bg-[var(--color-secondary)] hover:border-[var(--color-accent)] hover:shadow-lg hover:shadow-[#0C3E6B]/25"
      : "bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-secondary)] hover:border-[var(--color-secondary)] hover:text-white";

  const content = (
    <div
      className={`inline-flex items-center justify-center px-6 py-2.5 sm:px-7 sm:py-3 2k:px-10 2k:py-4 4k:px-14 4k:py-6 rounded-full transition-all duration-500 ease-in-out ${variantStyles} ${className}`}
    >
      <span className="button tracking-wide whitespace-nowrap">{text}</span>
    </div>
  );

  const wrapperStyles =
    "inline-block cursor-pointer outline-none hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300 ease-in-out select-none";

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
