"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "accent" | "white" | "slate" | "outline";
  type?: "button" | "submit" | "reset";
  children?: React.ReactNode;
}

const Button = ({
  text,
  href,
  onClick,
  className = "",
  variant = "primary",
  type = "button",
  children,
}: ButtonProps) => {
  const variantStyles: Record<
    NonNullable<ButtonProps["variant"]>,
    { base: string; fill: string }
  > = {
    primary: {
      base: "bg-[var(--color-primary)] text-white border border-transparent shadow-[2px_4px_4px_rgba(0,0,0,0.25)]",
      fill: "bg-[var(--color-accent)]",
    },
    accent: {
      base: "bg-[var(--color-accent)] text-white border border-transparent",
      fill: "bg-[var(--color-primary)]",
    },
    white: {
      base: "bg-white text-[var(--color-primary)] hover:text-white border border-transparent shadow-[2px_4px_4px_rgba(0,0,0,0.25)]",
      fill: "bg-[var(--color-accent)]",
    },
    slate: {
      base: "bg-[var(--color-secondary)] text-white border border-transparent",
      fill: "bg-[var(--color-accent)]",
    },
    outline: {
      base: "bg-transparent text-[var(--color-secondary)] hover:text-white border border-[var(--color-accent)]",
      fill: "bg-[var(--color-accent)]",
    },
  };

  const styles = variantStyles[variant];

  const content = (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6 px-5 py-2.5 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-12 min-[3800px]:py-6 transition-colors duration-400 ease-out ${styles.base} ${className}`}
    >
      {/* Smooth bottom-to-top wave fill */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-y-[105%] rounded-t-[45%] group-hover:translate-y-0 group-hover:rounded-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${styles.fill}`}
      />
      <span className="button relative z-10 whitespace-nowrap transition-colors duration-300">
        {text}
      </span>
      {children && <span className="relative z-10 flex items-center">{children}</span>}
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
