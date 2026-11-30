"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="w-full h-screen min-h-screen min-h-[100dvh] flex flex-col pt-[94px] sm:pt-[102px] md:pt-[108px] lg:pt-[116px] xl:pt-[120px] 2xl:pt-[124px] min-[2500px]:pt-[170px] min-[3800px]:pt-[265px] pb-3 sm:pb-4 lg:pb-5 min-[2500px]:pb-6 min-[3800px]:pb-10 bg-white overflow-hidden"
    >
      <div className="custom-container h-full flex flex-col">
        {/* Hero Banner Card: No coloured/dark/gradient overlays over the video */}
        <div
          className="relative w-full h-full flex-1 rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] overflow-hidden shadow-2xl flex flex-col justify-end p-6 sm:p-10 lg:p-14 min-[2500px]:p-20 min-[3800px]:p-28"
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          {/* Background Video using DynamicVideoPlayer */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <DynamicVideoPlayer
              className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
              type="banner"
            />
          </div>

          {/* Bottom Content Area: 15% above bottom of screen, constrained to xl:max-w-[70%] */}
          <div
            className="relative z-20 w-full max-w-full xl:max-w-[70%] text-left space-y-3 sm:space-y-4 min-[2500px]:space-y-6 min-[3800px]:space-y-8 pointer-events-auto pb-[12vh] sm:pb-[15vh]"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <Typography
              variant="h1"
              color="white"
              className="capitalize tracking-tight drop-shadow-sm"
            >
              German Medical Solutions
            </Typography>

            <Typography
              variant="p"
              color="white"
              className="text-white/95 leading-relaxed w-full max-w-full md:max-w-[85%] xl:max-w-[70%]"
            >
              Bricon delivers high-quality spinal implants through German engineering, medical innovation and clinical expertise.
            </Typography>

            <div className="pt-2 min-[2500px]:pt-4 min-[3800px]:pt-6">
              <Button
                text="Explore Our Products"
                href="#products"
                showIcon={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
