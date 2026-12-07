"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function EndourologySolutions() {
  return (
    <section id="events" className="w-full bg-[var(--dark)] py-16 sm:py-20 xl:py-[5.2vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_52%] xl:grid-cols-[1fr_57.4%] max-xl:portrait:grid-cols-1 gap-10 lg:gap-8 xl:gap-[2.9vw] items-center">
          {/* Text */}
          <div className="order-2 lg:order-1 max-lg:max-w-[46em] max-xl:portrait:max-w-[46em]" data-aos="fade-right">
            <Eyebrow variant="light" className="mb-4 xl:mb-5">
              Advanced Endourology Solutions
            </Eyebrow>
            <h2 className="section-title font-head font-semibold text-white mb-4 xl:mb-5">
              Long-Term Ureteral Drainage with Silicone Technology
            </h2>
            <p className="section-text font-body text-white/90 mb-8 xl:mb-10">
              Designed for extended urinary drainage, GBUK&apos;s Long-Term Double J Stent combines biocompatible
              silicone construction with flexible design to support reliable clinical performance. Offering multiple
              configurations and optional hydrophilic coating, it provides healthcare professionals with versatile
              solutions for long-term ureteral management.
            </p>
            <Button href="#products" variant="light">
              Explore Product Specifications
            </Button>
          </div>

          {/* Video */}
          <div
            className="order-1 lg:order-2 max-xl:portrait:order-1 relative w-full aspect-video rounded-[6px] overflow-hidden bg-black"
            data-aos="fade-left"
            data-aos-delay="150"
          >
            <DynamicVideoPlayer type="short-1" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
