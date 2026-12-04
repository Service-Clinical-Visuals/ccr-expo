"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * KaWe Advanced Illumination Technology Section (Video Clip 02)
 *
 * - Dark navy background (#0F172A), 50/50 split on desktop (> 1300px), stacked up to 1300px.
 * - Left: Text & CTA; Right: 16:9 `aspect-video` DynamicVideoPlayer (`type="short-2"`).
 */
const IlluminationVideo = () => {
  return (
    <section
      id="illumination"
      className="w-full py-16 xl:py-24 bg-[#0F172A] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-8 xl:gap-12 min-[2500px]:gap-16">
          {/* Left Column: Text Content */}
          <div
            className="w-full min-[1301px]:w-1/2 flex flex-col gap-5 min-[2500px]:gap-7"
            data-aos="fade-right"
          >
            <div className="space-y-3 min-[2500px]:space-y-4">
              <Typography variant="eyebrow" color="accent">
                ADVANCED ILLUMINATION TECHNOLOGY
              </Typography>
              <Typography variant="h2" color="light" className="leading-tight">
                Clarity and Precision in Every Examination
              </Typography>
            </div>

            <div className="space-y-4 min-[2500px]:space-y-6">
              <Typography
                variant="p"
                color="white"
                className="leading-[1.75] text-white/90"
              >
                Experience the advanced performance of KaWe&apos;s Fibre Optic
                Laryngoscope, engineered to deliver consistent illumination,
                reduced glare and clear anatomical visibility. Its
                precision-designed stainless steel blade and fibre-optic
                lighting technology support reliable airway visualization during
                intubation procedures.
              </Typography>

              <Typography
                variant="p"
                color="white"
                className="leading-[1.75] text-white/90"
              >
                Designed for reliable performance, the fibre-optic laryngoscope
                delivers bright, uniform illumination for clear airway
                visualization. Its glare-reducing blade surface enhances
                visibility, while heat-minimized lighting technology supports
                comfortable handling. The durable stainless steel blade ensures
                strength, stability and long-lasting performance during
                intubation procedures.
              </Typography>
            </div>

            <div className="pt-2">
              <Button text="Explore Product" href="#products" />
            </div>
          </div>

          {/* Right Column: Video Clip 02 */}
          <div
            className="w-full min-[1301px]:w-1/2 aspect-video relative overflow-hidden rounded-[5px] min-[2500px]:rounded-[8px]"
            data-aos="fade-left"
          >
            <DynamicVideoPlayer
              type="short-2"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default IlluminationVideo;
