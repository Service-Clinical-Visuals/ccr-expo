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

type Color =
  | "primary"
  | "primary-light"
  | "navy"
  | "dark"
  | "slate"
  | "white"
  | "muted"
  | "none";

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
    Component = "span";
    variantClass = "eyebrow";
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
    primary: "text-[#688DA6]",
    "primary-light": "text-[#96C0DD]",
    navy: "text-[#000642]",
    dark: "text-[#202020]",
    slate: "text-[#0F172A]",
    white: "text-white",
    muted: "text-[#404040]",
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

  const finalClassName = `${variantClass} ${colorClasses[color]} ${
    weight ? weightClasses[weight] : ""
  } ${className}`.trim();

  return React.createElement(
    Component,
    { className: finalClassName, ...props },
    children
  );
}
