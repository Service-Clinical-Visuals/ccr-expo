import React from "react";
import Typography from "./Typography";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`${
        isCentered
          ? "text-center w-full max-w-full xl:max-w-[70%] mx-auto"
          : "text-left w-full"
      } space-y-3 2k:space-y-5 4k:space-y-8 ${className}`}
      data-aos="fade-up"
    >
      <div
        className={`inline-flex items-center gap-2.5 2k:gap-4 4k:gap-6 ${
          isCentered ? "justify-center" : "justify-start"
        }`}
      >
        <span className="w-[14px] h-[4px] sm:w-[17px] sm:h-[5px] 2k:w-[28px] 2k:h-[8px] 4k:w-[40px] 4k:h-[12px] rounded-full bg-[var(--color-primary)] shrink-0" />
        <Typography variant="eyebrow" color="muted">
          {eyebrow}
        </Typography>
      </div>

      <Typography variant="h2" color="dark" className="tracking-tight">
        {title}
      </Typography>

      {description && (
        <Typography variant="p" color="muted" className="leading-relaxed">
          {description}
        </Typography>
      )}
    </div>
  );
}
