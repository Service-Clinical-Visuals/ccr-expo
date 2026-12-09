/**
 * Typography Component
 *
 * ARCHITECTURAL REFERENCE (Inogen methodology):
 * 1. Semantic Mapping:
 *    - Renders native HTML heading elements (h1-h6), paragraphs (p), spans, or custom variants
 *      ('footer-heading' maps to <h3> with '.footer-heading', 'footer-body' maps to <p> with '.footer-body').
 * 2. Fluid REM Scaling:
 *    - Base typography styles (font-size in rem, font-family) are defined globally in `globals.css`
 *      and scale across all 7 breakpoints (Small Mobile, Mobile Landscape, Tablet <=1035px, Laptop >=1036px, Desktop, Ultra-wide, 4K).
 * 3. Color & Weight Abstraction:
 *    - Uses Wisap Medical design tokens (`primary`, `dark`, `body`, `muted`, `white`, `none`).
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
type Color = "primary" | "dark" | "body" | "muted" | "white" | "none";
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
  const Component: React.ElementType =
    variant === "footer-heading" ? "h3" : variant === "footer-body" ? "p" : variant;
  const fontClass =
    variant === "footer-heading"
      ? "footer-heading"
      : variant === "footer-body"
      ? "footer-body"
      : "";

  const colorClasses: Record<Color, string> = {
    primary: "text-[var(--color-primary)]",
    dark: "text-[var(--color-secondary)]",
    body: "text-[var(--color-body)]",
    muted: "text-[var(--color-muted)]",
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

  const finalClassName = `${fontClass} ${colorClasses[color]} ${
    weight ? weightClasses[weight] : ""
  } ${className}`.trim();

  return React.createElement(Component, { className: finalClassName, ...props }, children);
}
