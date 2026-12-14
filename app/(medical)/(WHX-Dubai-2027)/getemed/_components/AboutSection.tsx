"use client";

import React from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-white py-16 sm:py-20 xl:py-[4vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[48.9%_1fr] max-xl:portrait:grid-cols-1 gap-10 xl:gap-[1.9vw] items-center min-[1921px]:items-stretch">
          {/* Image: above 1920px (2K / 4K) it fills the row, so its height matches the text column */}
          <div data-aos="fade-right" className="min-[1921px]:relative min-[1921px]:h-full">
            <img
              src="/medical/getemed/about.webp"
              alt="GETEMED team presenting AI-based ECG research at a cardiology congress"
              className="w-full max-w-[720px] lg:max-w-none mx-auto aspect-[792/550] object-cover rounded-[8px] min-[1921px]:absolute min-[1921px]:inset-0 min-[1921px]:h-full min-[1921px]:aspect-auto"
            />
          </div>

          {/* Text */}
          <div data-aos="fade-left" data-aos-delay="150">
            <Eyebrow className="mb-3 xl:mb-4">About GETEMED</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-6">
              Advancing Healthcare Through Intelligent Medical Technology
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-4 xl:mb-5">
              GETEMED Develops Innovative Medical Technology Solutions That Empower Healthcare Professionals With
              Reliable Diagnostics, Precise Patient Monitoring And Improved Clinical Care. With Decades Of Expertise,
              The Company Combines Engineering Excellence With Modern Healthcare Innovation, Delivering Trusted
              Solutions For Better Patient Outcomes Worldwide While Advancing Connected And Intelligent Healthcare
              Technologies.
            </p>
            <p className="section-text font-body text-[var(--body)] mb-8 xl:mb-10">
              With Over 40 Years Of Expertise In Medical Technology Development And Innovation, GETEMED Delivers
              Advanced Solutions For Patient Monitoring, Cardiology Diagnostics, And Telemedicine Applications.
              Combining German Engineering Excellence With A Strong Commitment To Product Quality, The Company
              Supports Healthcare Professionals Through Reliable, Connected, And Intelligent Medical Solutions.
            </p>
            <Button href="#connected">Discover Our Company</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
