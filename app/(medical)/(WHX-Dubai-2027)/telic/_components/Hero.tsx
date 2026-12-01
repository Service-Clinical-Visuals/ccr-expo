"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[100dvh] flex items-end bg-white overflow-hidden"
    >
      {/* Clean, unobstructed Hero Video — no overlay colours */}
      <DynamicVideoPlayer
        type="banner"
        audioFeature={true}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />

      {/* Bottom-left Hero Content positioned 15% above bottom of screen */}
      <div className="custom-container relative z-10 pb-[15vh]">
        <div
          className="w-full max-w-full xl:max-w-[70%] text-left space-y-4 sm:space-y-5 2k:space-y-8 4k:space-y-12"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <Typography variant="h1" color="white" className="drop-shadow-sm">
            40 years of experience
          </Typography>

          <Typography
            variant="p"
            color="white"
            className="w-full max-w-full md:max-w-[80%] lg:max-w-[65%] xl:max-w-[613px] 2k:max-w-[920px] 4k:max-w-[1350px] leading-relaxed"
          >
            At Telic, we have been improving health and well-being for 40 years
            through medical devices, physiotherapy, and professional cosmetic
            treatments.
          </Typography>

          <div className="pt-2 sm:pt-4 2k:pt-6 4k:pt-10">
            <Button text="Explore Products" href="#divisions" />
          </div>
        </div>
      </div>
    </section>
  );
}
