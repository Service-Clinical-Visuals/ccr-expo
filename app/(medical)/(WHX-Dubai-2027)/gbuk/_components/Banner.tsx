"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";

export default function Banner() {
  return (
    <section id="home" className="w-full">
      <div
        id="banner-section"
        className="relative w-full h-[100svh] min-h-[420px] overflow-hidden bg-[var(--banner)]"
        data-aos="fade-in"
        data-aos-duration="1000"
      >
        {/* Video background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <DynamicVideoPlayer type="banner" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-end custom-container pb-12 sm:pb-16 xl:pb-[9%]">
          <h1
            className="banner-title font-head font-semibold text-white max-w-full sm:max-w-[22em]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Improving Healthcare Through Advanced &amp; Reliable Medical Technology Solutions.
          </h1>
        </div>
      </div>
    </section>
  );
}
