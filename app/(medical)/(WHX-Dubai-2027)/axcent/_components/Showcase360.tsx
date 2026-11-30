"use client";

import React from "react";
import { Wind, ShieldPlus, BatteryCharging } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const showcaseFeatures = [
  {
    icon: Wind,
    title: "Blower Turbine Reliability",
    description:
      "Eliminates dependence on central compressed air lines, delivering peak flow rates up to 210 L/min with silent dampening.",
  },
  {
    icon: ShieldPlus,
    title: "Protective Ventilation Tools",
    description:
      "Integrated P/V loop analysis, auto-weaning, stress index estimation, and High-Flow Oxygen Therapy (HFNC).",
  },
  {
    icon: BatteryCharging,
    title: "Hot-Swappable Power Cells",
    description:
      "Dual smart lithium-ion modules provide continuous uncompromised operation during intensive ward-to-ICU transit.",
  },
];

const Showcase360 = () => {
  return (
    <section
      id="showcase-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white shadow-[1.95px_1.95px_2.6px_rgba(0,0,0,0.06)] overflow-hidden"
    >
      <div className="custom-container">
        {/* Top Header Row */}
        <div
          className="flex flex-col split:flex-row split:items-end justify-between gap-6 pb-8 2k:pb-12 border-b border-[#44474E]/30"
          data-aos="fade-up"
        >
          <div className="w-full max-w-full xl:max-w-[70%] space-y-3 2k:space-y-4">
            <div className="flex items-center gap-3 2k:gap-4">
              <span className="w-11 h-1 2k:w-16 2k:h-1.5 4k:w-20 4k:h-2 bg-[#2B9C96] shrink-0" />
              <Typography variant="eyebrow" color="primary">
                FLAGSHIP INNOVATION SHOWCASE
              </Typography>
            </div>
            <Typography variant="h2" color="black">
              LYRA x2 • 360° Interactive Inspection
            </Typography>
            <Typography variant="p" color="dark">
              Explore the advanced blower-driven ICU ventilator platform through
              an interactive 360° experience. Rotate the product, inspect its
              design and key components, and discover its advanced ventilation
              capabilities, engineered to support neonatal, pediatric and adult
              patients across a wide range of critical care environments.
            </Typography>
          </div>

          <div className="shrink-0 self-start split:self-end">
            <Button
              text="Explore Product"
              href="#products"
              variant="primary"
              showIcon={false}
            />
          </div>
        </div>

        {/* Two-Column Content: Heading -> Video -> Cards up to 1300px; 65% Video | 35% Architecture vertically centered at 1301px+ */}
        <div className="grid grid-cols-1 split:grid-cols-12 split:grid-rows-[1fr_auto_auto_1fr] gap-y-6 split:gap-y-0 split:gap-x-10 2k:gap-x-14 4k:gap-x-20 mt-10 2k:mt-14 items-start">
          {/* 1. Modular Architecture Heading (1st up to 1300px, Vertically Centered Top-Right at 1301px+) */}
          <div
            className="split:col-span-4 split:col-start-9 split:row-start-2 space-y-2 split:pb-5 2k:pb-7 4k:pb-10"
            data-aos="fade-left"
          >
            <Typography variant="h3" color="black">
              Modular Architecture
            </Typography>
            <Typography variant="p" color="dark">
              Designed from the ground up for seamless transition between
              high-acuity bedside ventilation and intra-hospital transport.
            </Typography>
          </div>

          {/* 2. 360° Video Player (2nd up to 1300px, Left 65% at 1301px+) */}
          <div
            className="w-full split:col-span-8 split:col-start-1 split:row-start-1 split:row-span-4 split:self-center aspect-video relative overflow-hidden rounded-[12px] 2k:rounded-[18px] 4k:rounded-[24px] shadow-md bg-gray-100"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="360"
              className="absolute inset-0 w-full h-full aspect-video object-contain"
            />
          </div>

          {/* 3. Feature Cards (3rd up to 1300px, Vertically Centered Bottom-Right at 1301px+) */}
          <div
            className="w-full split:col-span-4 split:col-start-9 split:row-start-3 flex flex-col gap-4 2k:gap-6 4k:gap-8"
            data-aos="fade-left"
          >
            {showcaseFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#EFF4FF] rounded-[12px] 2k:rounded-[16px] 4k:rounded-[20px] p-5 2k:p-7 4k:p-9 space-y-2"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 2k:gap-4 4k:gap-6">
                    <Icon
                      className="w-4 h-4 sm:w-5 sm:h-5 2k:w-8 2k:h-8 4k:w-11 4k:h-11 text-[#006973] shrink-0"
                      strokeWidth={2}
                    />
                    <Typography
                      variant="h4"
                      color="primary-deep"
                      className="font-secondary font-semibold"
                    >
                      {item.title}
                    </Typography>
                  </div>
                  <Typography variant="p" color="dark">
                    {item.description}
                  </Typography>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase360;
