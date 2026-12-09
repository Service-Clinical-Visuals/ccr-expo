"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

/**
 * Hero Section
 *
 * - Full-bleed banner video below the header using `DynamicVideoPlayer` (`type="banner"`).
 * - Strictly NO overlay colours, gradients, or tinted layers over the hero video.
 * - Bottom-left headline and description constrained cleanly inside `.custom-container`.
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-screen min-h-[100dvh] flex items-end overflow-hidden"
    >
      {/* Background Video using DynamicVideoPlayer — clean & unobstructed, no overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <DynamicVideoPlayer
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
          type="banner"
        />
      </div>

      {/* Bottom-Left Hero Content positioned 15% above bottom of screen */}
      <div className="custom-container relative z-10 pb-[15dvh]">
        <div
          className="w-full max-w-full min-[1036px]:max-w-[65%] xl:max-w-[45%] space-y-4 min-[2500px]:space-y-6 min-[3800px]:space-y-8"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <Typography variant="h1" color="white">
            Precision in Every Instrument.
            <br />
            Trusted Worldwide.
          </Typography>

          <Typography variant="p" color="white" className="text-white">
            For over 35 years, Nopa Instruments has delivered high-quality medical
            instruments to customers in over 120 countries worldwide.
          </Typography>
        </div>
      </div>
    </section>
  );
};

export default Hero;
