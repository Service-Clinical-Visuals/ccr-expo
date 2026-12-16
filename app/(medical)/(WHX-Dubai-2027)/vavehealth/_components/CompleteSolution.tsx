"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const CompleteSolution = () => {
  return (
    <section
      id="complete-solution"
      className="w-full py-12 sm:py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-[#043855] overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Section Header */}
        <div
          className="text-center w-full max-w-full mx-auto space-y-2.5 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="white" className="tracking-tight">
            Your complete ultrasound solution. No compromises.
          </Typography>
          <Typography variant="p" color="white" className="text-white/90">
            Advanced features, total peace of mind, and seamless access—no
            compromises.
          </Typography>
        </div>

        {/* Video Clip 02 Container */}
        <div
          className="w-full max-w-full xl:max-w-[80%] mx-auto aspect-video relative overflow-hidden rounded-[20px] sm:rounded-[28px] min-[2500px]:rounded-[40px]"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <DynamicVideoPlayer
            type="short-2"
            className="absolute inset-0 w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default CompleteSolution;
