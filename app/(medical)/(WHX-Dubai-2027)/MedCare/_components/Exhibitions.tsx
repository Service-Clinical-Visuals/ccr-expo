"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Typography from "./Typography";
import SectionBadge from "./SectionBadge";

const exhibitions = [
  {
    image: "/medical/MedCare/m1.webp",
    alt: "MEDICA Trade Fair",
    title: "We are exhibiting at the MEDICA trade fair....",
    description:
      "Would you like to learn more about our solutions and innovations in medical technology and manufacturing?",
    shadowClass:
      "shadow-[0px_30px_60px_-15px_rgba(50,50,93,0.22),0px_18px_36px_-18px_rgba(0,0,0,0.25)]",
    href: "#contact",
  },
  {
    image: "/medical/MedCare/m2.webp",
    alt: "World Health Expo Dubai",
    title: "We will be attending World Health Expo...",
    description:
      "Would you like to learn more about our solutions and innovations in medical technology and manufacturing?",
    shadowClass: "shadow-[0px_20px_30px_-10px_#26394D]",
    href: "#contact",
  },
];

const Exhibitions = () => {
  return (
    <section
      id="exhibitions"
      className="w-full py-16 xl:py-24 uw:py-32 fk:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header (xl:max-w-[70%]) */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-4 uw:space-y-6"
          data-aos="fade-up"
        >
          <SectionBadge label="MEET US IN PERSON" />

          <Typography
            variant="h2"
            color="black"
            className="leading-[1.38] tracking-tight"
          >
            Connecting Through Innovation
          </Typography>

          <Typography
            variant="p"
            color="dark"
            className="leading-[1.75] max-w-3xl uw:max-w-5xl mx-auto"
          >
            Meet the MedCare Solutions team at leading medical and orthopaedic
            exhibitions. Discover our latest implant systems, explore our product
            and connect with our experts to discuss new opportunities.
          </Typography>
        </div>

        {/* Two-Column Exhibition Cards (stacked up to 1035px, 2 cols >=1036px) */}
        <div
          className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14 uw:gap-20 fk:gap-28 mt-10 sm:mt-14 uw:mt-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {exhibitions.map((item, idx) => (
            <div key={item.alt} className="flex flex-col gap-6 uw:gap-10 group">
              <div
                className={`relative w-full aspect-[16/10] overflow-hidden bg-white transition-transform duration-500 ease-out group-hover:scale-[1.03] ${idx === 0 ? "origin-left" : "origin-right"
                  } ${item.shadowClass}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-2px_6px_rgba(10,37,64,0.35)] z-10"
                />
              </div>

              <div className="flex items-center justify-between gap-4 sm:gap-6">
                <div className="space-y-1.5 uw:space-y-3">
                  <Typography
                    variant="h3"
                    color="black"
                    className="leading-snug"
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="p"
                    color="dark"
                    className="leading-[1.75]"
                  >
                    {item.description}
                  </Typography>
                </div>

                <Link
                  href={item.href}
                  aria-label={item.title}
                  className="relative overflow-hidden w-10 h-10 sm:w-11 sm:h-11 uw:w-16 uw:h-16 fk:w-20 fk:h-20 rounded-full bg-[#2B3A67] border border-[#2B3A67] text-white hover:text-[#2B3A67] flex items-center justify-center shrink-0 transition-all duration-300 hover:translate-x-1 shadow-sm group/arrow"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-y-full group-hover/arrow:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#CBD0DA]"
                  />
                  <ArrowRight
                    className="relative z-10 w-5 h-4 sm:w-6 sm:h-5 uw:w-8 uw:h-7 fk:w-11 fk:h-9 scale-x-125 transition-colors duration-300"
                    strokeWidth={2}
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Exhibitions;
