"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

/**
 * Visualization360 Section
 *
 * ARCHITECTURAL REFERENCE:
 * - Split background: Top band in primary green (`#4CA42F`), bottom band in `#F4F4F4]/60`
 *   so the 360° video card cleanly bridges both bands.
 * - Section header constrained to `w-full max-w-full xl:max-w-[70%] mx-auto`.
 * - 360° video container uses `aspect-video` (16:9) with `w-full lg:max-w-[80%] xl:max-w-[75%] mx-auto`.
 */
const Visualization360 = () => {
  return (
    <section
      id="visualization-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 relative overflow-hidden bg-[#F4F4F4]/60"
    >
      {/* Top Green Background Band */}
      <div className="absolute top-0 left-0 right-0 h-[58%] sm:h-[60%] bg-[#4CA42F] z-0" />

      <div className="custom-container relative z-10 flex flex-col items-center gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto flex flex-col items-center gap-4 min-[2500px]:gap-6"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center gap-2.5 min-[2500px]:gap-4 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-full bg-white/10 border border-white/25">
            <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-white shrink-0" />
            <span className="font-semibold uppercase tracking-[0.3px] text-white">
              Visualization Technology
            </span>
          </div>

          <Typography
            variant="h2"
            color="white"
            className="leading-[1.42] tracking-[0.005em]"
          >
            Precision Imaging for Clearer, More Confident Surgical Procedures
          </Typography>

          <Typography
            variant="p"
            color="white"
            className="text-white/95 leading-[1.5] tracking-[0.005em]"
          >
            WISAP provides advanced visualization systems for laparoscopy and hysteroscopy, combining Full HD and 4K cameras, LED illumination and high-performance endoscopes for clear imaging, surgical precision and efficient clinical workflows.
          </Typography>
        </div>

        {/* 360° Video Player Container */}
        <div
          className="w-full min-[1036px]:max-w-[82%] xl:max-w-[75%] mx-auto aspect-video relative overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[44px] min-[3800px]:rounded-[60px]"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer
            type="360"
            className="absolute inset-0 w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Visualization360;
