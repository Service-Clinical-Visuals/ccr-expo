"use client";

import React from "react";
import { Check } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const portfolioFeatures = [
  {
    title: "29 Plate Families",
    description:
      "Extensive plate solutions designed for different anatomical areas and fracture management needs.",
  },
  {
    title: "8 Screw Families",
    description:
      "Versatile screw systems offering reliable fixation across various surgical applications.",
  },
  {
    title: "Comprehensive Fracture Solutions",
    description:
      "Supporting the treatment of a wide range of common fractures.",
  },
];

/**
 * ImplantPortfolio Section ("Comprehensive Implant Portfolio")
 *
 * Split crimson (#9F0215) & light-grey (#F5F5F5) background on desktop (1036px+),
 * stacking cleanly on mobile and tablet (up to 1035px).
 * Video uses standard `aspect-video` (16:9) with `DynamicVideoPlayer type="short-1"`.
 */
const ImplantPortfolio = () => {
  return (
    <section
      id="portfolio"
      className="w-full relative overflow-hidden bg-[#9F0215] min-[1300px]:bg-[#F5F5F5]"
    >
      {/* Left Crimson Backdrop on Desktop (1300px+) */}
      <div className="hidden min-[1300px]:block absolute inset-y-0 left-0 w-[41.5%] bg-[#9F0215] z-0" />

      <div className="custom-container relative z-10 py-14 sm:py-16 xl:py-20 min-[2500px]:py-28 min-[3800px]:py-36">
        <div className="flex flex-col min-[1300px]:flex-row items-center gap-8 lg:gap-10 xl:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
          {/* Left Column (~36% on desktop): White Copy & Checklist */}
          <div
            className="w-full min-[1300px]:w-[36%] flex flex-col gap-5 sm:gap-6 min-[2500px]:gap-8 min-[3800px]:gap-12 text-white"
            data-aos="fade-right"
          >
            <div className="space-y-3 sm:space-y-4">
              <Typography variant="h2" color="white" className="capitalize">
                Comprehensive Implant Portfolio
              </Typography>
              <div className="w-full h-px bg-white/25" />
            </div>

            <Typography variant="p" color="white" className="text-white/95 leading-[1.5]">
              Genostis offers an extensive and continuously evolving portfolio of
              osteosynthesis implant systems, developed to support a wide range
              of orthopaedic procedures.
            </Typography>

            <div className="flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9">
              {portfolioFeatures.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <div className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5 min-[2500px]:mt-1 text-[#9F0215] shadow-sm">
                    <Check
                      className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7"
                      strokeWidth={3}
                    />
                  </div>
                  <p className="leading-[1.5] text-white/95">
                    <strong className="font-semibold text-white">
                      {item.title}
                    </strong>{" "}
                    – {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-white/25" />

            <Typography variant="p" color="white" className="text-white/95 leading-[1.5]">
              With a strong foundation in established technology and Swiss
              precision manufacturing, our solutions combine reliable fixation,
              surgical versatility, and cost-effective performance.
            </Typography>

            <div className="pt-1">
              <Button
                text="Explore Our Products"
                href="#manufacturing"
                variant="white"
                sweepColor="grey"
                showIcon={true}
              />
            </div>
          </div>

          {/* Right Column (~64% on desktop): 16:9 Video Player */}
          <div
            className="w-full min-[1300px]:w-[64%]"
            data-aos="fade-left"
          >
            <div className="w-full aspect-video relative overflow-hidden rounded-[20px] min-[2500px]:rounded-[30px] min-[3800px]:rounded-[40px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] bg-[#1E272B]">
              <DynamicVideoPlayer
                type="short-1"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImplantPortfolio;
