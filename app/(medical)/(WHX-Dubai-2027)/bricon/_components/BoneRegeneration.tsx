"use client";

import React from "react";
import { Check } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const regenerationPoints = [
  {
    title: "Bone Regeneration:",
    description: "Supports new bone formation through its bioactive composition.",
  },
  {
    title: "Osteoconductive Properties:",
    description: "Provides a supporting scaffold for new bone formation.",
  },
  {
    title: "Controlled Resorption:",
    description:
      "Supports controlled material breakdown and gradual bone replacement throughout the natural healing process.",
  },
];

const BoneRegeneration = () => {
  return (
    <section
      id="advanced-regeneration"
      className="w-full py-12 sm:py-16 xl:py-20 bg-white overflow-hidden relative"
    >
      {/* Top Magenta Split Background Band */}
      <div className="absolute top-0 left-0 right-0 h-[190px] sm:h-[240px] lg:h-[267px] min-[2500px]:h-[380px] min-[3800px]:h-[500px] bg-[#841C66] bg-[url('/medical/bricon/bg.webp')] bg-cover bg-center bg-no-repeat z-0" />

      <div className="custom-container relative z-10">
        <div className="flex flex-col-reverse min-[1301px]:flex-row items-center gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16 w-full">
          {/* Left Column: Video Clip 02 (65%) */}
          <div
            className="w-full min-[1301px]:w-[65%] relative aspect-video overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] bg-black/15"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-2"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Right Column: Advanced Bone Regeneration Card (35%) */}
          <div
            className="w-full min-[1301px]:w-[35%] bg-white rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-6 sm:p-8 min-[2500px]:p-12 min-[3800px]:p-16 flex flex-col justify-between gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9"
            data-aos="fade-left"
          >
            <div className="flex flex-col gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8">
              <div>
                <Typography variant="h2" color="dark" className="capitalize tracking-tight">
                  Advanced Bone Regeneration
                </Typography>
                <div className="w-full h-px bg-black/24 mt-3 min-[2500px]:mt-5 min-[3800px]:mt-7" />
              </div>

              <Typography variant="p" color="muted" className="leading-relaxed">
                INION BioRestore™ is a synthetic bone replacement material made from degradable bioactive glass, designed to support bone regeneration and the treatment of bone defects.
              </Typography>

              <div className="flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8">
                {regenerationPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                  >
                    <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-14 min-[3800px]:h-14 rounded-full bg-[#7EBA27] flex items-center justify-center shrink-0 mt-0.5 min-[2500px]:mt-1 text-white shadow-sm">
                      <Check
                        className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8"
                        strokeWidth={3}
                      />
                    </div>
                    <p className="leading-relaxed text-[#4A4A4A]">
                      <strong className="text-[#2A2A2A] font-semibold">
                        {point.title}
                      </strong>{" "}
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="w-full h-px bg-black/24 my-1 min-[2500px]:my-2" />

              <Typography variant="p" color="muted" className="leading-relaxed">
                Its unique composition encourages the formation of new bone while gradually degrading within the body.
              </Typography>
            </div>

            <div className="pt-1">
              <Button text="Explore INION BioRestore™" href="#experience-360" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BoneRegeneration;
