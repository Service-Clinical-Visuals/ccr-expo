/**
 * Typography Component
 *
 * Semantic mapping to native HTML elements with fluid REM scaling defined in `globals.css`
 * and design tokens from the GBO Medizintechnik Figma specification.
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
  | "footer-heading"
  | "footer-body";
type Color = "primary" | "accent" | "dark" | "body" | "white" | "none";
type Weight = "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold";

interface TypographyProps {
  variant?: Variant;
  color?: Color;
  weight?: Weight;
  className?: string;
  children: React.ReactNode;
}

export default function Typography({
  variant = "p",
  color = "body",
  weight,
  className = "",
  children,
  ...props
}: TypographyProps & React.HTMLAttributes<HTMLElement>) {
  let Component: React.ElementType =
    variant === "footer-heading"
      ? "h3"
      : variant === "footer-body"
        ? "p"
        : variant;
  let fontClass = "";

  if (variant === "footer-heading") {
    fontClass = "footer-heading";
  } else if (variant === "footer-body") {
    fontClass = "footer-body";
  }

  const colorClasses: Record<Color, string> = {
    primary: "text-[var(--color-primary)]",
    accent: "text-[var(--color-accent)]",
    dark: "text-[#333333]",
    body: "text-[#4A4A4A]",
    white: "text-white",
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
