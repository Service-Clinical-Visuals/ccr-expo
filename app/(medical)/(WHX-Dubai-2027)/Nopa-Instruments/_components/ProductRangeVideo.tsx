"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

/**
 * ProductRangeVideo Section (Video 01)
 *
 * - Upper half dark charcoal (`#373737`) with `bg2.webp` hexagon pattern; lower half light gray (`#F5F5F5`).
 * - Centered header with flanking red horizontal lines (`#D20202`).
 * - Overlapping `aspect-video` (16:9) `DynamicVideoPlayer` (`type="short-1"`) constrained to `xl:max-w-[70%]`.
 */
const ProductRangeVideo = () => {
  return (
    <section
      id="product-range"
      className="relative w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F5F5F5] overflow-hidden"
    >
      {/* Top Dark Band with Hexagon Wave Background */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[52%] bg-[#373737] bg-[url('/medical/Nopa%20Instruments/bg2.webp')] bg-cover bg-center bg-no-repeat z-0"
      />

      <div className="custom-container relative z-10 flex flex-col items-center">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          {/* Eyebrow with flanking red lines */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 min-[2500px]:gap-6">
            <span className="w-10 sm:w-[54px] min-[2500px]:w-20 h-[3px] min-[2500px]:h-[4px] bg-[#D20202]" />
            <Typography
              variant="h4"
              color="white"
              className="uppercase tracking-wide"
            >
              OUR PRODUCT RANGE
            </Typography>
            <span className="w-10 sm:w-[54px] min-[2500px]:w-20 h-[3px] min-[2500px]:h-[4px] bg-[#D20202]" />
          </div>

          <Typography variant="h2" color="white">
            Designed for Precision in General Surgery
          </Typography>

          <Typography variant="p" color="white" className="text-white/90">
            Explore our comprehensive collection of general surgical instruments,
            including clamps, forceps, scissors, scalpels and needle holders. Each
            instrument is designed to support precision, reliability and efficiency in
            surgical practice.
          </Typography>
        </div>

        {/* Overlapping 16:9 Video Player (no borders, no cropping) */}
        <div
          className="w-full lg:max-w-[75%] xl:max-w-[70%] mx-auto aspect-video relative overflow-hidden rounded-[6px] min-[2500px]:rounded-[12px] shadow-2xl mt-10 sm:mt-14 min-[2500px]:mt-20"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer
            type="short-1"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default ProductRangeVideo;
