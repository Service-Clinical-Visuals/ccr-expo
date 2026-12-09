"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

/**
 * Hero Section
 *
 * Full-viewport rounded banner card with clean header clearance.
 * Uses DynamicVideoPlayer (type="banner") with NO overlay colours so the
 * hero video remains completely clean and unobstructed.
 */
const Hero = () => {
  return (
    <section
      id="home"
      className="w-full h-screen min-h-screen min-h-[100dvh] flex flex-col pt-[72px] sm:pt-[80px] md:pt-[88px] min-[1036px]:pt-[94px] xl:pt-[98px] min-[2500px]:pt-[142px] min-[3800px]:pt-[215px] pb-4 sm:pb-5 lg:pb-6 min-[2500px]:pb-8 min-[3800px]:pb-12 bg-white overflow-hidden"
    >
      <div className="custom-container h-full flex flex-col">
        <div
          className="relative w-full h-full flex-1 rounded-[20px] min-[2500px]:rounded-[30px] min-[3800px]:rounded-[40px] overflow-hidden shadow-2xl flex flex-col justify-end p-6 sm:p-10 lg:p-14 min-[2500px]:p-20 min-[3800px]:p-28 bg-[#1E272B]"
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          {/* Background Video — No coloured overlays */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <DynamicVideoPlayer
              className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
              type="banner"
            />
          </div>

          {/* Bottom-Left Hero Copy positioned ~15% above bottom */}
          <div
            className="relative z-10 w-full max-w-full xl:max-w-[70%] text-left pointer-events-auto pb-[10vh] sm:pb-[12vh]"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <Typography
              variant="h1"
              color="white"
              className="leading-[1.5] drop-shadow-md"
            >
              Based on well-established technology.
              <br />
              Seamless transition.
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
