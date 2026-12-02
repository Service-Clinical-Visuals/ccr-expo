"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import SectionBadge from "./SectionBadge";
import { CheckCheck } from "lucide-react";

const highlights = [
  "Ergonomic handling and user-friendly design",
  "High-quality materials and durable construction",
  "Precision-engineered instruments",
  "German engineering and craftsmanship",
];

const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-[var(--color-surface)] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1300px]:flex-row items-center gap-10 min-[1300px]:gap-12 xl:gap-16 2k:gap-24 4k:gap-32">
          {/* Left Column: Text & Checklist (35%) */}
          <div
            className="w-full min-[1300px]:w-[35%] flex flex-col items-start gap-4 sm:gap-5 2k:gap-7 4k:gap-10"
            data-aos="fade-right"
          >
            <SectionBadge text="360° SECTION" />

            <Typography variant="h2" color="dark" className="leading-snug">
              Discover Precision in Every Detail
            </Typography>

            <Typography variant="p" color="muted" className="leading-relaxed">
              Discover the precision, ergonomic design, and advanced engineering of DEWIMED arthroscopy instruments through an interactive 360° product view. Explore every detail and experience the exceptional quality and craftsmanship behind innovative instruments designed for modern minimally invasive joint surgery.
            </Typography>

            <div className="flex flex-col gap-3.5 sm:gap-4 2k:gap-6 4k:gap-8 w-full pt-1">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 2k:gap-5 4k:gap-7"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 xl:w-8 xl:h-8 2k:w-12 2k:h-12 4k:w-16 4k:h-16 rounded-full bg-[var(--color-accent)] flex items-center justify-center shrink-0 mt-0.5 text-white shadow-xs">
                    <CheckCheck
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-4.5 md:h-4.5 xl:w-5 xl:h-5 2k:w-7 2k:h-7 4k:w-10 4k:h-10"
                      strokeWidth={2.2}
                    />
                  </div>
                  <Typography variant="p" color="muted" className="leading-snug">
                    {item}
                  </Typography>
                </div>
              ))}
            </div>

            <div className="pt-2 2k:pt-4 4k:pt-6">
              <Button text="Explore More" href="#products" variant="primary" />
            </div>
          </div>

          {/* Right Column: 360° Video Player (65%, 16:9 aspect-video) */}
          <div className="w-full min-[1300px]:w-[65%]" data-aos="fade-left">
            <div className="w-full aspect-video relative overflow-hidden rounded-[6px]">
              <DynamicVideoPlayer
                type="360"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience360;
