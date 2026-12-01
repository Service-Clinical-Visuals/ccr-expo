"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import SectionHeader from "./SectionHeader";

export default function Experience360() {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-[#F4F4F4] bg-[url('/medical/telic/bg.webp')] bg-cover bg-center bg-no-repeat overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        <SectionHeader
          eyebrow="360° SECTION"
          title="Designed for Precision and Ease of Use"
          description="Explore the Blayco MB100 disposable electrosurgical pencil, featuring an ergonomic design, fingertip controls, and a removable 70 mm blade electrode."
          align="center"
        />

        {/* 360° Video Player Container */}
        <div
          className="w-full lg:max-w-[70%] mx-auto aspect-video relative overflow-hidden rounded-[6px] 2k:rounded-[12px] 4k:rounded-[18px] mt-10 sm:mt-14 2k:mt-20 4k:mt-28"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer
            type="360"
            className="w-full h-full aspect-video object-contain"
          />
        </div>
      </div>
    </section>
  );
}
