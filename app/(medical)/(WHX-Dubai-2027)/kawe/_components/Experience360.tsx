"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const inspectionSpecs = [
  {
    step: "01 · LIGHT TRANSMISSION",
    title: "5,500+ Fiber Bundle",
    description:
      "Flush-sealed glass fiber core prevents fluid ingress and maintains 12,000 lux illumination after many autoclave cycles.",
  },
  {
    step: "02 · ERGONOMICS",
    title: "Knurled Stainless Grip",
    description:
      "Precision-machined matte stainless steel grip ensures secure control with wet or double-gloved hands.",
  },
  {
    step: "03 · STANDARDIZATION",
    title: "ISO 7376 Green-Ring Lock",
    description:
      "Click-lock ball-bearing engagement compatible with all standard green-ring Macintosh and Miller blades.",
  },
];

/**
 * KaWe 360° Interactive Hardware Inspection Section
 *
 * - Dark navy surface (#0F172A) with split header row and 65/35 video + spec cards layout.
 * - Stacked layout stays active up to 1300px; desktop split starts at `min-[1301px]`.
 */
const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 bg-[#0F172A] text-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Top Split Header Row */}
        <div
          className="flex flex-col min-[1301px]:flex-row min-[1301px]:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full max-w-full xl:max-w-[60%]">
            <Typography variant="eyebrow" color="accent">
              360° INTERACTIVE HARDWARE INSPECTION
            </Typography>
            <Typography variant="h2" color="light" className="leading-tight">
              Fibre Optic Laryngoscope — Every Angle Verified
            </Typography>
          </div>

          <Typography
            variant="p"
            color="white"
            className="w-full min-[1301px]:max-w-[38%] leading-[1.75] text-white/90"
          >
            Select an inspection angle or scrub the 360° turntable to examine
            the Macintosh blade geometry, sealed light guide, and knurled grip.
          </Typography>
        </div>

        {/* Two-Column Content: 360° Video + Spec Cards */}
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-8 xl:gap-10 min-[2500px]:gap-14">
          {/* Left: 360° Video Player */}
          <div
            className="w-full min-[1301px]:w-[65%] aspect-video relative overflow-hidden rounded-[5px] min-[2500px]:rounded-[8px]"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="360"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

          {/* Right: 3 Spec Cards + CTA */}
          <div
            className="w-full min-[1301px]:w-[35%] flex flex-col justify-between gap-4 min-[2500px]:gap-6"
            data-aos="fade-left"
          >
            <div className="flex flex-col gap-4 min-[2500px]:gap-6">
              {inspectionSpecs.map((spec) => (
                <div
                  key={spec.step}
                  className="bg-[#1E293B] border border-[#707881] rounded-[12px] min-[2500px]:rounded-[16px] p-4 sm:p-5 min-[2500px]:p-6 min-[3800px]:p-8 flex flex-col gap-1.5 min-[2500px]:gap-2.5"
                >
                  <p className="text-[#94CCFF] font-medium tracking-wide uppercase">
                    {spec.step}
                  </p>
                  <h3 className="text-[#F8FAFC] font-semibold leading-snug">
                    {spec.title}
                  </h3>
                  <p className="text-white/90 leading-[1.65]">
                    {spec.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button text="Explore Product" href="#products" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience360;
