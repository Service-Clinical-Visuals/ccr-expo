"use client";

import React from "react";
import Typography from "./Typography";

/**
 * Sterile Packaging Section ("Sterile Packaging. Swiss Precision.")
 *
 * Light grey (#F5F5F5) section with centered 70% header measure and
 * wide rounded cleanroom photography.
 */
const SterilePackaging = () => {
  return (
    <section
      id="sterile-packaging"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F5F5F5] overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header (xl:max-w-[70%]) */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 sm:space-y-4 min-[2500px]:space-y-6"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="capitalize">
            Sterile Packaging. Swiss Precision.
          </Typography>
          <Typography variant="p" color="muted" className="leading-[1.5]">
            Genostis Services is the contract sterile packaging partner for
            medical device manufacturers. In our ISO 7 / ISO 8 cleanroom in
            Derendingen, we clean, pack, mark and label your devices, manage
            sterilization and deliver sterile product, ready to ship.
          </Typography>
        </div>

        {/* Cleanroom Image */}
        <div
          className="w-full mt-10 sm:mt-12 min-[2500px]:mt-16 min-[3800px]:mt-24 aspect-[1680/709] rounded-[36px] sm:rounded-[64px] lg:rounded-[96px] xl:rounded-[117px] min-[2500px]:rounded-[150px] min-[3800px]:rounded-[200px] overflow-hidden shadow-sm group cursor-pointer"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <img
            src="/medical/Genostis AG/sterile.webp"
            alt="Genostis ISO 7 / ISO 8 cleanroom sterile packaging in Derendingen"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};

export default SterilePackaging;
