"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-screen min-h-[100dvh] flex items-end overflow-hidden bg-white"
    >
      {/* Background Video Container (strictly no colour/gradient/dark overlays) */}
      <DynamicVideoPlayer
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
        type="banner"
      />

      {/* Hero Content: positioned 15% above the bottom of the screen */}
      <div className="custom-container relative z-10 pb-[15vh]">
        <div
          className="w-full max-w-full xl:max-w-[70%] text-left space-y-5 sm:space-y-6 2k:space-y-9 4k:space-y-12"
          data-aos="fade-up"
          data-aos-duration="900"
        >
          <Typography
            variant="h1"
            color="white"
            className="leading-[1.3] max-w-[540px] 2k:max-w-[820px] 4k:max-w-[1100px] drop-shadow-sm"
          >
            Medical technology with the promise of German quality.
          </Typography>

          <div>
            <Button text="Product Portal" href="#products" variant="primary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
