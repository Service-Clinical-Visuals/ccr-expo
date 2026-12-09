"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function Video360() {
  return (
    <section className="geratherm-bg-diamonds relative w-full overflow-hidden py-14 sm:py-16 xl:py-[3vw]">
      <div className="custom-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 xl:mb-[1.9vw]" data-aos="fade-up">
          <div className="max-w-[44em]">
            <Eyebrow className="mb-3 xl:mb-[1vw]">Interactive 360° Hardware Inspection</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-[1.2vw]">
              PFTstik from every clinical angle.
            </h2>
            <p className="section-text font-body text-[var(--body)] max-w-[41em]">
              Scrub through the 360° studio view to inspect the lockable 60° swiveling arm, integrated shutter flow
              unit, and compact USB control box.
            </p>
          </div>
          <Button href="#products" className="self-start md:self-auto md:mb-[3.6em]">
            Explore Product
          </Button>
        </div>

        <div
          className="relative w-full aspect-video rounded-[16px] overflow-hidden bg-white shadow-[0_20px_50px_-30px_rgba(6,104,179,0.45)]"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <DynamicVideoPlayer type="360" className="absolute inset-0 w-full h-full object-contain" />
        </div>
      </div>
    </section>
  );
}
