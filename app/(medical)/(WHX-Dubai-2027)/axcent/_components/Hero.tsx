"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[100dvh] min-h-[540px] flex items-end overflow-hidden bg-[#0E171D]"
    >
      {/* Unobstructed Background Video (no colour or gradient overlay) */}
      <DynamicVideoPlayer
        type="banner"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />

      {/* Hero Content: Positioned 15% above the bottom of the screen */}
      <div className="custom-container relative z-10 pb-[15vh] pb-[15dvh]">
        <div
          className="w-full max-w-full xl:max-w-[70%] space-y-5 sm:space-y-6 2k:space-y-8 4k:space-y-12"
          data-aos="fade-up"
        >
          <Typography
            variant="h1"
            color="white"
            className="w-full max-w-full xl:max-w-[75%] drop-shadow-sm"
          >
            Advanced Medical Technology. Designed for Better Patient Care.
          </Typography>

          <div>
            <Button
              text="Explore More"
              href="#products"
              variant="primary"
              showIcon={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
