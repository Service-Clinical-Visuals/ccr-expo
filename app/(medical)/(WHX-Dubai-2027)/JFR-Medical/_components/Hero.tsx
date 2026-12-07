"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-screen min-h-[100dvh] flex flex-col justify-end pb-[15vh] bg-black overflow-hidden"
    >
      {/* Background Video: Clean and unobstructed with zero colour/gradient overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <DynamicVideoPlayer
          type="banner"
          audioFeature={true}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
        />
      </div>

      {/* Bottom-Left Hero Content */}
      <div className="custom-container relative z-10">
        <div
          className="w-full max-w-full xl:max-w-[70%] space-y-3 sm:space-y-4 min-[2500px]:space-y-6 min-[3800px]:space-y-8 text-left"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
            <span className="w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full bg-[#D82528] shrink-0" />
            <Typography variant="eyebrow" color="white" className="tracking-wider">
              ADVANCED RESPIRATORY CARE TECHNOLOGY
            </Typography>
          </div>

          <Typography variant="h1" color="white" className="leading-tight">
            Breathing Innovation. Improving Lives.
          </Typography>

          <div className="pt-2 min-[2500px]:pt-4 min-[3800px]:pt-6">
            <Button text="Explore More" href="#about" variant="primary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
