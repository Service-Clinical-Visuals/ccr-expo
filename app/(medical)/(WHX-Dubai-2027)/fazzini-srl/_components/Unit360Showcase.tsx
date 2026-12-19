"use client";

import React from "react";
import Link from "next/link";
import { CheckCheck } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const controlHighlights = [
  "Advanced Electrosurgical Technology for Precise Surgical Performance.",
  "Intuitive Control Interface for Easy and Efficient Operation.",
  "Precision Performance for Consistent and Reliable Surgical Results.",
  "Compact Functional Design for Convenient Clinical Use.",
];

const unitSpecs = [
  { label: "MAX POWER", value: "300 W" },
  { label: "FREQUENCY", value: "450 kHz" },
  { label: "SAFETY CLASS", value: "Class-CF" },
  { label: "WEIGHT", value: "7.4 kg" },
];

const Unit360Showcase = () => {
  return (
    <section
      id="unit-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 bg-[#F5F5F5] overflow-hidden"
    >
      <div className="custom-container flex flex-col">
        {/* Top Header Row */}
        <div
          className="flex flex-col desk:flex-row desk:items-center justify-between gap-5 pb-6 sm:pb-8 border-b border-[#BEC9C5]"
          data-aos="fade-up"
        >
          <div className="space-y-1.5 w-full max-w-full xl:max-w-[70%]">
            <p className="text-[#177564] font-semibold uppercase tracking-wide">
              360° INTERACTIVE UNIT INSPECTION
            </p>
            <Typography variant="h2" color="black" className="leading-[1.35]">
              Electrosurgical Unit F-300 — 360° Video Showcase
            </Typography>
          </div>

          <div className="shrink-0 self-start desk:self-center">
            <Link
              href="#products"
              className="button btn-sweep inline-flex items-center justify-center bg-[#177564] text-white px-6 py-2.5 min-[2500px]:px-9 min-[2500px]:py-4 min-[3800px]:px-14 min-[3800px]:py-6 rounded-[5px] min-[2500px]:rounded-[8px] min-[3800px]:rounded-[12px] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-xs hover:shadow-md"
            >
              Explore Product
            </Link>
          </div>
        </div>

        {/* Two-Column Content */}
        <div className="flex flex-col desk:flex-row items-start desk:items-center gap-8 desk:gap-10 min-[2500px]:gap-14 pt-8 sm:pt-10">
          {/* Left Column: 360° Video Player */}
          <div
            className="w-full desk:w-[62%] relative aspect-video overflow-hidden"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="360"
              className="w-full h-full aspect-video object-cover"
            />
          </div>

          {/* Right Column: Description, Highlights & Specs */}
          <div
            className="w-full desk:w-[38%] flex flex-col gap-5 min-[2500px]:gap-7"
            data-aos="fade-left"
          >
            <Typography variant="p" color="dark" className="leading-[1.75]">
              Explore the Fazzini Electro Surgical Unit through an interactive 360° experience. Discover its design, intuitive controls and advanced features engineered to support precision in surgical procedures.
            </Typography>

            <div className="space-y-2">
              <Typography variant="h3" color="dark" className="!font-semibold">
                Front Control Interface
              </Typography>
              <Typography variant="p" color="dark" className="leading-[1.75]">
                High-contrast digital wattage display with independent monopolar Cut/Coag and micro-bipolar presets, designed for sterile gloved operation.
              </Typography>
            </div>

            {/* Double-Check Highlights */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5">
              {controlHighlights.map((item) => (
                <div key={item} className="flex items-start gap-3 min-[2500px]:gap-4">
                  <CheckCheck
                    className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-[#005045] shrink-0 mt-1"
                    strokeWidth={2.2}
                  />
                  <Typography variant="p" color="dark" className="leading-[1.65]">
                    {item}
                  </Typography>
                </div>
              ))}
            </div>

            {/* 4 Spec Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 min-[2500px]:gap-5 pt-2">
              {unitSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-white border border-[#BEC9C5] rounded-[5px] min-[2500px]:rounded-[8px] px-3 py-4 min-[2500px]:px-5 min-[2500px]:py-6 flex flex-col items-center justify-center text-center gap-1"
                >
                  <span className="text-[11px] min-[2500px]:text-base min-[3800px]:text-xl font-bold tracking-[0.3px] text-[#111111] uppercase">
                    {spec.label}
                  </span>
                  <span className="text-[18px] min-[2500px]:text-2xl min-[3800px]:text-4xl font-semibold text-[#111111]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Unit360Showcase;
