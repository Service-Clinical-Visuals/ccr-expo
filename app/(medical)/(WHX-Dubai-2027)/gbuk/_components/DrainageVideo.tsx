"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Eyebrow from "./Eyebrow";

export default function DrainageVideo() {
  return (
    <section className="gbuk-bg-waves w-full py-14 sm:py-16 xl:py-[3.9vw]">
      <div className="custom-container">
        <div className="text-center mx-auto mb-8 xl:mb-[1.6vw]" data-aos="fade-up">
          <Eyebrow variant="filled" className="mb-4 xl:mb-5">
            Long-Term Ureteral Drainage
          </Eyebrow>
          {/* em widths keep the design's 2-line breaks at every font scale */}
          <h2 className="section-title font-head font-semibold text-white mb-3 xl:mb-4 max-w-[20em] mx-auto">
            Reliable Drainage Support with Advanced Silicone Double J Stent Technology
          </h2>
          <p className="section-text font-body text-white/90 max-w-[53em] mx-auto">
            GBUK&apos;s Ureteral Double J Stent Long Term is designed to provide reliable ureteral drainage for up to
            360 days. Manufactured from biocompatible silicone, it combines flexibility, radiopacity &amp; reduced
            encrustation.
          </p>
        </div>

        {/* section-text sets the em size, so the video is never narrower than the 53em paragraph above it */}
        <div
          className="section-text relative w-full max-w-full lg:w-[max(80%,53em)] xl:w-[max(66%,53em)] mx-auto aspect-video rounded-[6px] overflow-hidden bg-white"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer type="360" className="absolute inset-0 w-full h-full object-contain" />
        </div>
      </div>
    </section>
  );
}
