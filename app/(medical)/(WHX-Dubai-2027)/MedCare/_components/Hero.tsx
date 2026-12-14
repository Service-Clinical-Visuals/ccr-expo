"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import SectionBadge from "./SectionBadge";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-screen min-h-[100dvh] flex items-end overflow-hidden bg-black"
    >
      {/* Clean, unobstructed Background Video (no overlay colors) */}
      <DynamicVideoPlayer
        type="banner"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />

      {/* Hero Content: positioned 15% above the bottom of the screen */}
      <div className="custom-container relative z-10 pb-[15vh] pb-[15dvh]">
        <div
          className="w-full max-w-full xl:max-w-[70%] space-y-4 sm:space-y-5 uw:space-y-7 fk:space-y-10"
          data-aos="fade-up"
        >
          <SectionBadge label="ADVANCED MEDICAL TECHNOLOGY" theme="light" />

          <Typography
            variant="h1"
            color="white"
            className="leading-[1.28] tracking-tight"
          >
            Precision in Every Implant.
            <br />
            Confidence in Every Procedure.
          </Typography>

          <div className="pt-1">
            <Button text="Explore More" href="#about" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
