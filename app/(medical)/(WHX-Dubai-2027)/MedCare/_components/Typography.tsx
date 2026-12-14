/**
 * MedCare Typography Component
 *
 * 1. Semantic Mapping:
 *    - Renders native HTML heading elements (h1-h6), paragraphs (p), spans, or custom variants
 *      ('footer-heading' maps to <h3> with '.footer-heading', 'footer-body' maps to <p> with '.footer-body').
 * 2. Fluid REM Scaling:
 *    - Base typography styles are defined in `globals.css` and scale across
 *      Small Mobile, Mobile Landscape, Tablet (768-1035px), Laptop (1036-1279px),
 *      Desktop (1280-2499px), Ultra-wide (2500-3799px), and 4K (>=3800px).
 * 3. Color & Weight Abstraction:
 *    - Uses MedCare design tokens (`primary`, `secondary`, `dark`, `black`, `white`, `muted`).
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
type Color = "primary" | "secondary" | "dark" | "black" | "white" | "muted" | "none";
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
  let Component: React.ElementType;
  let fontClass = "";

  if (variant === "footer-heading") {
    Component = "h3";
    fontClass = "footer-heading";
  } else if (variant === "footer-body") {
    Component = "p";
    fontClass = "footer-body";
  } else {
    Component = variant;
  }

  const colorClasses: Record<Color, string> = {
    primary: "text-[var(--color-primary)]",
    secondary: "text-[var(--color-secondary)]",
    dark: "text-[#111111]",
    black: "text-black",
    white: "text-white",
    muted: "text-[#333333]",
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
