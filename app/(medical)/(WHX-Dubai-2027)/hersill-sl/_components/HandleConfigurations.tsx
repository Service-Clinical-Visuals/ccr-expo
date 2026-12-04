"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import { Check } from "lucide-react";

const handleOptions = [
  {
    title: "Standard Handle:",
    description:
      "Type-C configuration measuring Ø31 × 161 mm, providing a conventional handle option for professional use.",
  },
  {
    title: "Penlight Handle:",
    description:
      "Type-AA configuration measuring Ø21 × 161 mm, offering a slimmer and compact handle design.",
  },
];

/**
 * HandleConfigurations Section (Video Clip 01)
 */
const HandleConfigurations = () => {
  return (
    <section
      id="handle-options"
      className="w-full py-14 xl:py-20 bg-[#124379] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-8 min-[1301px]:gap-10 w-full">
          {/* Mobile & Tablet Heading (shown up to 1300px before video) */}
          <div className="w-full flex flex-col gap-4 min-[1301px]:hidden" data-aos="fade-up">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/25 self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
              <span className="uppercase tracking-wide font-medium text-white">
                Flexible Handle Configurations
              </span>
            </div>

            <Typography variant="h2" color="white" className="capitalize leading-tight">
              Reliable Abdominal Wall
            </Typography>
          </div>

          {/* Left Column: Video Clip 01 (65%) */}
          <div
            className="w-full min-[1301px]:w-[65%] relative aspect-video overflow-hidden rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] shadow-[0_3px_8px_rgba(0,0,0,0.24)]"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Right Column: Flexible Handle Configurations (35%) */}
          <div
            className="w-full min-[1301px]:w-[35%] flex flex-col gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8"
            data-aos="fade-left"
          >
            <div className="hidden min-[1301px]:flex flex-col gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 min-[2500px]:px-6 min-[2500px]:py-2.5 min-[3800px]:px-8 min-[3800px]:py-3.5 rounded-full border border-white/25 self-start">
                <span className="w-1.5 h-1.5 min-[2500px]:w-2.5 min-[2500px]:h-2.5 min-[3800px]:w-3.5 min-[3800px]:h-3.5 rounded-full bg-white shrink-0" />
                <span className="uppercase tracking-wide font-medium text-white">
                  Flexible Handle Configurations
                </span>
              </div>

              <Typography variant="h2" color="white" className="capitalize leading-tight">
                Reliable Abdominal Wall
              </Typography>

              <div className="w-full h-px bg-white/25" />
            </div>

            <Typography variant="p" color="white" className="text-white/95 leading-relaxed">
              Designed to accommodate different professional preferences, the
              Fibre Optic Removable Laryngoscope is available in multiple handle
              configurations and lighting options.
            </Typography>

            <div className="flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9">
              {handleOptions.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <div className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5 min-[2500px]:mt-1 text-[#124379] shadow-sm">
                    <Check
                      className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7"
                      strokeWidth={3}
                    />
                  </div>
                  <p className="leading-relaxed text-white/95">
                    <strong className="font-semibold text-white">
                      {item.title}
                    </strong>{" "}
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-white/25" />

            <Typography variant="p" color="white" className="text-white/95 leading-relaxed">
              Its durable construction, standardized connections, and reusable
              components make it a practical addition to medical equipment
              systems.
            </Typography>

            <div className="pt-2">
              <Button
                text="View Handle Options"
                variant="white"
                href="#advantages"
                showIcon={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HandleConfigurations;
