"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const VentilationTech = () => {
  return (
    <section
      id="ventilation-tech"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#143E75] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="grid grid-cols-1 split:grid-cols-12 split:grid-rows-[1fr_auto_auto_1fr] gap-y-6 split:gap-y-0 split:gap-x-12 2k:gap-x-16 4k:gap-x-24 items-start">
          {/* 1. Eyebrow & Heading (1st up to 1300px, Vertically Centered Top-Right at 1301px+) */}
          <div
            className="split:col-span-4 split:col-start-9 split:row-start-2 space-y-3 2k:space-y-4 split:pb-5 2k:pb-7 4k:pb-10"
            data-aos="fade-left"
          >
            <div className="flex items-center gap-3 2k:gap-4">
              <span className="w-11 h-1 2k:w-16 2k:h-1.5 4k:w-20 4k:h-2 bg-white shrink-0" />
              <Typography variant="eyebrow" color="white">
                ADVANCED VENTILATION TECHNOLOGY
              </Typography>
            </div>
            <Typography variant="h2" color="white">
              Intelligent Ventilation for Every Stage of Care
            </Typography>
          </div>

          {/* 2. Video (2nd up to 1300px, Left 65% at 1301px+) */}
          <div
            className="w-full split:col-span-8 split:col-start-1 split:row-start-1 split:row-span-4 split:self-center aspect-video relative overflow-hidden rounded-[12px] 2k:rounded-[18px] 4k:rounded-[24px] shadow-2xl bg-white/5"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="absolute inset-0 w-full h-full aspect-video object-contain"
            />
          </div>

          {/* 3. Paragraphs & Button (3rd up to 1300px, Vertically Centered Bottom-Right at 1301px+) */}
          <div
            className="w-full split:col-span-4 split:col-start-9 split:row-start-3 flex flex-col gap-5 2k:gap-7 4k:gap-10"
            data-aos="fade-left"
          >
            <div className="space-y-4 2k:space-y-6">
              <Typography variant="p" color="white" className="text-white/95">
                Discover the advanced ICU ventilator solutions from aXcent
                Medical, engineered to deliver reliable respiratory support for
                neonatal, pediatric and adult patients. Combining innovative
                blower-driven technology, intelligent ventilation modes and
                user-friendly controls, these systems support healthcare
                professionals in managing diverse respiratory care requirements
                across intensive care environments.
              </Typography>
              <Typography variant="p" color="white" className="text-white/95">
                Featuring advanced blower-driven technology, these ventilators
                provide efficient and controlled respiratory support for
                neonatal, pediatric and adult patients. With intelligent
                ventilation modes, a user-friendly interface and simplified
                monitoring controls, they support diverse clinical requirements
                while delivering reliable performance in demanding intensive
                care environments.
              </Typography>
            </div>

            <div className="pt-2">
              <Button
                text="Explore Product"
                href="#products"
                variant="outline-white"
                showIcon={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VentilationTech;
