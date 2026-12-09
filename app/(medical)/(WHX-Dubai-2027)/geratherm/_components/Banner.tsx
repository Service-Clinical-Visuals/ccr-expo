"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function Banner() {
  return (
    <section id="home" className="w-full">
      <div
        id="banner-section"
        className="relative w-full h-[100svh] min-h-[420px] overflow-hidden bg-[#1a1a1a]"
        data-aos="fade-in"
        data-aos-duration="1000"
      >
        {/* Video background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <DynamicVideoPlayer type="banner" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        {/* Bottom shade for text legibility */}
        <div
          aria-hidden
          className="absolute inset-0 z-10 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none"
        />

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-end custom-container pb-12 sm:pb-16 xl:pb-[4.5vw]">
          <div data-aos="fade-up" data-aos-delay="200">
            <Eyebrow variant="light" className="mb-3 xl:mb-[0.9vw]">
              German Medical Technology
            </Eyebrow>
            <h1 className="banner-title font-head font-semibold text-white max-w-[20em] mb-8 xl:mb-[2.3vw]">
              Advancing Healthcare Through Innovative Medical Technology
            </h1>
            <Button href="#about">Explore More</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
