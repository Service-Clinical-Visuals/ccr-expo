"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const specs = [
  {
    label: "Laser Cystoscopy Sheaths:",
    text: "For 4.0 mm endoscopes with 0° and 30° viewing.",
  },
  {
    label: "Working Length:",
    text: "300 mm.",
  },
  {
    label: "Visual Obturators:",
    text: "Compatible with 23 Ch. sheaths.",
  },
];

const CystoscopyTech = () => {
  return (
    <section
      id="cystoscopy-technology"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F5F5F5] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1300px]:flex-row items-center gap-8 min-[1300px]:gap-12 xl:gap-14 min-[2500px]:gap-20 min-[3800px]:gap-28">
          {/* Left Column (36% on desktop >=1300px) */}
          <div
            className="w-full min-[1300px]:w-[36%] flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-8 min-[3800px]:gap-10"
            data-aos="fade-right"
          >
            <div className="flex items-center gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7">
              <span className="w-[5px] sm:w-[6px] min-[2500px]:w-[8px] min-[3800px]:w-[11px] h-10 sm:h-12 min-[2500px]:h-16 min-[3800px]:h-22 bg-[#EA8C2B] rounded-[10px] shrink-0" />
              <Typography
                variant="h4"
                color="primary"
                className="uppercase tracking-wide !font-bold"
              >
                CYSTOSCOPY TECHNOLOGY
              </Typography>
            </div>

            <Typography variant="h2" color="dark">
              Precision-Engineered Solutions for Laser Cystoscopy
            </Typography>

            <Typography variant="p" color="muted">
              ELCON offers laser cystoscopy sheaths, visual obturators and working inserts,
              designed for precision, reliability and smooth handling during endoscopic
              procedures.
            </Typography>

            {/* Orange-Bordered Specifications Card */}
            <div className="bg-white border-[2px] sm:border-[3px] border-[#EA8C2B] rounded-[10px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[22px] p-5 sm:p-6 min-[2500px]:p-9 min-[3800px]:p-12 flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
              {specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 min-[1036px]:w-3 min-[1036px]:h-3 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-6 min-[3800px]:h-6 rounded-full bg-[#EA8C2B] shrink-0 mt-2 min-[2500px]:mt-3 min-[3800px]:mt-4" />
                  <p className="text-[#4B5563] !font-bold">
                    {spec.label} <span className="!font-normal text-[length:inherit]">{spec.text}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 min-[2500px]:pt-4 min-[3800px]:pt-6">
              <Button text="Explore More" href="#instrument-design" />
            </div>
          </div>

          {/* Right Column: Video Clip 01 (64% on desktop >=1300px) */}
          <div className="w-full min-[1300px]:w-[64%]" data-aos="fade-left">
            <div className="relative w-full aspect-video rounded-[6px] min-[2500px]:rounded-[12px] min-[3800px]:rounded-[16px] overflow-hidden">
              <DynamicVideoPlayer
                type="short-1"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CystoscopyTech;
