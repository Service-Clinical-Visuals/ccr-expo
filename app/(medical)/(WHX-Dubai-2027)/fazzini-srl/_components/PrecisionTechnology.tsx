"use client";

import React from "react";
import Link from "next/link";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";

const PrecisionTechnology = () => {
  return (
    <section
      id="precision-technology"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 bg-[#F5F5F5] overflow-hidden"
    >
      <div className="custom-container">
        <div className="grid grid-cols-1 desk:grid-cols-12 gap-y-6 desk:gap-y-5 desk:gap-x-12 min-[2500px]:gap-x-16 items-center">
          {/* 1. Heading (First on mobile/tablet; top-right on desktop) */}
          <div
            className="desk:col-start-7 desk:col-span-6 desk:row-start-1 desk:self-end space-y-1.5 min-[2500px]:space-y-3"
            data-aos="fade-left"
          >
            <p className="text-[#177564] font-semibold uppercase tracking-wide">
              ENGINEERED FOR SURGICAL PRECISION
            </p>
            <Typography variant="h2" color="black" className="leading-[1.35]">
              Precision Technology. Confident Performance.
            </Typography>
          </div>

          {/* 2. Video Clip 01 (Second on mobile/tablet; left column on desktop) */}
          <div
            className="w-full relative aspect-video overflow-hidden desk:col-start-1 desk:col-span-6 desk:row-start-1 desk:row-span-2"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="w-full h-full aspect-video object-cover"
            />
          </div>

          {/* 3. Description & CTA (Third on mobile/tablet; bottom-right on desktop) */}
          <div
            className="desk:col-start-7 desk:col-span-6 desk:row-start-2 desk:self-start flex flex-col gap-5 min-[2500px]:gap-8"
            data-aos="fade-left"
          >
            <div className="space-y-4 min-[2500px]:space-y-6">
              <Typography variant="p" color="dark" className="leading-[1.75]">
                Experience advanced electrosurgical technology designed to deliver precise cutting and effective coagulation across a variety of surgical procedures. Fazzini&apos;s DIATROM range combines versatile monopolar and bipolar operating modes, intuitive control systems and adjustable power settings to support different clinical requirements. Engineered with a focus on performance, reliability and operational safety, these solutions help healthcare professionals achieve greater control and confidence throughout surgical applications.
              </Typography>
              <Typography variant="p" color="dark" className="leading-[1.75]">
                Designed for precise cutting and effective coagulation, the system combines monopolar and bipolar functions with intelligent power control. Its intuitive operation, reliable performance and enhanced safety features support efficient surgical procedures.
              </Typography>
            </div>

            <div className="pt-2">
              <Link
                href="#products"
                className="button btn-sweep inline-flex items-center justify-center bg-[#177564] text-white px-6 py-2.5 min-[2500px]:px-9 min-[2500px]:py-4 min-[3800px]:px-14 min-[3800px]:py-6 rounded-[5px] min-[2500px]:rounded-[8px] min-[3800px]:rounded-[12px] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-xs hover:shadow-md"
              >
                Explore Product
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrecisionTechnology;
