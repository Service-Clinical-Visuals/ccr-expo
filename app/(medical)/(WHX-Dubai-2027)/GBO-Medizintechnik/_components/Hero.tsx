"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * Hero Section
 *
 * - Full-bleed background video via `DynamicVideoPlayer` (`type="banner"`), kept 100% clean and
 *   unobstructed with NO overlay colours, gradients, or tinted layers.
 * - Top padding clears the fixed header across all breakpoints.
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-screen min-h-[100dvh] flex flex-col justify-end pb-[15vh] overflow-hidden bg-[#040B2B]"
    >
      {/* Background Video (No overlay colours) */}
      <DynamicVideoPlayer
        type="banner"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />

      {/* Foreground Content */}
      <div className="custom-container relative z-10">
        <div
          className="w-full max-w-full xl:max-w-[70%] text-left space-y-5 sm:space-y-6 min-[2500px]:space-y-9 min-[3800px]:space-y-12"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <Typography variant="h1" color="white" className="leading-tight">
            Medical Technology
            <br />
            “Made in Germany”
          </Typography>

          <div>
            <Button
              text="Learn More"
              href="#about"
              variant="primary"
              showIcon={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
