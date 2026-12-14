"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const POINTS = [
  "Wireless ECG Recorders Provide Continuous Cardiac Monitoring With Lightweight, Patient-Friendly Designs For Everyday Comfort.",
  "Advanced Recording Technology Captures Precise Three-Channel ECG Signals For Comprehensive Cardiac Assessments.",
];

export default function EcgTechnology() {
  return (
    <section className="getemed-bg-network relative w-full py-16 sm:py-20 xl:py-[4vw] overflow-hidden">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_52%] xl:grid-cols-[1fr_57.4%] max-xl:portrait:grid-cols-1 gap-10 lg:gap-8 xl:gap-[1.9vw] items-center lg:landscape:items-stretch xl:items-stretch">
          {/* Text */}
          <div
            className="order-2 lg:order-1 max-xl:portrait:order-2 max-lg:max-w-[46em] max-xl:portrait:max-w-[46em]"
            data-aos="fade-right"
          >
            <Eyebrow className="mb-3 xl:mb-4">Intelligent ECG Technology</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-6">
              Redefining Long-Term Heart Monitoring With Precision And Innovation
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-4 xl:mb-5">
              GETEMED Combines Advanced Holter ECG Recorders With Intelligent Diagnostic Software To Simplify Cardiac
              Monitoring. Its Integrated Solutions Capture Detailed Heart Activity, Automate ECG Analysis And Help
              Healthcare Professionals Make Informed Diagnostic Decisions.
            </p>
            <ul className="section-text font-body text-[var(--body)] list-disc pl-[1.5em] flex flex-col gap-[0.8em] mb-8 xl:mb-10">
              {POINTS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Button href="#products">See Product Details</Button>
          </div>

          {/* Video: when side by side it fills the row, so its height matches the text column */}
          <div
            className="order-1 lg:order-2 max-xl:portrait:order-1 relative w-full aspect-video lg:landscape:aspect-auto lg:landscape:h-full xl:aspect-auto xl:h-full rounded-[6px] overflow-hidden bg-white"
            data-aos="fade-left"
            data-aos-delay="150"
          >
            <DynamicVideoPlayer type="short-2" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
