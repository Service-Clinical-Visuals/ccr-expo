/**
 * Typography Component
 *
 * Maps semantic HTML elements (h1-h6, p, span) and custom variants
 * (`eyebrow`, `footer-heading`, `footer-body`) to the fluid REM scale
 * defined in `globals.css`.
 */
import React from "react";

type Variant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "eyebrow"
  | "footer-heading"
  | "footer-body";
type Color = "primary" | "primary-muted" | "bright" | "accent" | "white" | "muted" | "dark" | "none";
type Weight = "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: Variant;
  color?: Color;
  weight?: Weight;
  className?: string;
  children: React.ReactNode;
}

export default function Typography({
  variant = "p",
  color = "white",
  weight,
  className = "",
  children,
  ...props
}: TypographyProps) {
  let Component: keyof React.JSX.IntrinsicElements = "p";
  let fontClass = "";

  if (variant === "footer-heading") {
    Component = "h3";
    fontClass = "footer-heading";
  } else if (variant === "footer-body") {
    Component = "p";
    fontClass = "footer-body";
  } else if (variant === "eyebrow") {
    Component = "p";
    fontClass = "eyebrow";
  } else {
    Component = variant;
  }

  const colorClasses: Record<Color, string> = {
    primary: "text-[var(--color-primary)]",
    "primary-muted": "text-[var(--color-primary-muted)]",
    bright: "text-[var(--color-primary-bright)]",
    accent: "text-[var(--color-accent)]",
    white: "text-[var(--color-foreground)]",
    muted: "text-[var(--color-muted)]",
    dark: "text-[#0A0D0B]",
    none: "",
  };

  const weightClasses: Record<Weight, string> = {
    light: "font-light",
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
    extrabold: "font-extrabold",
  };

  const finalClassName =
    `${fontClass} ${colorClasses[color]} ${weight ? weightClasses[weight] : ""} ${className}`.trim();

  return React.createElement(Component, { className: finalClassName, ...props }, children);
}
