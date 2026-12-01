"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const CleanroomHexIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Center hexagon */}
    <polygon points="12,9.2 14.4,10.6 14.4,13.4 12,14.8 9.6,13.4 9.6,10.6" />
    {/* Top */}
    <polygon points="12,3.6 14.4,5 14.4,7.8 12,9.2 9.6,7.8 9.6,5" />
    {/* Bottom */}
    <polygon points="12,14.8 14.4,16.2 14.4,19 12,20.4 9.6,19 9.6,16.2" />
    {/* Top-left */}
    <polygon points="7.2,6.4 9.6,7.8 9.6,10.6 7.2,12 4.8,10.6 4.8,7.8" />
    {/* Top-right */}
    <polygon points="16.8,6.4 19.2,7.8 19.2,10.6 16.8,12 14.4,10.6 14.4,7.8" />
    {/* Bottom-left */}
    <polygon points="7.2,12 9.6,13.4 9.6,16.2 7.2,17.6 4.8,16.2 4.8,13.4" />
    {/* Bottom-right */}
    <polygon points="16.8,12 19.2,13.4 19.2,16.2 16.8,17.6 14.4,16.2 14.4,13.4" />
  </svg>
);

const standards = [
  {
    number: "01",
    tag: "ALLOY CNC",
    title: "AISI 316L Micro-Milling",
    description:
      "High-tensile medical grade DIN 1.4404 stainless steel shafts are bored with single-pass sub-micron precision to guarantee perfectly parallel optical paths.",
    spec: "TOLERANCE ±0.002mm",
  },
  {
    number: "02",
    tag: "HIGH VACUUM",
    title: "Sapphire Vacuum Brazing",
    description:
      "Distal and proximal sapphire crystals are fused with molten gold-tin alloy under inert vacuum, forming a hermetic barrier impervious to autoclave steam.",
    spec: "TEMP: 850°C BRAZED",
  },
  {
    number: "03",
    tag: "ENDURANCE",
    title: "134°C Steam Cycle Stress",
    description:
      "Batch samples undergo 500+ uninterrupted pressurized autoclave cycles (prion cycle parameters) to confirm zero optical fogging or bond degradation.",
    spec: "4.0 BAR PRESSURE TEST",
  },
  {
    number: "04",
    tag: "CLEANROOM",
    title: "Laser UDI Barcoding",
    description:
      "Unique Device Identification (UDI) laser marks are etched on each telescope body for total hospital track-and-trace compliance under EU MDR 2017/745.",
    spec: "GS1 COMPLIANT",
  },
];

/**
 * Manufacturing Section
 *
 * 4-column grid on desktop (>=1036px), 2-column on tablet (768px-1035px),
 * 1-column on mobile, plus bottom ISO Class 7 Cleanroom banner.
 */
const Manufacturing = () => {
  return (
    <section
      id="manufacturing"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#141916] overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <Typography
            variant="eyebrow"
            color="primary-muted"
            className="tracking-wider uppercase"
          >
            GERMAN METALLURGICAL STANDARDS
          </Typography>
          <Typography variant="h2" color="white" className="leading-[1.35]">
            Precision Manufacturing &amp; Cleanroom Sterility Guarantee
          </Typography>
          <Typography
            variant="p"
            color="white"
            className="text-white/80 leading-[1.6]"
          >
            Each endoscope undergoes strict quality testing in ISO Class 7
            cleanrooms to ensure precision, durability and reliability.
            Laser-engraved serial numbers provide accurate identification and
            traceability throughout its lifecycle.
          </Typography>
        </div>

        {/* 4-Column Standards Grid (2 cols on tablet 768-1035px, 4 cols from 1036px) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 min-[2500px]:gap-8"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {standards.map((item) => (
            <div
              key={item.number}
              className="bg-[#19201B] border border-[#2A382E] rounded-[8px] min-[2500px]:rounded-[12px] p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-12 flex flex-col justify-between gap-5 min-[2500px]:gap-7"
            >
              <div className="space-y-3 min-[2500px]:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[1.25rem] sm:text-[1.375rem] lg:text-[1.5rem] 2k:text-[2.25rem] 4k:text-[3rem] font-bold text-[#9EF01A] font-mono leading-none">
                    {item.number}
                  </span>
                  <span className="font-primary text-[0.6875rem] min-[2500px]:text-[1rem] min-[3800px]:text-[1.375rem] font-medium tracking-wider uppercase text-[#64748B]">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-[1.125rem] sm:text-[1.25rem] min-[2500px]:text-[1.75rem] min-[3800px]:text-[2.375rem] font-bold text-[#F8FAFC]">
                  {item.title}
                </h3>

                <p className="text-[0.875rem] sm:text-[0.9375rem] min-[2500px]:text-[1.375rem] min-[3800px]:text-[1.875rem] leading-[1.6] text-white/75">
                  {item.description}
                </p>
              </div>

              <div className="border-t border-[#2A382E]/60 pt-3 min-[2500px]:pt-4 text-right">
                <span className="font-primary text-[0.75rem] min-[2500px]:text-[1.125rem] min-[3800px]:text-[1.5rem] font-medium tracking-wider text-[#94DE2D]">
                  {item.spec}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Cleanroom Certification Banner */}
        <div
          className="w-full bg-[#0A0D0B] border border-[#2A382E] rounded-[10px] 2k:rounded-[16px] p-4 sm:p-5 2k:p-8 4k:p-11 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <div className="flex items-start sm:items-center gap-4 2k:gap-6">
            <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 2k:w-[72px] 2k:h-[72px] 4k:w-24 4k:h-24 rounded-[6px] 2k:rounded-[10px] bg-[#19201B] border border-[#2A382E] flex items-center justify-center shrink-0">
              <CleanroomHexIcon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 2k:w-10 2k:h-10 4k:w-14 4k:h-14 text-[#9EF01A]" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-[1rem] sm:text-[1.0625rem] min-[2500px]:text-[1.5rem] min-[3800px]:text-[2rem] font-semibold text-[#F8FAFC]">
                Cleanroom ISO 14644-1 Class 7 Controlled Environment
              </h4>
              <p className="text-[0.8125rem] sm:text-[0.875rem] min-[2500px]:text-[1.25rem] min-[3800px]:text-[1.625rem] text-white/75">
                Assembled under positive air pressure with particulate counting
                below 352,000 particles per cubic meter.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <Button
              text="German Certified"
              href="#contact"
              variant="outline"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manufacturing;
