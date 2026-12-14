"use client";

import React from "react";
import { ShieldCheck, Target, Award } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import SectionBadge from "./SectionBadge";

const AnatomicalIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 28 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 4c-2.8 0-5 2.2-5 4.8 0 1.8 1 3.3 2.5 4.1.6.3 1 1 1 1.7V26c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5V16.5c0-1.1.9-2 2-2h3.5c2.2 0 4-1.8 4-4s-1.8-4-4-4c-.9 0-1.7.3-2.4.8-.5.4-1.2.4-1.7 0C12.7 5 11 4 9 4Z" />
    <path d="M5 13h17" />
  </svg>
);

const stabilityFeatures = [
  {
    icon: AnatomicalIcon,
    label: "Anatomical Implant Configuration",
  },
  {
    icon: ShieldCheck,
    label: "Stable Fracture Fixation",
  },
  {
    icon: Target,
    label: "Precision Locking Technology",
  },
  {
    icon: Award,
    label: "Reliable Implant Performance",
  },
];

const StabilityVideo = () => {
  return (
    <section
      id="production"
      className="w-full pt-16 pb-24 xl:pt-24 xl:pb-36 uw:pt-32 uw:pb-48 fk:pt-44 fk:pb-64 bg-[#F1F1F1] relative overflow-hidden"
    >
      {/* Decorative Curve Image */}
      <img
        src="/medical/MedCare/curve.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 lg:bottom-2 uw:bottom-4 fk:bottom-6 left-0 w-[85%] lg:w-[54%] h-auto object-contain z-0"
      />

      <div className="custom-container relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-12 uw:gap-20 fk:gap-28">
          {/* Left Content (38% on >=1036px) */}
          <div
            className="w-full lg:w-[38%] flex flex-col items-start gap-5 sm:gap-6 uw:gap-8 fk:gap-12"
            data-aos="fade-right"
          >
            <SectionBadge label="ENGINEERED FOR STABILITY" />

            <Typography
              variant="h2"
              color="black"
              className="leading-[1.38] tracking-tight"
            >
              Advanced Fixation for Trochanteric Fractures
            </Typography>

            <Typography
              variant="p"
              color="black"
              className="leading-[1.75]"
            >
              The Y-Trochanteric Nail System is designed to support stable
              fracture fixation through an anatomically considered implant
              design and precision-engineered components.
            </Typography>

            {/* 4 Circular Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-3 xl:gap-4 uw:gap-6 fk:gap-8 w-full pt-1">
              {stabilityFeatures.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex flex-col items-center text-center gap-2.5 uw:gap-4"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 uw:w-24 uw:h-24 fk:w-32 fk:h-32 rounded-full bg-[#32325D] text-white flex items-center justify-center shadow-[0px_20px_40px_-10px_rgba(50,50,93,0.35),inset_0px_-2px_6px_rgba(10,37,64,0.35)] shrink-0">
                      <Icon
                        className="w-6 h-6 sm:w-7 sm:h-7 uw:w-10 uw:h-10 fk:w-14 fk:h-14"
                        strokeWidth={1.6}
                      />
                    </div>
                    <Typography
                      variant="p"
                      color="black"
                      className="text-xs sm:text-sm uw:text-lg fk:text-2xl leading-snug text-center"
                    >
                      {item.label}
                    </Typography>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Button text="Explore Product" href="#precision" />
            </div>
          </div>

          {/* Right Video Player (62% on >=1036px, 16:9 aspect-video) */}
          <div
            className="w-full lg:w-[62%]"
            data-aos="fade-left"
          >
            <div className="relative w-full aspect-video rounded-[5px] uw:rounded-[10px] overflow-hidden shadow-[0px_50px_100px_-20px_rgba(50,50,93,0.25),0px_30px_60px_-30px_rgba(0,0,0,0.3)]">
              <DynamicVideoPlayer
                type="short-1"
                className="w-full h-full object-contain"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-2px_6px_rgba(10,37,64,0.35)] z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StabilityVideo;
