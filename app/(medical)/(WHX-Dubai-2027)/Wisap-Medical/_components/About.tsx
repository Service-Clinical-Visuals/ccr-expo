"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const stats = [
  { value: "1959", label: "Founded in Germany" },
  { value: "ISO 13485", label: "EN ISO 13485:2016" },
  { value: "TÜV SÜD", label: "MDR EU & 93/42/EEC" },
];

/**
 * About Section
 *
 * ARCHITECTURAL REFERENCE:
 * - Two-column layout: stacked on mobile & tablet (<=1035px), side-by-side from 1036px (`min-[1036px]:flex-row`).
 * - Left: Pill badge, H2 heading, descriptive copy, horizontal divider, 3-column stats row, and outline CTA button.
 * - Right: Rounded 16:10 image frame (`/medical/Wisap Medical/about.webp`).
 */
const About = () => {
  return (
    <section
      id="about"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1036px]:flex-row items-center gap-10 min-[1036px]:gap-12 xl:gap-14 min-[2500px]:gap-20 min-[3800px]:gap-28 w-full">
          {/* Left Column: Content & Stats */}
          <div
            className="w-full min-[1036px]:w-1/2 flex flex-col items-start gap-5 min-[2500px]:gap-8 min-[3800px]:gap-10"
            data-aos="fade-right"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2.5 min-[2500px]:gap-4 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-full bg-[#4CA42F]/10 border border-[#4CA42F]/25">
              <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-[#4CA42F] shrink-0" />
              <span className="font-semibold uppercase tracking-[0.3px] text-[#4CA42F]">
                Since 1959 · Brunnthal / Munich · Made in Germany
              </span>
            </div>

            <Typography
              variant="h2"
              color="dark"
              className="leading-[1.42] tracking-[0.005em]"
            >
              Pioneering Advanced German MedTech for Modern Minimally Invasive Surgical Solutions
            </Typography>

            <Typography
              variant="p"
              color="body"
              className="leading-[1.5] tracking-[0.005em]"
            >
              Founded on the pioneering legacy of Prof. Dr. Kurt Semm, a key figure in modern laparoscopy, WISAP combines German engineering excellence with clinical expertise to develop innovative, modular medical systems. Specialising in solutions for gynecology and general surgery, the company delivers precision-engineered technologies that support minimally invasive procedures and meet the evolving needs of healthcare professionals worldwide.
            </Typography>

            {/* Divider */}
            <div className="w-full h-px bg-[#D4D4D4] my-1 min-[2500px]:my-2" />

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 min-[2500px]:gap-12 w-full">
              {stats.map((item) => (
                <div key={item.value} className="flex flex-col gap-1">
                  <Typography
                    variant="h2"
                    color="dark"
                    weight="bold"
                    className="leading-[1.33] whitespace-nowrap"
                  >
                    {item.value}
                  </Typography>
                  <span className="text-[#94A3B8] text-xs sm:text-xs min-[2500px]:text-lg min-[3800px]:text-2xl leading-[1.33]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-2 min-[2500px]:pt-4">
              <Button
                text="Discover Our Systems"
                variant="outline-primary"
                href="#products"
              />
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="w-full min-[1036px]:w-1/2" data-aos="fade-left">
            <div className="relative w-full aspect-[16/10] rounded-[10px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[24px] overflow-hidden shadow-sm border border-gray-200/80 group">
              <img
                src="/medical/Wisap Medical/about.webp"
                alt="WISAP Medical Technology trade booth and team"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
