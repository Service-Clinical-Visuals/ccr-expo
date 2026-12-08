"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const highlights = [
  "Modern brushed-aluminum housing",
  "10.1-inch TFT LCD colour touchscreen",
  "High-quality titanium ultrasound surfaces",
  "Designed for convenient and easy operation",
];

/**
 * Experience360 Section ("360° SECTION")
 *
 * - Full-width `#BF6100` section with `/medical/GBO%20Medizintechnik/bg1.webp`.
 * - Two-column layout starting at `min-[1036px]:` with `aspect-video` 16:9 360° video player.
 */
const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#BF6100] bg-[url('/medical/GBO%20Medizintechnik/bg1.webp')] bg-cover bg-center bg-no-repeat overflow-hidden text-white"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1036px]:flex-row items-center gap-10 xl:gap-12 min-[2500px]:gap-18">
          {/* Left Column: Info & Key Highlights */}
          <div
            className="w-full min-[1036px]:w-[36%] flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-right"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3 min-[2500px]:gap-4">
              <Typography variant="h4" color="white" className="uppercase tracking-wide">
                360° SECTION
              </Typography>
              <span className="w-6 min-[2500px]:w-9 min-[3800px]:w-12 h-[2px] min-[2500px]:h-[3px] bg-white rounded-full" />
            </div>

            <Typography variant="h2" color="white">
              Explore SONOSTAT® from Every Angle
            </Typography>

            <Typography variant="p" color="white" className="text-white/95">
              Discover the SONOSTAT® ultrasound therapy device through an
              interactive 360° view. Explore its modern brushed-aluminum design,
              intuitive 10.1-inch touchscreen, and carefully designed treatment
              system.
            </Typography>

            <Typography variant="h3" color="white" className="pt-1">
              Key Highlights :
            </Typography>

            {/* White Highlights Card */}
            <div className="bg-white rounded-[10px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[22px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-12 flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6"
                >
                  <span className="w-3 h-3 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-6 min-[3800px]:h-6 rounded-full border-[3px] min-[2500px]:border-[4px] border-[#EA8C2B] shrink-0" />
                  <p className="text-[#4A4A4A]">{item}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button
                text="Explore More"
                href="#product-overview"
                variant="white"
                showIcon={true}
              />
            </div>
          </div>

          {/* Right Column: 360° Video Player (16:9 aspect-video) */}
          <div
            className="w-full min-[1036px]:w-[64%]"
            data-aos="fade-left"
          >
            <div className="w-full aspect-video relative overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[44px] min-[3800px]:rounded-[60px]">
              <DynamicVideoPlayer
                type="360"
                className="w-full h-full aspect-video object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience360;
