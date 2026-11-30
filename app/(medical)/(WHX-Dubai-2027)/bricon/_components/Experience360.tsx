"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 bg-[#841C66] overflow-hidden relative text-white"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Section Header: Centered with xl:max-w-[70%] */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5 min-[3800px]:space-y-7"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="white" className="tracking-tight">
            Explore INION BioRestore™
          </Typography>
          <Typography
            variant="p"
            color="white"
            className="text-white/90 leading-relaxed"
          >
            Discover the structure and functionality of INION BioRestore™, a synthetic bone replacement material designed to support bone regeneration. Explore its unique porous structure and bioactive properties through an interactive 360° product experience for a closer look at its innovative design and advanced medical technology in modern surgical applications and clinical practice worldwide.
          </Typography>
        </div>

        {/* 360° Video Player Container: 16:9 aspect-video */}
        <div
          className="w-full lg:max-w-[70%] mx-auto aspect-video relative overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] border border-white/15 mt-10 sm:mt-12 min-[2500px]:mt-16 min-[3800px]:mt-24 bg-black/20"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer
            type="360"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Experience360;
