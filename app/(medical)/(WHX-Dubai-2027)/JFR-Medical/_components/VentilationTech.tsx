"use client";

import React from "react";
import { SlidersHorizontal, Radio, Wind, BellRing } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const features = [
  {
    text: "Multiple ventilation modes for different therapy requirements.",
    Icon: SlidersHorizontal,
    iconColor: "text-[#00527F]",
  },
  {
    text: "Intelligent OSA/CSA detection technology.",
    Icon: Radio,
    iconColor: "text-[#00527F]",
  },
  {
    text: "Target volume and target minute volume support.",
    Icon: Wind,
    iconColor: "text-[#00527F]",
  },
  {
    text: "12 integrated alarm functions for enhanced monitoring.",
    Icon: BellRing,
    iconColor: "text-[#A00013]",
  },
];

const VentilationTech = () => {
  return (
    <section
      id="ventilation-tech"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F4F4F4] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse xl:flex-row items-center gap-8 xl:gap-12 min-[2500px]:gap-16 w-full">
          {/* Left Column: Video Clip 01 */}
          <div
            className="w-full xl:w-1/2 relative aspect-video overflow-hidden"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

          {/* Right Column: Content & Features */}
          <div
            className="w-full xl:w-1/2 flex flex-col gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
                <span className="w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full bg-[#D82528] shrink-0" />
                <Typography variant="eyebrow" color="dark">
                  ADVANCED VENTILATION TECHNOLOGY
                </Typography>
              </div>
              <Typography variant="h2" color="dark" className="leading-snug">
                Intelligent Respiratory Support, Designed Around Patient Needs.
              </Typography>
            </div>

            <Typography
              variant="p"
              color="secondary"
              className="leading-relaxed text-[#111111]"
            >
              The JETNOVA V Series combines advanced ventilation technology,
              intelligent OSA/CSA detection and versatile therapy modes to
              support diverse respiratory care needs. Its intuitive touchscreen,
              integrated monitoring and advanced connectivity deliver a flexible,
              user-friendly experience for modern respiratory therapy.
            </Typography>

            <div className="flex flex-col gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7">
              {features.map(({ text, Icon, iconColor }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <Icon
                    className={`w-[18px] h-[18px] min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 shrink-0 ${iconColor}`}
                    strokeWidth={2}
                  />
                  <Typography
                    variant="p"
                    color="secondary"
                    className="text-[#111111] leading-snug"
                  >
                    {text}
                  </Typography>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button text="Explore Product" href="#downloads" variant="primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VentilationTech;
