"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function StentPerformance() {
  return (
    <section className="w-full bg-[var(--dark)] py-16 sm:py-20 xl:py-[5.2vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[52%_1fr] xl:grid-cols-[57.4%_1fr] max-xl:portrait:grid-cols-1 gap-10 lg:gap-8 xl:gap-[1.4vw] items-center">
          {/* Video */}
          <div className="relative w-full aspect-video rounded-[6px] overflow-hidden bg-black" data-aos="fade-right">
            <DynamicVideoPlayer type="short-2" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          {/* Text */}
          <div className="max-lg:max-w-[46em] max-xl:portrait:max-w-[46em]" data-aos="fade-left" data-aos-delay="150">
            <Eyebrow variant="light" className="mb-4 xl:mb-5">
              Precision-Engineered Ureteral Care
            </Eyebrow>
            <h2 className="section-title font-head font-semibold text-white mb-4 xl:mb-5">
              Designed for Drainage with Dependable Silicone Stent Performance
            </h2>
            <p className="section-text font-body text-white/90 mb-8 xl:mb-10">
              GBUK&apos;s Long-Term Ureteral Double J Stent provides a specialised solution for extended urinary
              drainage, combining flexible silicone construction with radiopaque visibility. Designed to minimise
              encrustation risks, it offers multiple configurations to accommodate different clinical needs and
              procedural preferences. Designed for long-term ureteral drainage up to 360 days, featuring biocompatible
              silicone, radiopaque visibility, and multiple sizes, multiloop designs and hydrophilic options for
              enhanced clinical flexibility.
            </p>
            <Button href="#products" variant="light">
              Explore Product Specifications
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
