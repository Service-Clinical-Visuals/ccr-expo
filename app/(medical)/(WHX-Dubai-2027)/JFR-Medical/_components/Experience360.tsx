"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F4F4F4] overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-20">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <div className="flex items-center justify-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
            <span className="w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full bg-[#D82528] shrink-0" />
            <Typography variant="eyebrow" color="dark">
              EXPLORE THE TECHNOLOGY
            </Typography>
          </div>

          <Typography variant="h2" color="dark" className="leading-snug">
            Every Detail Designed for Better Respiratory Support.
          </Typography>

          <Typography
            variant="p"
            color="secondary"
            className="leading-relaxed text-black/90"
          >
            Experience the JETNOVA V Series from every angle through an
            immersive 360-degree product exploration. Discover its thoughtfully
            designed structure, intuitive touchscreen interface, advanced
            connectivity features , bringing together innovative technology,
            ease of operation and reliable respiratory support in one
            sophisticated device.
          </Typography>
        </div>

        {/* 360 Degree Video Container (16:9 aspect-video) */}
        <div
          className="w-full lg:max-w-[82%] xl:max-w-[75%] mx-auto aspect-video relative overflow-hidden group cursor-pointer"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer
            type="360"
            className="absolute inset-0 w-full h-full object-contain"
          />

          {/* Hover Indicator */}
          <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="w-12 h-12 sm:w-14 sm:h-14 min-[2500px]:w-20 min-[2500px]:h-20 min-[3800px]:w-28 min-[3800px]:h-28 bg-[#D82528] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
              <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-14 min-[3800px]:h-14 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience360;
