"use client";

import React from "react";
import { Gauge, ShieldAlert, Settings2 } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const validationCards = [
  {
    icon: Gauge,
    title: "Dynamic Pressure Calibration",
    description:
      "Every valve assembly is measured down to ±0.05 cmH2O precision using high-frequency piezo sensors for exact flow accuracy.",
  },
  {
    icon: ShieldAlert,
    title: "Ambulance Drop & Shock Validation",
    description:
      "Tested according to EN 1789 shock-resistant transport criteria, ensuring unbroken life-support function under violent impacts.",
  },
  {
    icon: Settings2,
    title: "Lowest Total Cost of Ownership (TCO)",
    description:
      "Tool-free component disassembly and extended maintenance intervals (up to 5 years) drastically minimize recurring hospital operational budgets.",
  },
];

const RespiratorySupport = () => {
  return (
    <section
      id="respiratory-support"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#143E75] text-white overflow-hidden"
    >
      <div className="custom-container">
        {/* Top Header Row */}
        <div
          className="flex flex-col split:flex-row split:items-end justify-between gap-6 mb-10 sm:mb-12 2k:mb-16"
          data-aos="fade-up"
        >
          <div className="w-full max-w-full xl:max-w-[75%] space-y-3 2k:space-y-4">
            <div className="flex items-center gap-3 2k:gap-4">
              <span className="w-11 h-1 2k:w-16 2k:h-1.5 4k:w-20 4k:h-2 bg-white shrink-0" />
              <Typography variant="eyebrow" color="white">
                DESIGNED FOR EVERY BREATH
              </Typography>
            </div>
            <Typography variant="h2" color="white">
              Advanced Respiratory Support with Intelligent Performance
            </Typography>
            <Typography variant="p" color="white" className="text-white/95">
              Experience the advanced capabilities of aXcent Medical&apos;s ICU
              ventilators, developed to support diverse respiratory care needs
              in critical care settings. Designed with flexible ventilation
              options, intuitive operation and advanced monitoring capabilities,
              these systems help healthcare professionals deliver appropriate
              respiratory support for patients across different age groups.
            </Typography>
          </div>

          <div className="shrink-0 self-start split:self-end">
            <Button
              text="Explore Product"
              href="#products"
              variant="outline-white"
              showIcon={false}
            />
          </div>
        </div>

        {/* Two-Column Split: 58% Video | 42% White Feature Cards */}
        <div className="flex flex-col split:flex-row items-center gap-8 split:gap-10 2k:gap-14 4k:gap-20">
          {/* Left: Video Player */}
          <div
            className="w-full split:w-[58%] aspect-video relative overflow-hidden rounded-[12px] 2k:rounded-[18px] 4k:rounded-[24px] shadow-2xl bg-white/5"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-2"
              className="absolute inset-0 w-full h-full aspect-video object-contain"
            />
          </div>

          {/* Right: 3 White Cards */}
          <div
            className="w-full split:w-[42%] flex flex-col gap-4 sm:gap-5 2k:gap-7 4k:gap-10"
            data-aos="fade-left"
          >
            {validationCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-[12px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[20px] p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-11 space-y-2 shadow-sm"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 2k:gap-4 4k:gap-6">
                    <Icon
                      className="w-4 h-4 sm:w-5 sm:h-5 2k:w-8 2k:h-8 4k:w-11 4k:h-11 text-[#006973] shrink-0"
                      strokeWidth={2}
                    />
                    <Typography variant="h4" color="black" className="font-semibold">
                      {card.title}
                    </Typography>
                  </div>
                  <Typography variant="p" color="dark">
                    {card.description}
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

export default RespiratorySupport;
