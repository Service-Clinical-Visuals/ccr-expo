"use client";

import React from "react";
import { BadgeCheck, Stethoscope, Award } from "lucide-react";
import { FaUsers } from "react-icons/fa6";
import Typography from "./Typography";
import SectionBadge from "./SectionBadge";

const qualityCards = [
  {
    icon: BadgeCheck,
    title: "Our Quality Promise",
    description:
      "Quality is not a promise for us, but a fundamental part of our corporate philosophy. Every product is developed with the ambition to deliver the highest precision and reliability.",
  },
  {
    icon: Stethoscope,
    title: "Premium Products",
    description:
      "We develop high-quality instruments and implants that meet the demanding requirements of our customers as well as the needs of patients – ensuring greater safety and improved quality of life.",
  },
  {
    icon: Award,
    title: "Certified Production",
    description:
      "Our products are manufactured in accordance with DIN EN ISO 13485 and meet international standards. Modern technologies and high-quality materials ensure maximum safety and effectiveness.",
  },
  {
    icon: FaUsers,
    title: "Experienced Specialists",
    description:
      "Our experienced team is always available to provide expert guidance and support you with any questions regarding our instruments and implants.",
  },
];

const Quality = () => {
  return (
    <section
      id="quality"
      className="w-full py-16 xl:py-24 uw:py-32 fk:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header (xl:max-w-[70%]) */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-4 uw:space-y-6"
          data-aos="fade-up"
        >
          <SectionBadge label="QUALITY MANAGEMENT" />

          <Typography
            variant="h2"
            color="black"
            className="leading-[1.38] tracking-tight"
          >
            Quality that builds trust
          </Typography>

          <Typography
            variant="p"
            color="dark"
            className="leading-[1.75] max-w-3xl uw:max-w-5xl mx-auto"
          >
            Our implants and instruments are manufactured in accordance with DIN
            EN ISO 13485 – using state-of-the-art technology, the highest
            precision, and with the goal of sustainably improving lives.
          </Typography>
        </div>

        {/* 4-Column Quality Cards (1 col mobile, 2 cols tablet 768-1035px, 4 cols >=1036px) */}
        <div
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 uw:gap-12 fk:gap-16 mt-10 sm:mt-14 uw:mt-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {qualityCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-white rounded-[10px] uw:rounded-[16px] p-6 xl:p-7 uw:p-10 fk:p-14 shadow-[0px_50px_100px_-20px_rgba(50,50,93,0.25),0px_30px_60px_-30px_rgba(0,0,0,0.3),inset_0px_-2px_6px_rgba(10,37,64,0.35)] border border-gray-100 flex flex-col gap-4 uw:gap-6 fk:gap-8"
              >
                <div className="flex items-center gap-3.5 uw:gap-5 fk:gap-7">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 uw:w-16 uw:h-16 fk:w-22 fk:h-22 rounded-[8px] uw:rounded-[12px] bg-[#32325D] text-white flex items-center justify-center shrink-0">
                    <Icon
                      className="w-5 h-5 sm:w-6 sm:h-6 uw:w-8 uw:h-8 fk:w-11 fk:h-11"
                      strokeWidth={1.8}
                    />
                  </div>
                  <Typography
                    variant="h3"
                    color="dark"
                    className="!text-[#191C1E] leading-snug"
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
      </div>
    </section>
  );
};

export default Quality;
