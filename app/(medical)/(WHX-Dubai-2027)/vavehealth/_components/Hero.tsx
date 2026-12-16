"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";

/**
 * Hero Section (following Inogen Hero viewport & flex-1 architecture)
 *
 * - Full-viewport height: `w-full h-screen min-h-screen min-h-[100dvh] flex flex-col`
 * - Responsive top padding offset (`pt-[94px]` to `min-[3800px]:pt-[265px]`) clears the floating header
 * - Inner card uses `h-full flex-1` inside `.custom-container h-full flex flex-col`
 * - Strictly NO overlay colours, gradients, or tinted layers over the hero video
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="w-full h-screen min-h-screen min-h-[100dvh] flex flex-col pt-[94px] sm:pt-[102px] md:pt-[108px] lg:pt-[116px] xl:pt-[120px] 2xl:pt-[124px] min-[2500px]:pt-[170px] min-[3800px]:pt-[265px] pb-3 sm:pb-4 lg:pb-5 min-[2500px]:pb-6 min-[3800px]:pb-10 bg-[#043855] overflow-hidden"
    >
      <div className="custom-container h-full flex flex-col">
        <div
          className="relative w-full h-full flex-1 rounded-[20px] sm:rounded-[32px] min-[2500px]:rounded-[44px] min-[3800px]:rounded-[60px] overflow-hidden shadow-2xl bg-[#0A192F]"
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          <DynamicVideoPlayer
            type="banner"
            audioFeature={true}
            className="absolute inset-0 w-full h-full object-cover lg:object-fill pointer-events-none z-0"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
