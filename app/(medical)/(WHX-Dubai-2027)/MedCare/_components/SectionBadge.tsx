import React from "react";

interface SectionBadgeProps {
  label: string;
  theme?: "light" | "dark";
  className?: string;
}

const SectionBadge = ({ label, theme = "dark", className = "" }: SectionBadgeProps) => {
  const isLight = theme === "light";

  return (
    <div
      className={`inline-flex items-center justify-center gap-2.5 uw:gap-3.5 fk:gap-5 px-4 py-1 uw:px-6 uw:py-2 fk:px-8 fk:py-2.5 rounded-full border ${
        isLight
          ? "border-white text-white"
          : "border-[#2B3A67] text-[#2B3A67]"
      } ${className}`}
    >
      <span
        className={`w-2.5 h-2.5 uw:w-3.5 uw:h-3.5 fk:w-5 fk:h-5 rounded-full shrink-0 ${
          isLight ? "bg-white" : "bg-[#2B3A67]"
        }`}
      />
      <span className="badge-label uppercase tracking-wide whitespace-nowrap">
        {label}
      </span>
    </div>
  );
};

export default SectionBadge;
