"use client";

import React from "react";
import { Wifi, ChartNoAxesCombined } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const SimCardIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18 2h-8L4 8v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 2v16H6V8.83L10.83 4H18zM7 17h2v2H7v-2zm8 0h2v2h-2v-2zm-8-6h2v4H7v-4zm4 4h2v4h-2v-4zm0-4h2v2h-2v-2zm4 0h2v4h-2v-4z" />
  </svg>
);

const BatteryChargingVerticalIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4zM15 20H9V6h6v14zm-2-9h-1.5l1-3.5L9.5 13H11l-1 3.5L13 11z" />
  </svg>
);

const connectedFeatures = [
  {
    text: "Integrated Bluetooth and Wi-Fi connectivity.",
    Icon: Wifi,
  },
  {
    text: "Intelligent OSA/CSA detection technology.",
    Icon: SimCardIcon,
  },
  {
    text: "Target volume and target minute volume support.",
    Icon: ChartNoAxesCombined,
  },
  {
    text: "12 integrated alarm functions for enhanced monitoring.",
    Icon: BatteryChargingVerticalIcon,
  },
];

const ConnectedCare = () => {
  return (
    <section
      id="connected-care"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F4F4F4] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col xl:flex-row items-center gap-8 xl:gap-12 min-[2500px]:gap-16 w-full">
          {/* Left Column: Text & Checklist */}
          <div
            className="w-full xl:w-[35%] flex flex-col gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-right"
          >
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
                <span className="w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full bg-[#D82528] shrink-0" />
                <Typography variant="eyebrow" color="dark">
                  CONNECTED RESPIRATORY CARE
                </Typography>
              </div>
              <Typography variant="h2" color="dark" className="leading-snug">
                Smarter Connectivity. More Flexible Respiratory Care.
              </Typography>
            </div>

            <Typography
              variant="p"
              color="secondary"
              className="leading-relaxed text-[#111111]"
            >
              Designed for modern respiratory care, the JETNOVA V Series
              integrates wireless connectivity and intelligent monitoring
              features. Its Bluetooth, Wi-Fi and cellular capabilities support
              connected device applications and remote usage monitoring in
              suitable configurations.
            </Typography>

            <div className="flex flex-col gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7">
              {connectedFeatures.map(({ text, Icon }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <Icon
                    className="w-[18px] h-[18px] min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 shrink-0 text-[#D82528]"
                    strokeWidth={2}
                  />
                  <Typography
                    variant="p"
                    color="secondary"
                    className="text-[#111111] leading-snug"
                  >
                    {text}
                  </Typography>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button text="Explore Product" href="#products" variant="primary" />
            </div>
          </div>

          {/* Right Column: Video Clip 02 */}
          <div
            className="w-full xl:w-[65%] relative aspect-video overflow-hidden"
            data-aos="fade-left"
          >
            <DynamicVideoPlayer
              type="short-2"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConnectedCare;
