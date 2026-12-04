"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

/**
 * Experience360 Section
 *
 * Top #124379 header band overlapping into a centered 16:9 360° video card.
 */
const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full pt-12 sm:pt-16 pb-16 xl:pb-24 bg-white overflow-hidden relative"
    >
      {/* Top #124379 Background Band */}
      <div className="w-full h-[260px] sm:h-[290px] lg:h-[320px] min-[2500px]:h-[450px] min-[3800px]:h-[620px] bg-[#124379] absolute top-0 left-0 right-0 z-0" />

      <div className="custom-container relative z-10 flex flex-col items-center">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 text-white"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="white" className="capitalize leading-[1.4]">
            Explore Every Detail of the Fibre Optic Removable Laryngoscope
          </Typography>
          <Typography variant="p" color="white" className="text-white/90 leading-relaxed">
            Explore the advanced design of the Fibre Optic Removable
            Laryngoscope through a 360° view, showcasing its stainless steel
            blades, removable fibre optic illumination, and versatile handle
            configurations for reliable airway management.
          </Typography>
        </div>

        {/* 360 Video Player Container */}
        <div
          className="w-full lg:max-w-[82%] mx-auto aspect-video relative overflow-hidden rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] mt-8 sm:mt-10"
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
