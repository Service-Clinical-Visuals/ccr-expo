"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import { Wind, Users, BatteryCharging } from "lucide-react";

const highlights = [
  {
    icon: Wind,
    text: "Operates independently of wall gas supplies through advanced integrated turbine technology.",
  },
  {
    icon: Users,
    text: "Supports adult, pediatric and neonatal patients with comprehensive ventilation capabilities.",
  },
  {
    icon: BatteryCharging,
    text: "Enables seamless patient transfers with compact design and extended battery autonomy.",
  },
];

const NextGenVentilation = () => {
  return (
    <section
      id="next-gen-ventilation"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-[#000642] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col wide:flex-row items-center gap-8 wide:gap-12 min-[2500px]:gap-16">
          {/* Left: Text & Feature Icons */}
          <div
            className="w-full wide:w-[43%] flex flex-col gap-5 min-[2500px]:gap-7"
            data-aos="fade-right"
          >
            <div className="space-y-2.5">
              <Typography variant="eyebrow" color="primary-light" className="block">
                NEXT-GENERATION VENTILATION
              </Typography>
              <Typography variant="h2" color="white">
                Seamless Respiratory Support From Emergency Transport to
                Intensive Care
              </Typography>
            </div>

            <Typography variant="p" color="white" className="text-white/90">
              VIATORE is a versatile mechanical ventilator engineered to deliver
              continuous respiratory care across diverse clinical environments.
              Its turbine-powered technology eliminates dependency on central
              medical gas supplies, while its compact design and advanced
              ventilation capabilities ensure reliable patient support during
              transport and critical care.
            </Typography>

            <div className="flex flex-col gap-4 min-[2500px]:gap-6 pt-1">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7"
                  >
                    <div className="w-8 h-8 min-[2500px]:w-12 min-[2500px]:h-12 min-[3800px]:w-16 min-[3800px]:h-16 rounded-lg border border-white/30 flex items-center justify-center shrink-0 mt-0.5 text-white">
                      <Icon
                        className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8"
                        strokeWidth={1.75}
                      />
                    </div>
                    <Typography variant="p" color="white" className="text-white/90">
                      {item.text}
                    </Typography>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Video 01 */}
          <div
            className="w-full wide:w-[57%] relative aspect-video overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[40px]"
            data-aos="fade-left"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NextGenVentilation;
