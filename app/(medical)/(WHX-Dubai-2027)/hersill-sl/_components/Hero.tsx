"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * Hero Section
 *
 * Full-viewport rounded hero banner with unobstructed background video
 * (strictly no colour, dark, or gradient overlays).
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="w-full h-screen min-h-screen min-h-[100dvh] flex flex-col pt-[84px] sm:pt-[96px] md:pt-[100px] min-[1036px]:pt-[108px] min-[2000px]:pt-[118px] min-[2500px]:pt-[176px] min-[3800px]:pt-[275px] pb-3 sm:pb-4 lg:pb-5 min-[2500px]:pb-6 min-[3800px]:pb-10 bg-white overflow-hidden"
    >
      <div className="custom-container h-full flex flex-col">
        <div
          className="relative w-full h-full flex-1 rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] overflow-hidden shadow-2xl flex flex-col justify-end p-6 sm:p-10 lg:p-14 min-[2500px]:p-20 min-[3800px]:p-28"
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          {/* Background Video using DynamicVideoPlayer (no overlay colors) */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <DynamicVideoPlayer
              className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
              type="banner"
            />
          </div>

          {/* Bottom Content Area */}
          <div
            className="relative z-20 w-full max-w-full xl:max-w-[70%] text-left space-y-5 sm:space-y-6 pointer-events-auto pb-2 sm:pb-4 lg:pb-6 min-[2500px]:pb-10 min-[3800px]:pb-16"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <Typography
              variant="h1"
              color="white"
              className="leading-[1.35] capitalize w-full max-w-full xl:max-w-[65%]"
            >
              Advancing Healthcare Through Medical Innovation
            </Typography>

            <div className="pt-1">
              <Button
                text="Explore Our Products"
                variant="white"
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
