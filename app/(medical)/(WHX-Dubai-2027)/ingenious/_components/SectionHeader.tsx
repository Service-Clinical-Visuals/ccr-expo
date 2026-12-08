import React from "react";
import Button, { ButtonProps } from "./Button";
import Eyebrow from "./Eyebrow";

/**
 * Left-aligned eyebrow + title + text with a CTA on the right and a divider
 * underneath (Sinuscope, Clarity and Why Choose Us sections).
 */
export default function SectionHeader({
  eyebrow,
  title,
  text,
  cta,
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  text: React.ReactNode;
  cta: { label: string; href: string; variant?: ButtonProps["variant"] };
  tone?: "dark" | "light";
}) {
  const light = tone === "light";

  return (
    <div
      className={`flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-10 pb-8 xl:pb-[2.2vw] mb-10 xl:mb-[2.2vw] border-b ${
        light ? "border-white/40" : "border-black/25"
      }`}
      data-aos="fade-up"
    >
      <div className="max-w-[68em] xl:max-w-[72%]">
        <Eyebrow variant={light ? "light" : "default"} className="mb-2 xl:mb-3">
          {eyebrow}
        </Eyebrow>
        <h2 className={`section-title font-head font-semibold mb-3 xl:mb-4 ${light ? "text-white" : "text-[var(--heading)]"}`}>
          {title}
        </h2>
        <p className={`section-text font-body ${light ? "text-white/95" : "text-[var(--body)]"}`}>{text}</p>
      </div>
      <Button href={cta.href} variant={cta.variant ?? "primary"} className="self-start lg:mt-[1.2em] flex-shrink-0">
        {cta.label}
      </Button>
    </div>
  );
}
