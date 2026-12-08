"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * Experience360 Section - Prime Medical Solutions
 *
 * 1. Split Background: Top dark band (`#474747`) behind header & upper half of video, white below.
 * 2. Header Row: Title & description (`xl:max-w-[70%]`) on left, white CTA button on right.
 * 3. 360° Video Container: Centered 16:9 `aspect-video` container with `DynamicVideoPlayer` (`type="360"`).
 */
const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white relative overflow-hidden"
    >
      {/* Top Dark Band matching Figma */}
      <div className="absolute top-0 left-0 right-0 h-[320px] sm:h-[360px] min-[1036px]:h-[380px] min-[2500px]:h-[520px] min-[3800px]:h-[680px] bg-[#474747] bg-[url('/medical/Prime%20Medical/bg_grey.webp')] bg-cover bg-center bg-no-repeat pointer-events-none z-0" />

      <div className="custom-container relative z-10 flex flex-col gap-8 sm:gap-10 min-[2500px]:gap-14">
        {/* Top Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full max-w-full xl:max-w-[70%]">
            <Typography variant="h2" color="white" className="capitalize">
              Explore BariCell IV B In 360°
            </Typography>
            <Typography variant="p" color="white" className="text-white/90">
              Discover the advanced design and engineering of the BariCell IV B system through an interactive 360° view. Explore its specialised mattress construction and features designed for effective pressure redistribution and intensive patient care.
            </Typography>
          </div>

          <div className="shrink-0 self-start min-[1036px]:self-center">
            <Button
              text="View in 360°"
              href="#experience-360"
              variant="white"
              showIcon={true}
            />
          </div>
        </div>

        {/* Subtle Divider */}
        <div className="w-full h-px bg-white/25" />

        {/* 360° Video Player Container */}
        <div
          className="w-full xl:max-w-[70%] mx-auto aspect-video relative overflow-hidden rounded-[20px] min-[3800px]:rounded-[40px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] bg-black/5"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer
            type="360"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Experience360;
