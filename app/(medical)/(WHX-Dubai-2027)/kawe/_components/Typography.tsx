/**
 * Typography Component
 *
 * Semantic mapping to native HTML elements and custom variants (`eyebrow`, `footer-heading`, `footer-body`)
 * backed by fluid REM scaling in `globals.css`.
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

type Color = "primary" | "accent" | "secondary" | "dark" | "white" | "muted" | "light" | "none";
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
  color = "dark",
  weight,
  className = "",
  children,
  ...props
}: TypographyProps) {
  let Component: React.ElementType = "p";
  let variantClass = "";

  if (variant === "eyebrow") {
    Component = "p";
    variantClass = "eyebrow uppercase tracking-wide";
  } else if (variant === "footer-heading") {
    Component = "h3";
    variantClass = "footer-heading";
  } else if (variant === "footer-body") {
    Component = "p";
    variantClass = "footer-body";
  } else {
    Component = variant;
  }

  const colorClasses: Record<Color, string> = {
    primary: "text-[var(--color-primary)]",
    accent: "text-[var(--color-accent)]",
    secondary: "text-[var(--color-secondary)]",
    dark: "text-[#111111]",
    white: "text-white",
    muted: "text-[#4B5563]",
    light: "text-[#DDDDDD]",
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

  const finalClassName = `${variantClass} ${colorClasses[color]} ${weight ? weightClasses[weight] : ""} ${className}`.trim();

  return React.createElement(Component, { className: finalClassName, ...props }, children);
}
