"use client";

import React from "react";
import Link from "next/link";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[100dvh] flex items-end overflow-hidden bg-black"
    >
      {/* Background Video - clean and unobstructed, no overlay colours */}
      <DynamicVideoPlayer
        type="banner"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />

      {/* Hero Content positioned 15% above the bottom of the screen */}
      <div className="custom-container relative z-10 pb-[15dvh]">
        <div
          className="w-full max-w-full xl:max-w-[70%] space-y-3 sm:space-y-4 min-[2500px]:space-y-6"
          data-aos="fade-up"
        >
          <p className="text-white font-semibold uppercase tracking-wider">
            MEDICAL EQUIPMENT · SINCE 1995
          </p>

          <Typography
            variant="h1"
            color="white"
            className="leading-[1.35] w-full max-w-full xl:max-w-[75%]"
          >
            Advancing Healthcare Through Quality Medical Equipment.
          </Typography>

          <div className="pt-2 sm:pt-3 min-[2500px]:pt-5">
            <Link
              href="#about"
              className="button btn-sweep inline-flex items-center justify-center bg-[#177564] text-white px-6 py-2.5 min-[2500px]:px-9 min-[2500px]:py-4 min-[3800px]:px-14 min-[3800px]:py-6 rounded-[5px] min-[2500px]:rounded-[8px] min-[3800px]:rounded-[12px] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-md"
            >
              Explore More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
