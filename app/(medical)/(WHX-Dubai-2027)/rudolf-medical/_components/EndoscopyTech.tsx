"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import CursorGlow from "./CursorGlow";

/**
 * EndoscopyTech Section
 *
 * Two-column split (stacked on mobile & tablet up to 1035px; side-by-side from 1036px)
 * pairing descriptive copy with a 16:9 `aspect-video` player (`short-2`).
 */
const EndoscopyTech = () => {
  return (
    <section
      id="endoscopy-tech"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#0A0D0B] overflow-hidden relative"
    >
      <CursorGlow />
      <div className="custom-container relative z-10">
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-8 min-[1301px]:gap-12 2k:gap-16 4k:gap-24">
          {/* Left Column: Text + CTA */}
          <div
            className="w-full min-[1301px]:w-[48%] flex flex-col gap-4 sm:gap-5 2k:gap-7"
            data-aos="fade-right"
          >
            <Typography
              variant="eyebrow"
              color="primary-muted"
              className="tracking-wider uppercase"
            >
              ADVANCED ENDOSCOPY TECHNOLOGY
            </Typography>

            <Typography variant="h2" color="white" className="leading-[1.35]">
              Precision Visualization for Advanced Urological Procedures
            </Typography>

            <Typography
              variant="p"
              color="white"
              className="text-white/85 leading-[1.6]"
            >
              Discover the advanced capabilities of RUDOLF Medical cystoscopes,
              designed to provide clear visualization and precise examination of
              the urinary tract. Engineered for reliable performance, they
              support healthcare professionals in diagnostic and therapeutic
              procedures.
            </Typography>

            <Typography
              variant="p"
              color="white"
              className="text-white/80 leading-[1.6]"
            >
              Designed with advanced optical technology, the cystoscope delivers
              high-definition visualization for clear and detailed examination
              of the urinary tract. Its precision-engineered construction
              supports accurate anatomical assessment, while reliable
              performance helps healthcare professionals carry out diagnostic
              and therapeutic procedures with greater confidence and efficiency.
            </Typography>

            <div className="pt-2">
              <Button text="Explore Product" href="#products" variant="outline" />
            </div>
          </div>

          {/* Right Column: 16:9 Video Player (`short-2`) */}
          <div className="w-full min-[1301px]:w-[52%]" data-aos="fade-left">
            <div className="w-full aspect-video relative overflow-hidden rounded-[12px] 2k:rounded-[18px] shadow-2xl">
              <DynamicVideoPlayer
                type="short-2"
                className="absolute inset-0 w-full h-full aspect-video object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EndoscopyTech;
