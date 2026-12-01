"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import SectionHeader from "./SectionHeader";
import Typography from "./Typography";
import Button from "./Button";

const features = [
  {
    title: "Ergonomic Design:",
    description: "Lightweight construction with a comfortable anatomical profile.",
  },
  {
    title: "Fingertip Control:",
    description: "Convenient controls for ease of operation.",
  },
  {
    title: "Flexible Connectivity:",
    description: "Supplied with a 5-metre cable and standard 3-pin connector.",
  },
];

export default function ProductOverview() {
  return (
    <section
      id="product-overview"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-[#F4F4F4] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-10 min-[1301px]:gap-12 xl:gap-16 2k:gap-24 4k:gap-32">
          {/* Left Column: Text & Bullet Points */}
          <div
            className="w-full min-[1301px]:w-[38%] flex flex-col gap-5 2k:gap-8 4k:gap-12"
            data-aos="fade-right"
          >
            <SectionHeader
              eyebrow="PRODUCT OVERVIEW"
              title="Blayco MB100 Electrosurgical Pencil"
              description="Discover the Blayco MB100, a lightweight and easy-to-use electrosurgical pencil designed with a comfortable anatomical profile, fingertip controls, and a 5-metre cable with a standard 3-pin connector. It comes equipped with a removable Blayco AB-80 70 mm blade active electrode."
              align="left"
            />

            <ul className="flex flex-col gap-4 2k:gap-6 4k:gap-9 pt-1">
              {features.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 2k:gap-5 4k:gap-8"
                >
                  <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 2k:w-5 2k:h-5 4k:w-8 4k:h-8 rounded-full bg-[#F36429] shrink-0 mt-1.5 2k:mt-2 4k:mt-3" />
                  <Typography
                    variant="p"
                    color="dark"
                    className="leading-relaxed"
                  >
                    <strong className="font-bold text-[#333333]">
                      {item.title}
                    </strong>{" "}
                    <span className="text-[#4B5563] text-inherit font-normal">
                      {item.description}
                    </span>
                  </Typography>
                </li>
              ))}
            </ul>

            <div className="pt-2 2k:pt-4 4k:pt-6">
              <Button text="Know More" href="#product-standards" />
            </div>
          </div>

          {/* Right Column: Video 01 */}
          <div
            className="w-full min-[1301px]:w-[62%]"
            data-aos="fade-left"
          >
            <div className="relative w-full aspect-video rounded-[6px] 2k:rounded-[12px] 4k:rounded-[18px] overflow-hidden">
              <DynamicVideoPlayer
                type="short-1"
                className="w-full h-full aspect-video object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
