"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const Experience360 = () => {
  return (
    <section
      id="experience-360"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F5F5F5] bg-[url('/medical/elcon/bg.webp')] bg-cover bg-center bg-no-repeat overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 sm:space-y-4 min-[2500px]:space-y-6"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center justify-center gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
            <span className="w-8 sm:w-9 min-[2500px]:w-14 min-[3800px]:w-20 h-[4px] sm:h-[5px] min-[2500px]:h-[7px] min-[3800px]:h-[10px] bg-[#EA8C2B] rounded-full shrink-0" />
            <Typography
              variant="h4"
              color="primary"
              className="uppercase tracking-wide !font-bold"
            >
              360° SECTION
            </Typography>
          </div>

          <Typography variant="h2" color="dark">
            Discover Our Urology Instruments in Detail
          </Typography>

          <Typography variant="p" color="muted" className="mx-auto">
            Explore ELCON&apos;s comprehensive range of urology instruments, showcasing their
            precision engineering, thoughtful design and exceptional craftsmanship.
          </Typography>
        </div>

        {/* 16:9 360° Video Player */}
        <div
          className="w-full lg:max-w-[70%] mx-auto aspect-video relative overflow-hidden rounded-[6px] min-[2500px]:rounded-[12px] min-[3800px]:rounded-[16px]"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer
            type="360"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Experience360;
