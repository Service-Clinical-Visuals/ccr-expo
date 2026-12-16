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

type Color = "primary" | "accent" | "secondary" | "dark" | "white" | "muted" | "none";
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
    secondary: "text-[var(--color-secondary)]",
    dark: "text-black",
    white: "text-white",
    muted: "text-[var(--color-muted)]",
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
