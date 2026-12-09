"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * VisualizationSolutions Section (Video 01)
 *
 * ARCHITECTURAL REFERENCE:
 * - Full-width green section (`#4CA42F`) with two-column split (`min-[1036px]:flex-row`).
 * - Left Column (55%): 16:9 `aspect-video` container with `DynamicVideoPlayer` (`type="short-1"`).
 * - Right Column (45%): Pill badge, H2 heading, 2 body paragraphs, and outline-white CTA button.
 */
const VisualizationSolutions = () => {
  return (
    <section
      id="visualization-solutions"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#4CA42F] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse min-[1300px]:flex-row items-center gap-10 min-[1300px]:gap-12 xl:gap-14 min-[2500px]:gap-20 min-[3800px]:gap-28 w-full">
          {/* Left Column: 01 Video (55%) */}
          <div className="w-full min-[1300px]:w-[56%]" data-aos="fade-right">
            <div className="relative w-full aspect-video rounded-[10px] min-[2500px]:rounded-[18px] min-[3800px]:rounded-[26px] overflow-hidden">
              <DynamicVideoPlayer
                type="short-1"
                className="absolute inset-0 w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right Column: Content (45%) */}
          <div
            className="w-full min-[1300px]:w-[44%] flex flex-col items-start gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <div className="inline-flex items-center gap-2.5 min-[2500px]:gap-4 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-full bg-white/10 border border-white/25">
              <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-white shrink-0" />
              <span className="font-semibold uppercase tracking-[0.3px] text-white">
                Surgical Visualization Solutions
              </span>
            </div>

            <Typography
              variant="h2"
              color="white"
              className="leading-[1.42] tracking-[0.005em]"
            >
              Bringing Advanced Imaging Technology into Every Surgical View
            </Typography>

            <Typography
              variant="p"
              color="white"
              className="text-white/95 leading-[1.5] tracking-[0.005em]"
            >
              Discover WISAP&apos;s comprehensive range of visualization equipment, developed to deliver dependable imaging, precise observation and seamless integration across modern endoscopic procedures.
            </Typography>

            <Typography
              variant="p"
              color="white"
              className="text-white/95 leading-[1.5] tracking-[0.005em]"
            >
              WISAP provides high-resolution imaging solutions for detailed visualization during complex surgical procedures, featuring versatile camera technologies, precision-engineered optical components and flexible system configurations that ensure exceptional clarity, consistent performance and seamless integration into professional operating room environments.
            </Typography>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button
                text="Browse Our Catalogue"
                variant="outline-white"
                href="#products"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisualizationSolutions;
