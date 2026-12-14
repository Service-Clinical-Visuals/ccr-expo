"use client";

import React from "react";
import { FaGear, FaIndustry } from "react-icons/fa6";
import Typography from "./Typography";
import Button from "./Button";
import SectionBadge from "./SectionBadge";

const aboutCards = [
  {
    icon: FaGear,
    title: "OEM-Partner",
    description:
      "As an OEM partner, we develop customized solutions that meet the highest quality standards and also provide a diverse range of products for the medical field.",
  },
  {
    icon: FaIndustry,
    title: "MedCare Solutions GmbH",
    description:
      "MedCare Solutions GmbH manufactures innovative orthopaedic implants and surgical instruments, providing practical solutions to support medical professionals.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="w-full py-16 xl:py-24 uw:py-32 fk:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-14 uw:gap-20 fk:gap-28">
          {/* Left Content (52% on >=1036px, full width stacked on <=1035px) */}
          <div
            className="w-full lg:w-[52%] flex flex-col items-start gap-5 sm:gap-6 uw:gap-8 fk:gap-12"
            data-aos="fade-right"
          >
            <SectionBadge label="ABOUT MEDCARE SOLUTIONS" />

            <Typography
              variant="h2"
              color="black"
              className="leading-[1.38] tracking-tight"
            >
              Advancing Surgical Care Through Precision and Innovation
            </Typography>

            <Typography
              variant="p"
              color="dark"
              className="leading-[1.75]"
            >
              MedCare Solutions is dedicated to providing high-quality orthopaedic
              implants and surgical instruments designed to meet the evolving
              needs of medical professionals. With a focus on precision
              engineering, product quality and dependable solutions, we support
              surgeons with products developed for demanding clinical
              applications.
            </Typography>

            {/* Two White Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 xl:gap-6 uw:gap-8 fk:gap-12 w-full pt-1">
              {aboutCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-white rounded-[5px] uw:rounded-[8px] shadow-[0px_3px_8px_rgba(0,0,0,0.24)] p-5 sm:p-6 uw:p-8 fk:p-12 flex flex-col gap-3 uw:gap-5 fk:gap-7"
                  >
                    <div className="flex items-start gap-3 uw:gap-4 fk:gap-6">
                      <Icon
                        className="w-8 h-8 sm:w-9 sm:h-9 uw:w-12 uw:h-12 fk:w-16 fk:h-16 text-[#2B3A67] shrink-0 mt-0.5"
                        strokeWidth={1.8}
                      />
                      <Typography
                        variant="h3"
                        color="dark"
                        className="leading-[1.3] !text-[#1C1C1C]"
                      >
                        {card.title}
                      </Typography>
                    </div>
                    <Typography
                      variant="p"
                      color="dark"
                      className="leading-[1.75]"
                    >
                      {card.description}
                    </Typography>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Button text="Learn More" href="#product-focus" />
            </div>
          </div>

          {/* Right Media Column (48% on >=1036px) */}
          <div
            className="w-full lg:w-[48%] flex items-center justify-center relative"
            data-aos="fade-left"
          >
            <div className="relative w-full flex items-center justify-center">
              {/* Navy Background Accent Bar */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[72%] bg-[#2B3A67] rounded-[10px] uw:rounded-[16px] z-0" />

              {/* Main Square Product Image */}
              <div className="relative z-10 w-[86%] aspect-square rounded-[10px] uw:rounded-[16px] overflow-hidden shadow-[0px_50px_100px_-20px_rgba(50,50,93,0.25),0px_30px_60px_-30px_rgba(0,0,0,0.3)] bg-[#EAEAEA] group">
                <img
                  src="/medical/MedCare/about.webp"
                  alt="MedCare Solutions Orthopaedic Implants and Surgical Instruments"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-2px_6px_rgba(10,37,64,0.35)] z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
