"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * KaWe Hero Section
 *
 * - Full-viewport height (`h-screen min-h-screen min-h-[100dvh]`) across all screen sizes.
 * - Unobstructed background banner video with NO colour overlays.
 * - Content anchored bottom-left, positioned 15% above the bottom of the screen (`pb-[15dvh]`).
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-screen min-h-[100dvh] overflow-hidden flex items-end bg-[#0F172A]"
    >
      {/* Background Banner Video - Unobstructed, No Colour Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <DynamicVideoPlayer
          type="banner"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </div>

      {/* Bottom-Left Content (15% above bottom of screen) */}
      <div className="custom-container relative z-10 pb-[15vh] pb-[15dvh]">
        <div
          className="w-full max-w-full xl:max-w-[70%] space-y-3 sm:space-y-4 min-[2500px]:space-y-6"
          data-aos="fade-up"
        >
          <Typography variant="eyebrow" color="white" className="tracking-wider">
            OVER 130 YEARS OF EXPERTISE
          </Typography>

          <Typography variant="h1" color="white" className="leading-tight">
            Precision in Medical Diagnostics Since 1890
          </Typography>

          <div className="pt-2 sm:pt-3">
            <Button text="Explore More" href="#about" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
