"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-[#000642] text-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 min-[2500px]:gap-16">
          {/* Left on desktop / Second on mobile & tablet: 360° Video Player */}
          <div
            className="order-2 lg:order-1 w-full lg:w-[57%] relative aspect-video overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[40px]"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="360"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

          {/* Right on desktop / First on mobile & tablet: Description */}
          <div
            className="order-1 lg:order-2 w-full lg:w-[43%] flex flex-col gap-4 min-[2500px]:gap-6"
            data-aos="fade-left"
          >
            <Typography variant="eyebrow" color="primary-light">
              ADVANCED RESPIRATORY CARE
            </Typography>

            <Typography variant="h2" color="white">
              Intelligent Ventilation Solutions Designed to Support Critical
              Patient Care
            </Typography>

            <Typography variant="p" color="white" className="text-white/90">
              Viatore is an advanced mechanical ventilator developed by INBENTUS
              to deliver reliable respiratory support. Designed for critical
              care environments, it combines intelligent ventilation technology,
              versatile operating modes and an intuitive interface to support
              healthcare professionals in patient management.
            </Typography>

            <Typography variant="p" color="white" className="text-white/90">
              Provides advanced ventilation support for patients requiring
              respiratory assistance, with versatile modes to meet diverse
              clinical needs. Featuring an intuitive interface for efficient
              operation and monitoring, it combines innovative technology with
              reliable performance for demanding healthcare environments.
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience360;
