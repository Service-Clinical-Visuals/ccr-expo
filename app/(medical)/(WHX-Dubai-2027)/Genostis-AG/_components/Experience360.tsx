"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

/**
 * Experience360 Section
 *
 * Slate-blue (#688391) upper backdrop with diagonal bottom edge, split header row,
 * 16:9 `aspect-video` 360° video container, and bottom-center circular crimson CTA.
 */
const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-14 sm:py-16 xl:py-20 min-[2500px]:py-28 min-[3800px]:py-36 bg-white overflow-hidden relative"
    >
      {/* Slate-blue background with diagonal bottom edge (bottom-left up to mid-right) */}
      <div
        className="absolute inset-x-0 top-0 h-[84%] bg-[#688391] pointer-events-none z-0"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 42%, 0 100%)",
        }}
      />

      <div className="custom-container relative z-10 flex flex-col gap-8 sm:gap-10 min-[2500px]:gap-14 min-[3800px]:gap-20">
        {/* Top Header Row — follows .custom-container */}
        <div
          className="w-full flex flex-col min-[1036px]:flex-row min-[1036px]:items-center justify-between gap-4 sm:gap-6"
          data-aos="fade-up"
        >
          <div className="w-full min-[1036px]:max-w-[38%]">
            <Typography variant="h2" color="white" className="leading-[1.5]">
              Precision in Every Angle, Every Detail, Always
            </Typography>
          </div>

          <div className="w-full min-[1036px]:max-w-[55%]">
            <Typography
              variant="p"
              color="white"
              className="text-white/95 min-[1036px]:text-right leading-[1.65]"
            >
              Explore Genostis&apos; advanced osteosynthesis implant systems
              through an immersive 360° experience. Discover the precision,
              engineering, and innovative technology behind our comprehensive
              portfolio, designed to support reliable fracture fixation and
              diverse surgical needs.
            </Typography>
          </div>
        </div>

        {/* 360° Video Player + Overlapping Circular Arrow CTA */}
        <div
          className="w-full lg:max-w-[85%] mx-auto relative pb-10 sm:pb-12 min-[2500px]:pb-16 min-[3800px]:pb-22"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <div className="w-full aspect-video relative overflow-hidden rounded-[20px] min-[2500px]:rounded-[30px] min-[3800px]:rounded-[40px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] bg-[#1E272B]">
            <DynamicVideoPlayer
              type="360"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <Link
            href="#portfolio"
            aria-label="Explore 360° Experience"
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-20 h-20 sm:w-24 sm:h-24 min-[2500px]:w-32 min-[2500px]:h-32 min-[3800px]:w-44 min-[3800px]:h-44 rounded-full bg-[#9F0215] text-white border-[6px] sm:border-[7px] min-[2500px]:border-[10px] border-white shadow-lg flex items-center justify-center overflow-hidden group/btn z-20"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#688391] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out pointer-events-none"
            />
            <ArrowUpRight
              className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 min-[2500px]:w-16 min-[2500px]:h-16 min-[3800px]:w-22 min-[3800px]:h-22"
              strokeWidth={2.25}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Experience360;
