"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const controlFeatures = [
  {
    number: "01",
    title: "Advanced Digital Interface",
    description:
      "Provides clear visibility of operating settings and essential controls for convenient use.",
  },
  {
    number: "02",
    title: "Adjustable Power Settings",
    description:
      "Allows flexible power adjustments to suit different surgical requirements.",
  },
  {
    number: "03",
    title: "Multiple Operating Modes",
    description:
      "Offers versatile functions to support a range of electrosurgical procedures.",
  },
];

const SmartControls = () => {
  return (
    <section
      id="smart-controls"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 bg-[#177564] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col desk:flex-row items-center gap-10 desk:gap-12 min-[2500px]:gap-16">
          {/* Left Column: Text + 01/02/03 List */}
          <div
            className="w-full desk:w-1/2 flex flex-col gap-6 min-[2500px]:gap-8"
            data-aos="fade-right"
          >
            <div className="space-y-2 min-[2500px]:space-y-4">
              <p className="text-white font-semibold uppercase tracking-wide">
                DESIGNED AROUND CLINICAL NEEDS
              </p>
              <Typography variant="h2" color="white" className="leading-[1.35]">
                Smart Controls. Seamless Operation.
              </Typography>
              <Typography variant="p" color="white" className="leading-[1.75] pt-2 text-white/95">
                Experience user-friendly electrosurgical technology with intuitive controls and versatile operating settings. Designed to simplify adjustments and provide convenient access to essential functions, the system supports smooth operation and dependable performance throughout surgical procedures.
              </Typography>
            </div>

            <div className="flex flex-col divide-y divide-white/25 pt-2">
              {controlFeatures.map((item) => (
                <div
                  key={item.number}
                  className="py-5 first:pt-2 last:pb-0 min-[2500px]:py-7 flex flex-col gap-1.5 min-[2500px]:gap-3"
                >
                  <div className="flex items-center gap-4 min-[2500px]:gap-6">
                    <span className="text-[1.5rem] min-[2500px]:text-[2.25rem] min-[3800px]:text-[3rem] font-bold font-[family-name:var(--font-primary)] tracking-[0.4px] text-white leading-none">
                      {item.number}
                    </span>
                    <Typography variant="h3" color="white" className="!font-medium">
                      {item.title}
                    </Typography>
                  </div>
                  <Typography variant="p" color="white" className="text-white/90 leading-[1.75]">
                    {item.description}
                  </Typography>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Video Clip 02 (16:9 aspect-video) */}
          <div
            className="w-full desk:w-1/2 relative aspect-video overflow-hidden"
            data-aos="fade-left"
          >
            <DynamicVideoPlayer
              type="short-2"
              className="w-full h-full aspect-video object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartControls;
