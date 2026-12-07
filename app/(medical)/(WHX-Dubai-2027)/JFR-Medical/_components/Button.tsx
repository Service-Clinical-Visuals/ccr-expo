"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline" | "subtle";
  icon?: React.ReactNode;
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  variant = "primary",
  icon,
}: ButtonProps) => {
  const baseStyles =
    variant === "primary"
      ? "bg-[var(--color-primary)] border border-transparent text-white"
      : variant === "outline"
      ? "bg-white border border-[var(--color-border)] text-[var(--color-secondary)] hover:border-[var(--color-primary)] hover:text-white"
      : "bg-[#EBEEF5] border border-transparent text-[var(--color-secondary)] hover:text-white";

  const sweepBg =
    variant === "primary"
      ? "bg-[var(--color-primary-hover)]"
      : "bg-[var(--color-primary)]";

  const content = (
    <div
      className={`relative overflow-hidden flex items-center justify-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5 px-5 py-2 min-[2500px]:px-8 min-[2500px]:py-3 min-[3800px]:px-12 min-[3800px]:py-4.5 transition-colors duration-300 ease-out ${baseStyles} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${sweepBg} -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300 ease-out pointer-events-none`}
      />
      <span className="button whitespace-nowrap relative z-10">{text}</span>
      {icon && (
        <span className="inline-flex items-center shrink-0 relative z-10">
          {icon}
        </span>
      )}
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
