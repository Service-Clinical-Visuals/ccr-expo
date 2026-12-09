"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

/**
 * Hero Section
 *
 * ARCHITECTURAL REFERENCE (Inogen methodology):
 * - Full-viewport height (`w-full h-screen min-h-screen min-h-[100dvh]`) with responsive top padding
 *   accounting for the fixed header height across mobile, tablet (<=1035px), desktop (>=1036px), Ultra-wide, and 4K.
 * - Full-bleed `DynamicVideoPlayer` (`type="banner"`).
 * - STRICT RULE: No coloured, dark, gradient, or semi-transparent overlay layers over the hero video.
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="w-full h-screen min-h-screen min-h-[100dvh] flex flex-col overflow-hidden relative"
    >
      <div className="relative w-full h-full flex-1 overflow-hidden flex flex-col justify-end">
        {/* Background Video using DynamicVideoPlayer (Clean & Unobstructed — NO overlays) */}
        <DynamicVideoPlayer
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
          type="banner"
        />

        {/* Bottom-Left Headline Container (15% above bottom of screen) */}
        <div className="custom-container relative z-10 pb-[15vh]">
          <div
            className="w-full max-w-full min-[1036px]:max-w-[52%] xl:max-w-[40%]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <Typography
              variant="h1"
              color="white"
              className="leading-[1.43] tracking-[0.005em] !font-semibold drop-shadow-sm"
            >
              Advancing Surgery Through Medical Innovation &amp; Expertise.
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
