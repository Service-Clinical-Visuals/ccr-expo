"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * EndoscopicPortfolio Section (Video 02)
 *
 * ARCHITECTURAL REFERENCE:
 * - Full-width green section (`#4CA42F`) with two-column split (`min-[1036px]:flex-row`).
 * - Left Column (45%): Pill badge, H2 heading, lead copy, bullet points, and outline-white CTA button.
 * - Right Column (55%): 16:9 `aspect-video` container with `DynamicVideoPlayer` (`type="short-2"`).
 */
const EndoscopicPortfolio = () => {
  return (
    <section
      id="endoscopic-portfolio"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#4CA42F] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1300px]:flex-row items-center gap-10 min-[1300px]:gap-12 xl:gap-14 min-[2500px]:gap-20 min-[3800px]:gap-28 w-full">
          {/* Left Column: Content (45%) */}
          <div
            className="w-full min-[1300px]:w-[44%] flex flex-col items-start gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-right"
          >
            <div className="inline-flex items-center gap-2.5 min-[2500px]:gap-4 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-full bg-white/10 border border-white/25">
              <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-white shrink-0" />
              <span className="font-semibold uppercase tracking-[0.3px] text-white">
                Complete Endoscopic Imaging Portfolio
              </span>
            </div>

            <Typography
              variant="h2"
              color="white"
              className="leading-[1.42] tracking-[0.005em]"
            >
              Every Component Working Together for Exceptional Surgical Visualization
            </Typography>

            <Typography
              variant="p"
              color="white"
              className="text-white/95 leading-[1.5] tracking-[0.005em]"
            >
              WISAP brings together advanced camera systems, precision optics, endoscopes and illumination technologies to create coordinated imaging solutions for demanding laparoscopic and hysteroscopic procedures.
            </Typography>

            <ul className="flex flex-col gap-3 min-[2500px]:gap-5 list-disc pl-5 text-white/95">
              <li className="leading-[1.5] tracking-[0.005em]">
                AURALIS and NIRA camera platforms deliver advanced imaging capabilities for endoscopic applications.
              </li>
              <li className="leading-[1.5] tracking-[0.005em]">
                Specialized laparoscopes and hysteroscopes provide reliable optics for different surgical requirements.
              </li>
            </ul>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button
                text="Browse Our Catalogue"
                variant="outline-white"
                href="#products"
              />
            </div>
          </div>

          {/* Right Column: 02 Video (55%) */}
          <div className="w-full min-[1300px]:w-[56%]" data-aos="fade-left">
            <div className="relative w-full aspect-video rounded-[10px] min-[2500px]:rounded-[18px] min-[3800px]:rounded-[26px] overflow-hidden">
              <DynamicVideoPlayer
                type="short-2"
                className="absolute inset-0 w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EndoscopicPortfolio;
