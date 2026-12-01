"use client";

import React from "react";
import { BadgeCheck } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import CursorGlow from "./CursorGlow";

const findings = [
  {
    title: "Enhanced Mucosal Vascular Differentiation",
    description:
      "High CRI spectral illumination exposes micro-capillary borders and early epithelial lesions.",
  },
  {
    title: "Distortion-Free Peripheral Geometry",
    description:
      "Advanced spherical lens arrays prevent fisheye barrel warping at the extreme outer edge of the 70° bladder view.",
  },
  {
    title: "Continuous Dynamic Flow Clearance",
    description:
      "Dual stopcock configuration evacuates blood clots and turbidity in under 4 seconds.",
  },
];

/**
 * ClinicalFootage Section
 *
 * Centered header + 16:9 `aspect-video` clinical video (`short-1`) paired with
 * Clinical Diagnostic Findings checklist card.
 */
const ClinicalFootage = () => {
  return (
    <section
      id="clinical-footage"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-[#0A0D0B] overflow-hidden relative"
    >
      <CursorGlow />

      <div className="custom-container relative z-10 flex flex-col gap-10 sm:gap-14 2k:gap-20">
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
            IN-VIVO THEATER CASE RECORDING
          </Typography>
          <Typography variant="h2" color="white" className="leading-[1.35]">
            Clinical Footage: High-Definition In-Vivo Cystoscopy &amp; Tissue
            Differentiation
          </Typography>
          <Typography
            variant="p"
            color="white"
            className="text-white/80 leading-[1.6]"
          >
            Experience high-definition in-vivo cystoscopy footage showcasing
            clear anatomical visualization and precise tissue differentiation to
            support improved surgical assessment and procedural understanding.
          </Typography>
        </div>

        {/* Two-Column Split (stacked up to 1300px) */}
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-8 xl:gap-10 2k:gap-14">
          {/* Left: Video Clip 01 (16:9 aspect-video) */}
          <div
            className="w-full min-[1301px]:w-[62%] aspect-video relative overflow-hidden rounded-[12px] 2k:rounded-[18px] shadow-2xl"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="absolute inset-0 w-full h-full aspect-video object-contain"
            />
          </div>

          {/* Right: Clinical Diagnostic Findings Card + CTA */}
          <div
            className="w-full min-[1301px]:w-[38%] flex flex-col gap-5 2k:gap-8"
            data-aos="fade-left"
          >
            <div className="bg-[#181D1A] border border-[#2A382E] rounded-[12px] min-[2500px]:rounded-[18px] p-5 sm:p-6 min-[2500px]:p-9 min-[3800px]:p-12 space-y-5 min-[2500px]:space-y-7">
              <h3 className="text-[1.25rem] sm:text-[1.375rem] min-[2500px]:text-[2rem] min-[3800px]:text-[2.625rem] font-bold text-[#F8FAFC]">
                Clinical Diagnostic Findings
              </h3>

              <div className="flex flex-col gap-4 min-[2500px]:gap-6">
                {findings.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 min-[2500px]:gap-5"
                  >
                    <BadgeCheck
                      className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 2k:w-9 2k:h-9 4k:w-12 4k:h-12 text-[#9EF01A] shrink-0 mt-0.5 2k:mt-1"
                      strokeWidth={2.2}
                    />
                    <div className="space-y-1">
                      <h4 className="text-[0.9375rem] sm:text-[1rem] min-[2500px]:text-[1.5rem] min-[3800px]:text-[2rem] font-semibold text-[#F8FAFC]">
                        {item.title}
                      </h4>
                      <p className="text-[0.8125rem] sm:text-[0.875rem] min-[2500px]:text-[1.25rem] min-[3800px]:text-[1.75rem] leading-[1.55] text-white/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#2A382E] pt-3.5 min-[2500px]:pt-5 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[0.6875rem] min-[2500px]:text-[1rem] min-[3800px]:text-[1.375rem] uppercase tracking-wider text-[#64748B]">
                    CASE SURGEON
                  </span>
                  <span className="block text-[0.875rem] min-[2500px]:text-[1.25rem] min-[3800px]:text-[1.625rem] font-medium text-[#F8FAFC]">
                    Prof. Dr. med. H. Weber
                  </span>
                </div>
                <span className="font-primary text-[0.75rem] min-[2500px]:text-[1.125rem] min-[3800px]:text-[1.5rem] font-semibold tracking-wider text-[#7EA30F] uppercase">
                  EURO-UROLOGY
                </span>
              </div>
            </div>

            <div>
              <Button text="Explore Product" href="#products" variant="outline" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicalFootage;
