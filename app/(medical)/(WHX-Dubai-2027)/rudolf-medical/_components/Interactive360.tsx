"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import CursorGlow from "./CursorGlow";

const specs = [
  {
    tag: "OPTICS",
    tagMono: false,
    title: "Distal Sapphire Glass Matrix",
    description:
      "Zero chromatic aberration, wide-angle cone illumination with bonded fiber optics.",
  },
  {
    tag: "FLUID CHANNEL",
    tagMono: true,
    title: "Dual Luer Stopcocks",
    description:
      "High-flow laminar fluid ingress/egress to maintain continuous clear operative vision.",
  },
  {
    tag: "LOCK MECHANISM",
    tagMono: false,
    title: "Spring-Loaded Quick-Catch",
    description:
      "Tactile click lock eliminates sheath slippage during transurethral manipulation.",
  },
];

/**
 * Interactive360 Section
 *
 * 16:9 `aspect-video` 360° player paired with the Component Specs checklist card.
 * Tablet (768px-1035px) stacks cleanly; desktop side-by-side begins at 1036px.
 */
const Interactive360 = () => {
  return (
    <section
      id="inspection"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#0A0D0B] overflow-hidden relative"
    >
      <CursorGlow />
      <div className="custom-container relative z-10 flex flex-col gap-8 sm:gap-10 min-[2500px]:gap-14 min-[3800px]:gap-20">
        {/* Top Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full max-w-full xl:max-w-[70%]">
            <Typography
              variant="eyebrow"
              color="primary-muted"
              className="tracking-wider uppercase"
            >
              DIGITAL TWIN INSPECTION CONSOLE
            </Typography>
            <Typography variant="h2" color="white" className="leading-[1.35]">
              Interactive 360° Product Inspection: RUDOLF HD CystoVision System
            </Typography>
            <Typography
              variant="p"
              color="white"
              className="text-white/80 leading-[1.6]"
            >
              Manipulate the high-resolution telescope assembly. Drag horizontal
              scrubbers to inspect mechanical joins, optical stopcocks, and the
              Albarran deflector mechanism.
            </Typography>
          </div>

          <div className="shrink-0 self-start min-[1036px]:self-center">
            <Button text="Explore Product" href="#products" variant="outline" />
          </div>
        </div>

        {/* Video + Component Specs Split (stacked up to 1300px) */}
        <div className="flex flex-col min-[1301px]:flex-row gap-6 xl:gap-8 2k:gap-12 items-center">
          {/* Left: 360° Video Player (16:9 aspect-video) */}
          <div
            className="w-full min-[1301px]:w-[68%] aspect-video relative overflow-hidden rounded-[12px] 2k:rounded-[18px] shadow-2xl"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="360"
              className="absolute inset-0 w-full h-full aspect-video object-contain"
            />
          </div>

          {/* Right: Component Specs Panel */}
          <div
            className="w-full min-[1301px]:w-[32%] bg-[#181D1A] border border-[#2A382E] rounded-[16px] 2k:rounded-[24px] p-5 sm:p-6 2k:p-9 4k:p-12 flex flex-col justify-between gap-4 2k:gap-6"
            data-aos="fade-left"
          >
            <div className="flex items-center justify-between border-b border-[#2A382E] pb-3 min-[2500px]:pb-5">
              <h3 className="text-[1.25rem] sm:text-[1.375rem] min-[2500px]:text-[2rem] min-[3800px]:text-[2.75rem] font-medium text-[#F8FAFC]">
                Component Specs
              </h3>
              <span className="font-primary text-[0.75rem] min-[2500px]:text-[1.125rem] min-[3800px]:text-[1.5rem] font-medium tracking-[0.06em] text-[#9EF01A]">
                REV 2025.2
              </span>
            </div>

            <div className="flex flex-col gap-3.5 min-[2500px]:gap-5 flex-1 justify-center">
              {specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="bg-[#19201B] border border-[#2A382E] rounded-[4px] min-[2500px]:rounded-[8px] p-4 min-[2500px]:p-6 min-[3800px]:p-8 space-y-1.5 min-[2500px]:space-y-2.5"
                >
                  <span
                    className={`block text-[0.75rem] min-[2500px]:text-[1.125rem] min-[3800px]:text-[1.5rem] font-medium tracking-[0.06em] text-[#94DE2D] ${
                      spec.tagMono ? "font-mono" : "font-primary"
                    }`}
                  >
                    {spec.tag}
                  </span>
                  <h4 className="text-[1rem] sm:text-[1.125rem] min-[2500px]:text-[1.625rem] min-[3800px]:text-[2.125rem] font-medium text-[#F8FAFC]">
                    {spec.title}
                  </h4>
                  <p className="text-[0.875rem] sm:text-[0.9375rem] min-[2500px]:text-[1.375rem] min-[3800px]:text-[1.875rem] leading-[1.55] text-white/80">
                    {spec.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Interactive360;
