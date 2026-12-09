"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * ManufacturerQuality Section (Video 02)
 *
 * - Dark charcoal `#373737` background.
 * - Stacks on mobile & tablet (up to 1035px), side-by-side from 1036px.
 * - Left (~64%): `aspect-video` (16:9) `DynamicVideoPlayer` (`type="short-2"`).
 * - Right (~36%): Red vertical bar, eyebrow, heading, two paragraphs, `know More` button.
 */
const ManufacturerQuality = () => {
  return (
    <section
      id="manufacturer-quality"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#373737] overflow-hidden text-white"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse xl:flex-row items-center gap-10 xl:gap-10 xl:gap-14 min-[2500px]:gap-20">
          {/* Left Column: Video 02 (16:9 aspect-video, no borders, no cropping) */}
          <div className="w-full xl:w-[64%]" data-aos="fade-right">
            <div className="relative w-full aspect-video rounded-[6px] min-[2500px]:rounded-[12px] overflow-hidden shadow-2xl">
              <DynamicVideoPlayer
                type="short-2"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right Column: Quality From The Manufacturer */}
          <div
            className="w-full xl:w-[36%] flex flex-col gap-5 min-[2500px]:gap-8"
            data-aos="fade-left"
          >
            {/* Accent Bar + Eyebrow + Heading */}
            <div className="flex items-stretch gap-4 sm:gap-5 min-[2500px]:gap-7">
              <div className="w-[6px] min-[2500px]:w-[9px] min-[3800px]:w-[12px] bg-[#D20202] shrink-0" />
              <div className="flex flex-col justify-center gap-2 min-[2500px]:gap-3">
                <Typography
                  variant="h4"
                  color="white"
                  className="uppercase tracking-wide"
                >
                  QUALITY FROM THE MANUFACTURER .
                </Typography>
                <Typography variant="h2" color="white">
                  Precision, Quality &amp; Reliability in General Surgery
                </Typography>
              </div>
            </div>

            <Typography variant="p" color="white" className="text-white/90">
              Based in Tuttlingen, Germany, Nopa Instruments combines decades of
              manufacturing experience, continuous innovation and strict quality
              standards to deliver high-quality surgical scissors, needle holders,
              atraumatic forceps and other instruments for modern medical practice.
            </Typography>

            <Typography variant="p" color="white" className="text-white/90">
              Through close collaboration with medical professionals, advanced
              manufacturing processes and certified quality assurance (ISO 13485 in
              accordance with MDR (EU) 2017/745), we provide practical and reliable
              instruments. With distribution in over 120 countries, Nopa is a trusted
              partner for hospitals, clinics and medical practices worldwide.
            </Typography>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button text="know More" href="#exhibitions" variant="primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturerQuality;
