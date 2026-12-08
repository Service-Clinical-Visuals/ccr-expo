"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const technologyFeatures = [
  "Continuous and pulsed ultrasound therapy modes",
  "Integrated ultrasound head heating system",
  "Optical and acoustic coupling control for safety and accuracy",
  "Simultaneous connection of both ultrasound transducers",
  "Interactive help menu and custom program storage features",
];

/**
 * FeaturesTechnology Section ("FEATURES & TECHNOLOGY")
 *
 * - Light gray `#F5F5F5` section with vertical orange timeline checklist and 16:9 `aspect-video` (`type="short-2"`).
 */
const FeaturesTechnology = () => {
  return (
    <section
      id="features-technology"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F5F5F5] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1300px]:flex-row items-center gap-10 xl:gap-12 min-[2500px]:gap-18">
          {/* Left Column: Copy + Timeline Checklist */}
          <div
            className="w-full min-[1300px]:w-[36%] flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-right"
          >
            <div className="inline-flex items-center gap-3 min-[2500px]:gap-4">
              <Typography variant="h4" color="primary" className="uppercase tracking-wide !font-bold">
                Features &amp; Technology
              </Typography>
              <span className="w-6 min-[2500px]:w-9 min-[3800px]:w-12 h-[2px] min-[2500px]:h-[3px] bg-[var(--color-primary)] rounded-full" />
            </div>

            <Typography variant="h2" color="dark">
              Discover the Technology Behind SONOSTAT®
            </Typography>

            <Typography variant="p" color="body">
              Designed to enhance treatment convenience and functionality,
              SONOSTAT® combines advanced ultrasound technology with intelligent
              features and high-quality components.
            </Typography>

            {/* Vertical Connected Timeline Checklist */}
            <div className="relative flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 py-2">
              {technologyFeatures.map((item, idx) => (
                <div
                  key={item}
                  className="relative flex items-start gap-3.5 min-[2500px]:gap-5"
                >
                  {/* Vertical connector line between dots */}
                  {idx < technologyFeatures.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[6px] min-[2500px]:left-[9px] min-[3800px]:left-[11px] top-4 min-[2500px]:top-6 bottom-[-18px] min-[2500px]:bottom-[-28px] w-px bg-[#EA8C2B]"
                    />
                  )}
                  <span className="relative z-10 w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-6 min-[3800px]:h-6 rounded-full border-[4px] min-[2500px]:border-[6px] border-[#EA8C2B] bg-[#F5F5F5] shrink-0 mt-1.5 min-[2500px]:mt-2" />
                  <p className="text-[#4A4A4A]">{item}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button
                text="Explore More"
                href="#oem-solutions"
                variant="primary"
                showIcon={true}
              />
            </div>
          </div>

          {/* Right Column: Video 02 (16:9 aspect-video) */}
          <div className="w-full min-[1300px]:w-[64%]" data-aos="fade-left">
            <div className="w-full aspect-video relative overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[44px] min-[3800px]:rounded-[60px]">
              <DynamicVideoPlayer
                type="short-2"
                className="w-full h-full aspect-video object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesTechnology;
