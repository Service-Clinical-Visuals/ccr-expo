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
        className="relative w-full aspect-video min-h-[420px] overflow-hidden bg-black"
        data-aos="fade-in"
        data-aos-duration="1000"
      >
        {/* Video background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <DynamicVideoPlayer type="banner" className="absolute inset-0 w-full h-full aspect-video object-cover" />
        </div>

        {/* Bottom-left shade keeps the copy legible over bright frames */}
        <div
          aria-hidden
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-tr from-black/55 via-black/10 to-transparent"
        />

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-end items-start custom-container pb-14 sm:pb-16 xl:pb-[6.5vw]">
          <div data-aos="fade-up" data-aos-delay="100">
            <Eyebrow variant="light" className="mb-2 xl:mb-3">
              Advanced Medical Technology
            </Eyebrow>
          </div>
          <h1
            className="banner-title font-head font-semibold text-white max-w-full sm:max-w-[22em] mb-6 xl:mb-[1.8vw]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Innovative Solutions For Modern Surgery
          </h1>
          <div data-aos="fade-up" data-aos-delay="300">
            <Button href="#contact">Request Quote</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
