"use client";

import React from "react";
import Typography from "./Typography";

const ClockBadgeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <circle cx="18" cy="18" r="13.5" stroke="currentColor" strokeWidth="3.2" />
    <path d="M18 10.5V18.5L23.5 18.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WorldBadgedIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="currentColor" className={className} aria-hidden="true">
    <circle cx="29" cy="7" r="4.5" />
    <path d="M29.6 13.7A6.5 6.5 0 0 1 22.3 6.4 13.5 13.5 0 1 0 31.4 17.5a6.5 6.5 0 0 1-1.8-3.8ZM17 29.3c-1.8-.4-3.4-2.8-4.2-6.3h4.2v6.3Zm0-8.3h-4.6c-.2-1-.3-2-.3-3s.1-2 .3-3H17v6Zm0-8h-4.2c.8-3.5 2.4-5.9 4.2-6.3V13Zm-6.3 0H6.9A11.6 11.6 0 0 1 13.7 7c-1.3 1.6-2.3 3.7-3 6Zm-4.4 2h4.1c-.2 1-.3 2-.3 3s.1 2 .3 3H6.3a11.4 11.4 0 0 1 0-6Zm.6 8h3.8c.7 2.3 1.7 4.4 3 6A11.6 11.6 0 0 1 6.9 23Zm12.1 6.3V23h4.2c-.8 3.5-2.4 5.9-4.2 6.3Zm0-8.3v-6h4.6c.2 1 .3 2 .3 3s-.1 2-.3 3H19Zm3.3 8c1.3-1.6 2.3-3.7 3-6h3.8a11.6 11.6 0 0 1-6.8 6Zm7.4-8h-4.1c.2-1 .3-2 .3-3s-.1-2-.3-3h4.1a11.4 11.4 0 0 1 0 6Z" />
  </svg>
);

const ShieldCheckSolidIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18 3.5 5.5 8.8v8.4c0 8.1 5.3 14.3 12.5 16.3 7.2-2 12.5-8.2 12.5-16.3V8.8L18 3.5Zm-1.8 20.1-5.1-5.1 2.1-2.1 3 3 6.8-6.8 2.1 2.1-8.9 8.9Z" />
  </svg>
);

const InnovationBulbIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path d="M18 4.5v2.5M9.5 8l1.8 1.8M26.5 8l-1.8 1.8M6.5 16.5H9M27 16.5h2.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M13.5 23.5c0-1.8-1.4-3.1-2.2-4.6A7.5 7.5 0 1 1 24.7 18.9c-.8 1.5-2.2 2.8-2.2 4.6v1.2h-9v-1.2Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M14.5 28h7M15.5 31h5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M18 15.5v5M16 17.5h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const partnerPillars = [
  {
    title: "Over 40 years of experience",
    description:
      "Decades of expertise in manufacturing high-quality surgical instruments with precision and reliability.",
    Icon: ClockBadgeIcon,
  },
  {
    title: "Worldwide delivery",
    description:
      "Reliable supply to over 120 countries worldwide with experienced international representatives.",
    Icon: WorldBadgedIcon,
  },
  {
    title: "High-quality craftsmanship",
    description:
      "Precision manufacturing in accordance with international standards (e.g. ISO 13485 in line with MDR (EU) 2017/745)",
    Icon: ShieldCheckSolidIcon,
  },
  {
    title: "Innovation-driven partner",
    description:
      "Continuously optimized product range based on the latest developments and requirements.",
    Icon: InnovationBulbIcon,
  },
];

/**
 * WhyPartner Section ("Why Nopa Instruments?")
 *
 * - Centered header with flanking red horizontal lines (`#D20202`).
 * - 1-column on mobile/tablet (up to 1035px), 2-column grid from 1036px (`min-[1036px]:grid-cols-2`).
 * - Cards feature top-left & bottom-right red accent tabs and an overlapping circular red icon badge.
 */
