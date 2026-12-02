"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import SectionBadge from "./SectionBadge";

const InnovationVideo = () => {
  return (
    <section
      id="innovation"
      className="w-full bg-[var(--color-surface)] overflow-hidden pb-16 xl:pb-24 2k:pb-32 4k:pb-44"
    >
      {/* Top Deep-Blue Wave Banner */}
      <div className="w-full bg-[#0C3E6B] bg-[url('/medical/dewimed/bg.webp')] bg-cover bg-center bg-no-repeat pt-14 sm:pt-16 xl:pt-20 2k:pt-28 pb-36 sm:pb-48 lg:pb-56 2k:pb-72 4k:pb-96 text-white">
        <div className="custom-container flex flex-col items-center">
          <div
            className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 sm:space-y-4 2k:space-y-6"
            data-aos="fade-up"
          >
            <SectionBadge text="INNOVATION & TECHNOLOGY" variant="light" />

            <Typography variant="h2" color="white" className="leading-snug">
              Future-oriented medical technology
            </Typography>

            <Typography variant="p" color="white" className="text-white/90 leading-relaxed">
              DEWIMED advances arthroscopic technology through continuous innovation, sustainable manufacturing, and user-friendly solutions for the surgical needs of tomorrow.
            </Typography>
          </div>
        </div>
      </div>

      {/* Overlapping 16:9 Video Player */}
      <div className="custom-container -mt-28 sm:-mt-36 lg:-mt-44 2k:-mt-60 4k:-mt-80">
        <div
          className="w-full lg:max-w-[70%] mx-auto aspect-video relative overflow-hidden rounded-[6px]"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer
            type="short-1"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default InnovationVideo;
