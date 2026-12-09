"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import { Check } from "lucide-react";

const highlights = [
  "Focuses directly on surgical instruments.",
  "Explains their applications across medical disciplines.",
  "Highlights essential instrument requirements for safe surgical performance.",
  "Avoids repeating the manufacturer-focused messaging from Video Section 2.",
];

/**
 * 360° Section
 *
 * - Dark `#373737` background with `bg1.webp` wave pattern.
 * - Stacks on mobile & tablet (up to 1035px), side-by-side from 1036px.
 * - Left: Accent bar, eyebrow, heading, intro paragraph, 4 red-ticked items, CTA button.
 * - Right: `aspect-video` (16:9) 360° video player.
 */
const Experience360 = () => {
  return (
    <section
      id="section-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#373737] bg-[url('/medical/Nopa%20Instruments/bg1.webp')] bg-cover bg-center bg-no-repeat overflow-hidden text-white"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1036px]:flex-row items-center gap-10 min-[1036px]:gap-10 xl:gap-12 min-[2500px]:gap-20">
          {/* Left Column: Text & Checklist */}
          <div
            className="w-full min-[1036px]:w-[36%] flex flex-col gap-5 min-[2500px]:gap-8"
            data-aos="fade-right"
          >
            {/* Accent Bar + Eyebrow + Heading */}
            <div className="flex items-stretch gap-4 sm:gap-5 min-[2500px]:gap-7">
              <div className="w-[6px] min-[2500px]:w-[9px] min-[3800px]:w-[12px] bg-[#D20202] shrink-0" />
              <div className="flex flex-col justify-center gap-2 min-[2500px]:gap-3">
                <Typography
                  variant="h4"
                  color="white"
                  className="uppercase tracking-wide"
                >
                  360° SECTION .
                </Typography>
                <Typography variant="h2" color="white">
                  Wide Range of Applications and High Demands in Daily Surgical Practice
                </Typography>
              </div>
            </div>

            <Typography variant="p" color="white" className="text-white/90">
              General surgery instruments serve multiple medical disciplines and must
              meet high standards of hygiene, precision, ergonomics and durability.
            </Typography>

            <ul className="flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <Check
                    className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-11 min-[3800px]:h-11 text-[#D20202] shrink-0 mt-0.5 min-[2500px]:mt-1"
                    strokeWidth={3}
                  />
                  <span className="text-[1.0625rem] max-[480px]:text-[0.75rem] min-[481px]:max-[767px]:text-[0.85rem] min-[768px]:max-[1035px]:text-[0.95625rem] min-[1036px]:max-[1279px]:text-[1rem] min-[2500px]:text-[1.6rem] min-[3800px]:text-[2.125rem] leading-[1.65] text-white/95">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button text="Learn More" href="#products" variant="primary" />
            </div>
          </div>

          {/* Right Column: 360° Video Player (16:9 aspect-video, no borders, no cropping) */}
          <div className="w-full min-[1036px]:w-[64%]" data-aos="fade-left">
            <div className="relative w-full aspect-video rounded-[6px] min-[2500px]:rounded-[12px] overflow-hidden shadow-2xl">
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
