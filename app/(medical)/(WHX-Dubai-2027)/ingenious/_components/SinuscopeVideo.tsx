"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import CheckList from "./CheckList";
import SectionHeader from "./SectionHeader";

const FEATURES = [
  "Advanced Optical Technology For Clear Visualization – Designed To Deliver High-Quality Images With Excellent Clarity And Outstanding Colour Reproduction During Sinus Examinations.",
  "Compatible With Common Endoscopic Systems – Developed To Work With Widely Used Endoscopic Systems, Ensuring Convenient Integration Into Existing Medical Equipment.",
  "Superior Image Quality And Colour Accuracy – Provides Precise Visual Details And Natural Colour Representation To Support Effective Examination And Diagnosis.",
  "Precision-Engineered Optical Components – Combines High-Quality Optical Elements To Deliver Reliable Visualization And Consistent Performance In ENT Procedures.",
  "Designed For Professional ENT Applications – Supports Detailed Sinus Examinations With Dependable Optical Performance And User-Friendly Compatibility.",
];

export default function SinuscopeVideo() {
  return (
    <section className="ing-bg-waves w-full py-14 sm:py-16 xl:py-[3.4vw]">
      <div className="custom-container">
        <SectionHeader
          tone="light"
          eyebrow="Precision-Engineered Endoscopic Technology"
          title="Explore Every Detail Of Our Sinuscopes"
          text="Designed For Accurate Visualization Of The Nasal And Sinus Cavities, Ingenious Medical Sinuscopes Combine Advanced Optical Technology With Precision Engineering. Explore The 360° View To Discover Their Design, Construction And Features."
          cta={{ label: "Explore Product", href: "#products", variant: "white" }}
        />

        <div className="grid grid-cols-1 xl:grid-cols-[65.8%_1fr] gap-10 xl:gap-[2.3vw] items-center">
          <div
            className="relative w-full aspect-video rounded-[20px] xl:rounded-[1.4vw] overflow-hidden bg-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)]"
            data-aos="zoom-in"
          >
            <DynamicVideoPlayer type="360" className="absolute inset-0 w-full h-full aspect-video object-contain" />
          </div>
          <div data-aos="fade-left" data-aos-delay="150">
            <CheckList items={FEATURES} tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
