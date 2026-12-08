"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import CheckList from "./CheckList";
import SectionHeader from "./SectionHeader";

const FEATURES = [
  "High-Definition Optical Visualization For Precise Anatomical Examination During Surgical Procedures",
  "Advanced Rod-Lens Technology For Superior Image Clarity And Contrast During Procedures.",
  "Wide Range Of Viewing Angles For Improved Visibility In Confined Anatomical Spaces",
  "Precision-Engineered Construction For Consistent Clinical Performance And Long-Term Durability",
  "Ergonomic Instrument Design For Comfortable Handling And Precise Surgical Control During Procedures.",
];

export default function ClaritySection() {
  return (
    <section className="ing-bg-circuit w-full py-14 sm:py-16 xl:py-[3.4vw]">
      <div className="custom-container">
        <SectionHeader
          eyebrow="Advanced Optical Technology"
          title="Clarity And Precision In Every Examination"
          text="Explore Our Range Of Precision-Engineered Sinuscopes, Designed To Provide Clear Visualization And Reliable Performance During Diagnostic And Surgical Procedures. Built With Advanced Optical Technology, They Support Accurate Anatomical Assessment And Enhanced Procedural Efficiency."
          cta={{ label: "Explore Product", href: "#products" }}
        />

        <div className="grid grid-cols-1 xl:grid-cols-[65.8%_1fr] gap-10 xl:gap-[2.3vw] items-center">
          <div
            className="relative w-full aspect-video rounded-[20px] xl:rounded-[1.4vw] overflow-hidden bg-black shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)]"
            data-aos="zoom-in"
          >
            <DynamicVideoPlayer type="short-1" className="absolute inset-0 w-full h-full aspect-video object-cover" />
          </div>
          <div data-aos="fade-left" data-aos-delay="150">
            <CheckList items={FEATURES} />
            <p className="small-text font-body text-white bg-[var(--panel)] rounded-[6px] p-[1.3em] mt-6 xl:mt-[1.4vw]">
              Ingenious Medical Sinuscopes Combine Advanced Optical Technology With Precision Manufacturing To Support
              Reliable Visualization And Efficient Surgical Workflows. Designed To Meet The Demands Of Modern ENT
              Procedures, They Deliver Consistent Performance, Durability And Dependable Functionality For Healthcare
              Professionals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
