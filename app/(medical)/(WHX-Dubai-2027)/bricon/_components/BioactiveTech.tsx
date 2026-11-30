"use client";

import React from "react";
import { Check } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const bioactiveFeatures = [
  {
    title: "Bioactive Surface Formation:",
    description:
      "Forms silicon gel and calcium phosphate layers upon contact with body fluids.",
  },
  {
    title: "Osteostimulative Action:",
    description:
      "Stimulates osteoblast proliferation and differentiation to support bone development.",
  },
  {
    title: "Versatile Bone Support:",
    description:
      "Provides a porous scaffold that supports bone formation inside and around the material.",
  },
  {
    title: "Porous Structure:",
    description:
      "Allows fluids, cells and nutrients to flow through its structure.",
  },
];

const BioactiveTech = () => {
  return (
    <section
      id="bioactive-technology"
      className="w-full py-16 xl:py-24 bg-[#841C66] overflow-hidden relative text-white"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
        {/* Top Header Row */}
        <div
          className="flex flex-col md:flex-row md:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full max-w-full xl:max-w-[70%]">
            <Typography
              variant="h2"
              color="white"
              className="tracking-[0.02em] capitalize"
            >
              Innovative Bioactive Technology for Bone Regeneration
            </Typography>
            <Typography variant="p" color="white" className="text-white/90 leading-relaxed">
              INION BioRestore™ combines bioactive glass technology with a porous, degradable structure to support bone healing. Upon contact with body fluids, it forms layers that promote new bone formation.
            </Typography>
          </div>

          <div className="shrink-0 self-start md:self-center">
            <Button text="View Product Details" href="#advanced-regeneration" />
          </div>
        </div>

        {/* Two-Column Split: Video Left (58%) + Features Card Right (42%) (stacked up to 1300px) */}
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16 w-full">
          {/* Left Column: Media / Video (16:9) */}
          <div
            className="w-full min-[1301px]:w-[58%] relative aspect-video overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] bg-black/20"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Right Column: Additional Features White Card */}
          <div
            className="w-full min-[1301px]:w-[42%] bg-white text-[#2A2A2A] rounded-[20px] sm:rounded-[25px] min-[2500px]:rounded-[38px] min-[3800px]:rounded-[50px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-6 sm:p-8 min-[2500px]:p-12 min-[3800px]:p-16 flex flex-col justify-center"
            data-aos="fade-left"
          >
            <Typography variant="h3" color="dark" className="capitalize">
              Additional Features:
            </Typography>

            <div className="w-full h-px bg-black/24 my-4 min-[2500px]:my-6 min-[3800px]:my-8" />

            <Typography
              variant="p"
              color="muted"
              className="leading-relaxed mb-5 min-[2500px]:mb-8 min-[3800px]:mb-10"
            >
              Designed to gradually degrade and be replaced by newly formed bone, INION BioRestore™ provides a temporary supporting structure throughout the regeneration process.
            </Typography>

            <div className="flex flex-col gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9">
              {bioactiveFeatures.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-14 min-[3800px]:h-14 rounded-full bg-[#2F3F5A] flex items-center justify-center shrink-0 mt-0.5 min-[2500px]:mt-1 text-white shadow-sm">
                    <Check
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8"
                      strokeWidth={3}
                    />
                  </div>
                  <p className="leading-relaxed text-[#4A4A4A]">
                    <strong className="text-[#2A2A2A] font-semibold">
                      {item.title}
                    </strong>{" "}
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BioactiveTech;
