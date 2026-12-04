"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import { Check } from "lucide-react";

const advantages = [
  {
    title: "Durable Blade Materials:",
    description: "AISI-304 stainless steel for strength and durability.",
  },
  {
    title: "Removable Fibre Optics:",
    description: "Easy maintenance and convenient handling.",
  },
  {
    title: "Multiple Blade Sizes:",
    description: "Macintosh 0–4 and Miller 00–4 options.",
  },
];

/**
 * LaryngoscopeVideo Section (Video Clip 02)
 */
const LaryngoscopeVideo = () => {
  return (
    <section
      id="advantages"
      className="w-full py-16 xl:py-24 bg-[#F5F5F5] overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="leading-[1.4]">
            Fibre Optic Removable Laryngoscope
          </Typography>
          <Typography variant="p" color="muted" className="leading-relaxed">
            The Fibre Optic Removable Laryngoscope is designed to combine
            precision engineering, durable materials, and adaptable illumination
            technology for safe and efficient professional airway management in
            diverse clinical settings.
          </Typography>
        </div>

        {/* Two-Column Content (tablet/stacked layout kept up to 1300px) */}
        <div className="w-full mt-10 sm:mt-12 flex flex-col min-[1301px]:flex-row items-center gap-8">
          {/* Left Column: Video Clip 02 */}
          <div
            className="w-full min-[1301px]:w-[66%] relative aspect-video overflow-hidden rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] shadow-[0_3px_8px_rgba(0,0,0,0.24)]"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-2"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Right Column: Key Product Advantages Card */}
          <div
            className="w-full min-[1301px]:w-[34%] bg-white rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-6 sm:p-8 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col justify-between gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8"
            data-aos="fade-left"
          >
            <div className="space-y-4 min-[2500px]:space-y-6 min-[3800px]:space-y-8">
              <Typography
                variant="h3"
                color="dark"
                className="capitalize text-[1.5rem] sm:text-[1.75rem]"
              >
                Key Product Advantages:
              </Typography>

              <div className="w-full h-px bg-black/25" />

              <Typography variant="p" color="muted" className="leading-relaxed">
                Engineered with attention to functionality and durability, the
                system offers both Xenon and LED lighting options with 2.5V
                bulbs for enhanced clinical visibility.
              </Typography>

              <div className="flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9">
                {advantages.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                  >
                    <div className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 rounded-full bg-[#124379] flex items-center justify-center shrink-0 mt-0.5 min-[2500px]:mt-1 text-white shadow-sm">
                      <Check
                        className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7"
                        strokeWidth={3}
                      />
                    </div>
                    <p className="leading-relaxed text-[#4A4A4A]">
                      <strong className="font-semibold text-[#2A2A2A]">
                        {item.title}
                      </strong>{" "}
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="w-full h-px bg-black/25" />

              <Typography variant="p" color="muted" className="leading-relaxed">
                The German Green System hook-on connection follows the ISO
                7376/3 standard, providing compatibility with appropriately
                specified handles.
              </Typography>
            </div>

            <div className="pt-2">
              <Button
                text="View Product Specifications"
                variant="secondary"
                href="#products"
                showIcon={true}
                className="!rounded-[30px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LaryngoscopeVideo;
