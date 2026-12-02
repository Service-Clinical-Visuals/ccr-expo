"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const InstrumentDesign = () => {
  return (
    <section
      id="instrument-design"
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
                INSTRUMENT DESIGN
              </Typography>
            </div>

            <Typography variant="h2" color="dark">
              Engineered for Smooth and Efficient Instrument Handling
            </Typography>

            <Typography variant="p" color="muted">
              The visual obturators are designed for compatibility with laser cystoscopy sheaths,
              supporting instrument access during endoscopic procedures. Their construction
              complements the cystoscopy system and helps provide a practical solution for
              procedural handling.
            </Typography>

            <Typography variant="p" color="muted">
              The laser working insert features an integrated working channel designed for laser
              applications. Together, these components support the functional requirements of laser
              cystoscopy, combining specialised instrument design with compatibility across the
              product range.
            </Typography>

            <div className="pt-2 min-[2500px]:pt-4 min-[3800px]:pt-6">
              <Button text="Explore More" href="#contact-cta" />
            </div>
          </div>

          {/* Right Column: Video Clip 02 (64% on desktop >=1300px) */}
          <div className="w-full min-[1300px]:w-[64%]" data-aos="fade-left">
            <div className="relative w-full aspect-video rounded-[6px] min-[2500px]:rounded-[12px] min-[3800px]:rounded-[16px] overflow-hidden">
              <DynamicVideoPlayer
                type="short-2"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstrumentDesign;
