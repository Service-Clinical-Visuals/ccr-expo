"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Eyebrow from "./Eyebrow";

export default function CardiacDiagnostics() {
  return (
    <section id="diagnostics" className="relative w-full bg-white py-16 sm:py-20 xl:py-[4vw]">
      {/* Teal gradient + waves: covers the text and the upper part of the video, white below */}
      <div aria-hidden className="getemed-bg-waves absolute inset-x-0 top-0 bottom-[22%] sm:bottom-[30%] lg:bottom-[28%]" />

      <div className="relative custom-container">
        <div className="text-center mx-auto mb-10 xl:mb-[2.7vw]" data-aos="fade-up">
          <Eyebrow variant="light" className="mb-3 xl:mb-4">
            Advanced Cardiac Diagnostics
          </Eyebrow>
          <h2 className="section-title font-head font-semibold text-white mb-3 xl:mb-4 max-w-[30em] mx-auto">
            Precision In Every Heartbeat, Confidence In Every Diagnosis
          </h2>
          <p className="section-text font-body text-white/95 max-w-[61em] mx-auto">
            GETEMED Delivers Advanced Holter ECG Recording And Analysis Solutions Designed To Support Accurate Cardiac
            Diagnostics. Combining Innovative Recording Devices With Intelligent AI-Powered Software, Its Cardiology
            Portfolio Helps Healthcare Professionals Monitor Heart Activity And Streamline Diagnostic Workflows.
          </p>
        </div>

        {/* section-text sets the em size, so the video is never narrower than the paragraph above it */}
        <div
          className="section-text relative w-full max-w-full lg:w-[max(80%,60em)] xl:w-[max(66%,60em)] mx-auto aspect-video rounded-[6px] overflow-hidden bg-white"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer type="360" className="absolute inset-0 w-full h-full object-contain" />
        </div>
      </div>
    </section>
  );
}
