"use client";

import React from "react";
import { Wrench, Lock } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import SectionBadge from "./SectionBadge";

const engineeringHighlights = [
  {
    icon: Wrench,
    title: "Precision-Engineered Nail Design:",
    description:
      "Carefully designed implant geometry supports accurate positioning and alignment during surgical procedures.",
  },
  {
    icon: Lock,
    title: "Optimized Locking Components",
    description:
      "Specially designed locking elements help secure the implant components and support stable fracture fixation.",
  },
];

const PrecisionVideo = () => {
  return (
    <section
      id="precision"
      className="w-full py-16 xl:py-24 uw:py-32 fk:py-44 bg-[#CED3DC] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse desk:flex-row items-center gap-10 xl:gap-12 uw:gap-20 fk:gap-28">
          {/* Left Video Player (62% on >=1300px, 16:9 aspect-video) */}
          <div
            className="w-full desk:w-[62%]"
            data-aos="fade-right"
          >
            <div className="relative w-full aspect-video rounded-[5px] uw:rounded-[10px] overflow-hidden shadow-[0px_50px_100px_-20px_rgba(50,50,93,0.25),0px_30px_60px_-30px_rgba(0,0,0,0.3)]">
              <DynamicVideoPlayer
                type="short-2"
                className="w-full h-full object-contain"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-2px_6px_rgba(10,37,64,0.35)] z-10"
              />
            </div>
          </div>

          {/* Right Content (38% on >=1300px) */}
          <div
            className="w-full desk:w-[38%] flex flex-col items-start gap-5 sm:gap-6 uw:gap-8 fk:gap-12"
            data-aos="fade-left"
          >
            <SectionBadge label="PRECISION ENGINEERING" />

            <Typography
              variant="h2"
              color="black"
              className="leading-[1.38] tracking-tight"
            >
              Designed for Accuracy. Built for Stability.
            </Typography>

            <Typography
              variant="p"
              color="black"
              className="leading-[1.75]"
            >
              Explore the detailed construction of the Y-Trochanteric Nail
              System through advanced 3D visualization. From its nail design to
              the locking components, every element is engineered to support
              accurate positioning, secure fixation and dependable performance
              in orthopaedic procedures.
            </Typography>

            {/* Two Navy Feature Cards */}
            <div className="flex flex-col gap-4 uw:gap-6 fk:gap-8 w-full pt-1">
              {engineeringHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-[#2B3A67] text-white rounded-[10px] uw:rounded-[16px] px-6 py-4 sm:px-7 sm:py-5 uw:px-10 uw:py-7 fk:px-12 fk:py-9 shadow-[0px_30px_60px_-15px_rgba(50,50,93,0.3),inset_0px_-2px_6px_rgba(10,37,64,0.35)] flex flex-col gap-1.5 uw:gap-3"
                  >
                    <div className="flex items-center gap-2.5 uw:gap-4">
                      <Icon
                        className="w-4 h-4 uw:w-6 uw:h-6 fk:w-8 fk:h-8 text-white shrink-0"
                        strokeWidth={2}
                      />
                      <Typography
                        variant="h4"
                        color="white"
                        className="tracking-[0.01em]"
                      >
                        {item.title}
                      </Typography>
                    </div>
                    <Typography
                      variant="p"
                      color="white"
                      className="text-white/95 leading-[1.6]"
                    >
                      {item.description}
                    </Typography>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrecisionVideo;
