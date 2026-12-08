"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-screen min-h-[100dvh] overflow-hidden bg-[#000642]"
    >
      {/* Clean unobstructed background video — no coloured or tinted overlay */}
      <DynamicVideoPlayer
        type="banner"
        audioFeature={true}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />

      {/* Bottom-left Hero Headline positioned 15% above the bottom of the screen */}
      <div className="relative z-10 h-full flex items-end pb-[15vh] pointer-events-none">
        <div className="custom-container">
          <div
            className="w-full max-w-full lg:max-w-[45%] xl:max-w-[38%]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <Typography
              variant="h1"
              color="white"
              className="drop-shadow-md leading-tight"
            >
              Medical technology at the service of everyone.
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
