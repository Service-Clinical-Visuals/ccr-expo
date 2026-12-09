/**
 * Typography Component
 *
 * ARCHITECTURAL REFERENCE:
 * 1. Semantic Mapping:
 *    - Renders native HTML heading elements (h1-h6), paragraphs (p), spans, or custom variants
 *      (e.g., 'footer-heading' maps to <h3> with '.footer-heading' class, 'footer-body' maps to <p>).
 * 2. Fluid REM Scaling:
 *    - Base typography styles (font-size in rem, line-height, font-weight) are defined globally in `globals.css`
 *      and scale across breakpoints (Small Mobile, Mobile Landscape, Tablet up to 1035px, Laptop 1036px+, Desktop, Ultra-wide, 4K).
 * 3. Color & Weight Abstraction:
 *    - Uses project design tokens (`primary`, `secondary`, `dark`, `white`, `muted`).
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
type Color = "primary" | "secondary" | "dark" | "white" | "muted" | "none";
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
  color = "dark",
  weight,
  className = "",
  children,
  ...props
}: TypographyProps & React.HTMLAttributes<HTMLElement>) {
  let Component: keyof React.JSX.IntrinsicElements =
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
    secondary: "text-[var(--color-secondary)]",
    dark: "text-[#333333]",
    white: "text-white",
    muted: "text-[#4B5563]",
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

  const finalClassName = `${fontClass} ${colorClasses[color]} ${
    weight ? weightClasses[weight] : ""
  } ${className}`.trim();

  return React.createElement(Component, { className: finalClassName, ...props }, children);
}
