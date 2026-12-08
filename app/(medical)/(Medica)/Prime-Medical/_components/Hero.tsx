"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

/**
 * Hero Section - Prime Medical Solutions
 *
 * 1. Full-viewport height with responsive header clearance padding.
 * 2. Background Video: Uses `DynamicVideoPlayer` (`type="banner"`) with `object-cover`.
 * 3. No Overlay Colours: Keeps the hero video completely clean and unobstructed.
 * 4. Content Measure: Text block adheres to `w-full max-w-full xl:max-w-[70%]`.
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="w-full h-screen min-h-screen min-h-[100dvh] flex flex-col pt-[82px] sm:pt-[88px] md:pt-[94px] lg:pt-[98px] xl:pt-[100px] 2xl:pt-[102px] min-[2500px]:pt-[142px] min-[3800px]:pt-[215px] pb-3 sm:pb-4 lg:pb-5 min-[2500px]:pb-6 min-[3800px]:pb-10 bg-white overflow-hidden"
    >
      <div className="custom-container h-full flex flex-col">
        <div
          className="relative w-full h-full flex-1 rounded-[20px] min-[3800px]:rounded-[40px] overflow-hidden shadow-2xl flex flex-col justify-end p-6 sm:p-10 lg:p-14 min-[2500px]:p-20 min-[3800px]:p-28"
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          {/* Background Video (clean, no overlay colours) */}
          <DynamicVideoPlayer
            className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
            type="banner"
          />

          {/* Bottom-Left Headline */}
          <div
            className="relative z-10 w-full max-w-full xl:max-w-[70%] text-left pointer-events-auto pb-2 sm:pb-4 lg:pb-6 min-[2500px]:pb-10 min-[3800px]:pb-16"
            data-aos="fade-up"
            data-aos-delay="250"
          >
            <Typography
              variant="h1"
              color="white"
              className="leading-[1.5] drop-shadow-md w-full max-w-full min-[1036px]:max-w-[520px] min-[2500px]:max-w-[780px] min-[3800px]:max-w-[1040px]"
            >
              Dynamic mattresses for all care environments
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
