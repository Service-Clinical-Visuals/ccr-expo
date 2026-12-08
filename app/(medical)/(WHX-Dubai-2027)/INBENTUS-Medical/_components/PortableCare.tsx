"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const PortableCare = () => {
  return (
    <section
      id="portable-care"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-[#000642] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col wide:flex-row items-center gap-8 wide:gap-12 min-[2500px]:gap-16">
          {/* Left on desktop / Second on mobile & tablet: Video 02 */}
          <div
            className="order-2 wide:order-1 w-full wide:w-[57%] relative aspect-video overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[40px]"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-2"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

          {/* Right on desktop / First on mobile & tablet: Description */}
          <div
            className="order-1 wide:order-2 w-full wide:w-[43%] flex flex-col gap-4 min-[2500px]:gap-6"
            data-aos="fade-left"
          >
            <Typography variant="eyebrow" color="primary-light">
              PORTABLE CRITICAL CARE TECHNOLOGY
            </Typography>

            <Typography variant="h2" color="white">
              Advanced Ventilation Performance Wherever Critical Patient Care Is
              Needed
            </Typography>

            <Typography variant="p" color="white" className="text-white/90">
              VIATORE brings intensive care ventilation capabilities into a
              compact, transport-ready system designed for demanding medical
              environments. Its intelligent turbine technology, flexible
              ventilation options and simplified operation empower healthcare
              professionals to deliver consistent respiratory support while
              maintaining patient care continuity across different hospital
              departments.
            </Typography>

            <Typography variant="p" color="white" className="text-white/90">
              Delivers ICU-level ventilation capabilities in a compact,
              transportable system, operating independently on ambient air
              without relying on central medical gas infrastructure. With over
              15 ventilation modes to support diverse respiratory needs, it
              ensures reliable patient care and uninterrupted mobility with up
              to five hours of battery autonomy.
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortableCare;
