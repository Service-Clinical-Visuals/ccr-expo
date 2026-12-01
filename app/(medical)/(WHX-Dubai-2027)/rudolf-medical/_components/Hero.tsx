"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * Hero Section
 *
 * Full-viewport banner below the fixed header with clean, unobstructed
 * background video (no colour, dark, or gradient overlays).
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-screen min-h-[100dvh] flex flex-col justify-end bg-[#0A0D0B] overflow-hidden"
    >
      {/* Background Video using DynamicVideoPlayer — clean and unobstructed */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <DynamicVideoPlayer
          type="banner"
          audioFeature={true}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </div>

      {/* Bottom-Left Hero Content — positioned 15% above the bottom of the screen */}
      <div className="custom-container relative z-10 pb-[15vh]">
        <div
          className="w-full max-w-full xl:max-w-[65%] text-left space-y-3 sm:space-y-4 min-[2500px]:space-y-6 min-[3800px]:space-y-8"
          data-aos="fade-up"
        >
          <Typography
            variant="eyebrow"
            color="white"
            className="tracking-wider uppercase"
          >
            GERMAN MEDICAL TECHNOLOGY
          </Typography>

          <Typography
            variant="h1"
            color="white"
            className="leading-[1.28] w-full max-w-full xl:max-w-[85%]"
          >
            Precision in Every Instrument. Excellence in Every Procedure.
          </Typography>

          <div className="pt-2 sm:pt-3 min-[2500px]:pt-5 min-[3800px]:pt-7">
            <Button text="Discover More" href="#about" variant="outline" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
