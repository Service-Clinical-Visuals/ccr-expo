"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const opticsPoints = [
  "Focused 4,500 K daylight spectrum for true tissue contrast and enhanced visual clarity during examinations.",
  "Zero distal heat transfer during prolonged airway procedures, ensuring safer handling and consistent patient comfort.",
  "Matte-finished stainless blade eliminates specular glare, providing clear visibility and reducing unwanted reflections during examinations.",
];

/**
 * KaWe Clinical Video 01 · Optics Section
 *
 * - Mobile & Tablet (<= 1300px): Heading -> Video -> Description, checklist & CTA.
 * - Desktop (> 1300px): 2-column layout with 16:9 Video on left and Heading + content on right.
 */
const ClinicalVideo = () => {
  return (
    <section
      id="clinical-video"
      className="w-full py-16 xl:py-24 bg-[#0F172A] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1301px]:grid min-[1301px]:grid-cols-2 gap-6 min-[1301px]:gap-y-5 min-[1301px]:gap-x-10 xl:gap-x-12 min-[2500px]:gap-y-7 min-[2500px]:gap-x-16">
          {/* 1. Heading (First on mobile/tablet; top-right on desktop) */}
          <div
            className="w-full space-y-3 min-[2500px]:space-y-4 min-[1301px]:col-start-2 min-[1301px]:row-start-1 min-[1301px]:self-end"
            data-aos="fade-left"
          >
            <Typography variant="eyebrow" color="accent">
              CLINICAL VIDEO 01 · OPTICS
            </Typography>
            <Typography variant="h2" color="light" className="leading-tight">
              Cold-Light Fiber Bundle &amp; Glottic Illumination
            </Typography>
          </div>

          {/* 2. Video Clip 01 (Second on mobile/tablet; left column spanning both rows on desktop) */}
          <div
            className="w-full aspect-video relative overflow-hidden rounded-[5px] min-[2500px]:rounded-[8px] min-[1301px]:col-start-1 min-[1301px]:row-start-1 min-[1301px]:row-span-2 min-[1301px]:self-center"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

          {/* 3. Description, Checklist & CTA (Third on mobile/tablet; bottom-right on desktop) */}
          <div
            className="w-full flex flex-col gap-5 min-[2500px]:gap-7 min-[1301px]:col-start-2 min-[1301px]:row-start-2 min-[1301px]:self-start"
            data-aos="fade-left"
          >
            <Typography
              variant="p"
              color="white"
              className="leading-[1.75] text-white/90"
            >
              Watch how KaWe&apos;s flush-mounted 5,500-fiber glass bundle
              efficiently channels 3.5V LED illumination directly to the distal
              blade tip, delivering bright, consistent light exactly where it is
              needed. Its advanced fiber-optic design ensures effective
              illumination while minimizing heat buildup, supporting enhanced
              visibility, precision and reliable performance during
              examinations.
            </Typography>

            <div className="w-full h-px bg-white/80" />

            <div className="flex flex-col gap-4 min-[2500px]:gap-6">
              {opticsPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 min-[2500px]:gap-5"
                >
                  <CheckCircle2
                    className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-11 min-[3800px]:h-11 text-white shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <p className="text-white/95 leading-snug">{point}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button text="Explore Product" href="#products" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicalVideo;
