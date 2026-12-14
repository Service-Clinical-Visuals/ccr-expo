"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function CardiacMonitoring() {
  return (
    <section className="relative w-full py-16 sm:py-20 xl:py-[4vw] overflow-hidden">
      {/* Network pattern mirrored so it sits on the right, behind the text */}
      <div aria-hidden className="getemed-bg-network absolute inset-0 -scale-x-100" />

      <div className="relative custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[52%_1fr] xl:grid-cols-[57.4%_1fr] max-xl:portrait:grid-cols-1 gap-10 lg:gap-8 xl:gap-[1.9vw] items-center lg:landscape:items-stretch xl:items-stretch">
          {/* Video: when side by side it fills the row, so its height matches the text column */}
          <div className="relative w-full aspect-video lg:landscape:aspect-auto lg:landscape:h-full xl:aspect-auto xl:h-full rounded-[6px] overflow-hidden bg-white" data-aos="fade-right">
            <DynamicVideoPlayer type="short-1" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          {/* Text */}
          <div className="max-lg:max-w-[46em] max-xl:portrait:max-w-[46em]" data-aos="fade-left" data-aos-delay="150">
            <Eyebrow className="mb-3 xl:mb-4">Next-Generation Cardiac Monitoring</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-6">
              Smarter ECG Monitoring For More Confident Cardiac Care
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-4 xl:mb-5">
              Discover GETEMED&apos;s Advanced Cardiac Diagnostic Solutions, Combining Innovative Holter ECG Recorders
              And Intelligent Analysis Software. Designed For Clinical Efficiency And Patient Comfort, These
              Technologies Simplify Long-Term Heart Monitoring And Deliver Valuable Insights Into Cardiac Health.
            </p>
            <p className="section-text font-body text-[var(--body)] mb-8 xl:mb-10">
              Wireless Holter ECG Recorders Provide Comfortable, Uninterrupted Cardiac Monitoring For Up To Seven Days,
              Using Advanced Multi-Channel Technology To Capture Precise Cardiac Signals. AI-Powered Analysis Detects
              Cardiac Abnormalities And Improves Atrial Fibrillation Detection, While Intelligent Diagnostic Software
              Simplifies ECG Evaluation, Reporting, And Everyday Clinical Workflows.
            </p>
            <Button href="#products">View Product</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
