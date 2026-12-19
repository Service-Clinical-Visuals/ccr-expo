"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";

export default function Banner() {
  return (
    <section id="home" className="w-full">
      <div
        id="banner-section"
        className="relative w-full h-[100svh] min-h-[440px] overflow-hidden bg-[var(--banner)]"
        data-aos="fade-in"
        data-aos-duration="1000"
      >
        {/* Video background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <DynamicVideoPlayer type="banner" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        {/* Keeps the headline readable over any frame */}
        <div
          aria-hidden
          className="absolute inset-0 z-10 bg-gradient-to-t from-black/45 via-black/10 to-transparent md:bg-gradient-to-r md:from-black/40 md:via-black/5"
        />

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-end custom-container pb-14 sm:pb-20 xl:pb-[10.5vw]">
          <h1
            className="banner-title font-head font-semibold text-white max-w-[15em] mb-6 xl:mb-[1.6vw] [text-shadow:0_1px_12px_rgba(0,0,0,0.3)]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Experts in the medical and consumer health products since 1995
          </h1>
          <div data-aos="fade-up" data-aos-delay="300">
            <Button href="#products" variant="light">
              Explore Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
