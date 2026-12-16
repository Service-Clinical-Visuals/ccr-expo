"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";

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
        <div className="relative z-20 h-full flex flex-col justify-end custom-container pb-12 xl:pb-[6.8vw]">
          <h1
            className="banner-title font-head font-extrabold text-white mb-6 xl:mb-[1.3vw] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Precision Surgical Instruments for <br className="hidden sm:block" />
            Quality Medical Excellence Worldwide.
          </h1>
          <div data-aos="fade-up" data-aos-delay="300">
            <Button href="#products" size="md" shape="pill">
              Explore Product
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
