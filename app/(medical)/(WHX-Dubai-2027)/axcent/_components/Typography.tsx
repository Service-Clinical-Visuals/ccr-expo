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
type Color = "primary" | "primary-deep" | "secondary" | "dark" | "black" | "white" | "muted" | "none";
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
  let fontClass = "";

  if (variant === "footer-heading") {
    Component = "h3";
    fontClass = "footer-heading";
  } else if (variant === "footer-body") {
    Component = "p";
    fontClass = "footer-body";
  } else if (variant === "eyebrow") {
    Component = "span";
    fontClass = "eyebrow";
  } else {
    Component = variant;
  }

  const colorClasses: Record<Color, string> = {
    primary: "text-[var(--color-primary)]",
    "primary-deep": "text-[var(--color-primary-deep)]",
    secondary: "text-[var(--color-secondary)]",
    dark: "text-[#111111]",
    black: "text-[#000000]",
    white: "text-white",
    muted: "text-[#0B1C30]",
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

  const finalClassName = `${fontClass} ${colorClasses[color]} ${weight ? weightClasses[weight] : ""} ${className}`.trim();

  return React.createElement(Component, { className: finalClassName, ...props }, children);
}
