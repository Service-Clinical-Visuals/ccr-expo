"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import { Check } from "lucide-react";

const pressureCareFeatures = [
  "Durable Blade Materials: AISI-304 stainless steel for strength and durability.",
  "Removable Fibre Optics: Easy maintenance and convenient handling.",
  "Multiple Blade Sizes: Macintosh 0–4 and Miller 00–4 options.",
];

/**
 * SmartPressureCare Section - Prime Medical Solutions
 *
 * 1. Dark `#474747` section background.
 * 2. Responsive Ordering:
 *    - Mobile & Tablet (`<=1035px`): Heading -> Video (`short-1`) -> Details & CTA.
 *    - Desktop (`>=1036px` / `lg:`): Left (`65%`) Video, Right (`35%`) Heading + Details & CTA.
 */
const SmartPressureCare = () => {
  return (
    <section
      id="smart-pressure-care"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#474747] bg-[url('/medical/Prime%20Medical/bg_grey.webp')] bg-cover bg-center bg-no-repeat text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="grid grid-cols-1 min-[1300px]:grid-cols-[65%_1fr] gap-y-6 min-[1300px]:gap-y-4 min-[2500px]:gap-y-7 min-[3800px]:gap-y-10 min-[1300px]:gap-x-12 min-[2500px]:gap-x-16 min-[3800px]:gap-x-24 w-full">
          {/* 1. Heading & Top Divider (First on screens <=1299px, top-right on >=1300px) */}
          <div
            className="min-[1300px]:col-start-2 min-[1300px]:row-start-1 min-[1300px]:self-end flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <Typography variant="h2" color="white" className="capitalize">
              Smart Pressure Care
            </Typography>
            <div className="w-full h-px bg-white/25" />
          </div>

          {/* 2. Video Clip (Second on screens <=1299px, left 65% spanning both rows on >=1300px) */}
          <div
            className="min-[1300px]:col-start-1 min-[1300px]:row-start-1 min-[1300px]:row-span-2 min-[1300px]:self-center w-full relative aspect-video overflow-hidden rounded-[20px] min-[3800px]:rounded-[40px] shadow-[0_3px_8px_rgba(0,0,0,0.24)]"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="w-full h-full object-contain"
            />
          </div>

          {/* 3. Details, Checklist & CTA (Third on screens <=1299px, bottom-right on >=1300px) */}
          <div
            className="min-[1300px]:col-start-2 min-[1300px]:row-start-2 min-[1300px]:self-start flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <Typography variant="p" color="white" className="text-white/90">
              Designed for patients requiring advanced pressure ulcer prevention and treatment, the BariCell IV B combines innovative mattress technology with intelligent control functions.
            </Typography>

            <div className="flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9">
              {pressureCareFeatures.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <div className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 rounded-full bg-white flex items-center justify-center shrink-0 mt-1 text-[#017582] shadow-sm">
                    <Check
                      className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7"
                      strokeWidth={3}
                    />
                  </div>
                  <Typography variant="p" color="white" className="text-white/95">
                    {item}
                  </Typography>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-white/25" />

            <Typography variant="p" color="white" className="text-white/90">
              Its adaptable support system helps healthcare professionals manage complex patient care requirements while maintaining comfort, stability, and safety.
            </Typography>

            <div className="pt-2 min-[2500px]:pt-4 min-[3800px]:pt-6">
              <Button
                text="View Specifications"
                href="#products"
                variant="primary"
                showIcon={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartPressureCare;
