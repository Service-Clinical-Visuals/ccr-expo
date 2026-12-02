"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[100dvh] flex flex-col justify-end pb-[15vh] overflow-hidden bg-black"
    >
      {/* Background Video: Full screen, clean and unobstructed, no colour overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <DynamicVideoPlayer
          type="banner"
          audioFeature={true}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
        />
      </div>

      {/* Hero Content: 15% above bottom of the screen */}
      <div className="custom-container relative z-10">
        <div
          className="w-full max-w-full xl:max-w-[70%] space-y-5 sm:space-y-6 min-[2500px]:space-y-8 min-[3800px]:space-y-12"
          data-aos="fade-up"
          data-aos-duration="900"
        >
          <Typography
            variant="h1"
            color="white"
            className="w-full max-w-full md:max-w-[65%] xl:max-w-[55%] drop-shadow-sm"
          >
            Welcome To Elcon Medical Instruments
          </Typography>

          <div>
            <Button text="About Our Products" href="#products" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
