"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";
import SectionBadge from "./SectionBadge";

const Focus360 = () => {
  return (
    <section
      id="product-focus"
      className="w-full py-16 xl:py-24 uw:py-32 fk:py-44 bg-[#CED3DC] bg-[url('/medical/MedCare/bg.webp')] bg-cover bg-center bg-no-repeat overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse desk:flex-row items-center gap-10 xl:gap-14 uw:gap-20 fk:gap-28">
          {/* Left: 360° Video Player (16:9 aspect-video) */}
          <div
            className="w-full desk:w-[48%]"
            data-aos="fade-right"
          >
            <div className="relative w-full aspect-video rounded-[5px] uw:rounded-[10px] overflow-hidden shadow-[0px_50px_100px_-20px_rgba(50,50,93,0.25),0px_30px_60px_-30px_rgba(0,0,0,0.3)]">
              <DynamicVideoPlayer
                type="360"
                className="w-full h-full object-contain"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-2px_6px_rgba(10,37,64,0.35)] z-10"
              />
            </div>
          </div>

          {/* Right: Product Description */}
          <div
            className="w-full desk:w-[52%] flex flex-col items-start gap-5 sm:gap-6 uw:gap-8 fk:gap-12"
            data-aos="fade-left"
          >
            <SectionBadge label="PRODUCT IN FOCUS" />

            <Typography
              variant="h2"
              color="black"
              className="leading-[1.38] tracking-tight"
            >
              Explore the Y-Trochanteric Nail System in 360°
            </Typography>

            <div className="space-y-4 uw:space-y-6">
              <Typography
                variant="p"
                color="black"
                className="leading-[1.75]"
              >
                Discover the Y-Trochanteric Nail System from every angle.
                Designed for orthopaedic and trauma applications, this advanced
                implant system supports precise positioning, stable fixation and
                reliable fracture management.
              </Typography>

              <Typography
                variant="p"
                color="black"
                className="leading-[1.75]"
              >
                The Y-Trochanteric Nail System features an anatomical implant
                design for precise fracture fixation and reliable stability. Its
                advanced locking mechanism supports accurate positioning and
                helps surgeons achieve controlled, consistent fixation during
                orthopaedic procedures.
              </Typography>
            </div>

            <div className="pt-1">
              <Button text="Explore Product" href="#products" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Focus360;