const WhyPartner = () => {
  return (
    <section
      id="why-nopa"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 min-[2500px]:gap-6">
            <span className="w-10 sm:w-[54px] min-[2500px]:w-20 h-[3px] min-[2500px]:h-[4px] bg-[#D20202]" />
            <Typography
              variant="h4"
              color="primary"
              className="uppercase tracking-wide"
            >
              Your partner
            </Typography>
            <span className="w-10 sm:w-[54px] min-[2500px]:w-20 h-[3px] min-[2500px]:h-[4px] bg-[#D20202]" />
          </div>

          <Typography variant="h2" color="dark">
            Why Nopa Instruments?
          </Typography>

          <Typography variant="p" color="muted">
            Nopa Instruments combines decades of manufacturing expertise with a
            commitment to precision, quality, and innovation, delivering reliable
            surgical solutions to healthcare professionals worldwide.
          </Typography>
        </div>

        {/* 2x2 Feature Cards Grid */}
        <div className="w-full grid grid-cols-1 min-[1036px]:grid-cols-2 gap-8 xl:gap-10 min-[2500px]:gap-14 mt-12 sm:mt-16 min-[2500px]:mt-24">
          {partnerPillars.map(({ title, description, Icon }, idx) => (
            <div
              key={idx}
              className="relative pl-7 sm:pl-9 min-[2500px]:pl-14 min-[3800px]:pl-20 py-1.5 pr-1.5 group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              {/* Top-left Red Accent Tab (expands smoothly to full card width/height on hover) */}
              <div
                aria-hidden="true"
                className="absolute left-7 sm:left-9 min-[2500px]:left-14 min-[3800px]:left-20 top-0 w-[26%] group-hover:w-[calc(100%-1.75rem)] sm:group-hover:w-[calc(100%-2.25rem)] min-[2500px]:group-hover:w-[calc(100%-3.5rem)] min-[3800px]:group-hover:w-[calc(100%-5rem)] h-[80%] group-hover:h-full bg-[#D20202] rounded-[10px] min-[2500px]:rounded-[16px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] transition-all duration-500 ease-out z-0"
              />

              {/* Bottom-right Red Accent Tab (expands smoothly to full card width/height on hover) */}
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 w-[26%] group-hover:w-[calc(100%-1.75rem)] sm:group-hover:w-[calc(100%-2.25rem)] min-[2500px]:group-hover:w-[calc(100%-3.5rem)] min-[3800px]:group-hover:w-[calc(100%-5rem)] h-[80%] group-hover:h-full bg-[#D20202] rounded-[10px] min-[2500px]:rounded-[16px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] transition-all duration-500 ease-out z-0"
              />

              {/* Main White Card */}
              <div className="relative z-10 bg-white rounded-[10px] min-[2500px]:rounded-[16px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] pl-11 sm:pl-14 min-[2500px]:pl-20 min-[3800px]:pl-28 pr-6 sm:pr-8 min-[2500px]:pr-12 py-6 sm:py-7 min-[2500px]:py-10 min-[3800px]:py-14 min-h-[122px] min-[2500px]:min-h-[180px] flex items-center">
                {/* Overlapping Red Circle Icon Badge */}
                <div className="absolute -left-7 sm:-left-9 min-[2500px]:-left-14 min-[3800px]:-left-20 top-1/2 -translate-y-1/2 w-14 h-14 sm:w-[76px] sm:h-[76px] min-[2500px]:w-[116px] min-[2500px]:h-[116px] min-[3800px]:w-[156px] min-[3800px]:h-[156px] rounded-full bg-[#D20202] shadow-md flex items-center justify-center text-white shrink-0">
                  <Icon
                    className="w-7 h-7 sm:w-9 sm:h-9 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20"
                  />
                </div>

                <Typography variant="p" color="muted" className="leading-[1.65] font-primary">
                  <strong className="font-bold text-[#333333] font-primary">
                    {title} :{" "}
                  </strong>
                  {description}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyPartner;
