"use client";

import React from "react";
import Link from "next/link";
import { MdSpa } from "react-icons/md";
import { FaMortarPestle } from "react-icons/fa";
import { FaPersonRunning } from "react-icons/fa6";
import SectionHeader from "./SectionHeader";
import Typography from "./Typography";

function HealthCrossIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
    </svg>
  );
}

const divisions = [
  {
    title: "Medical Division",
    description:
      "A wide range of single-use products for surgery, cardiology, nursing and patient well-being.",
    image: "/medical/telic/d1.webp",
    icon: HealthCrossIcon,
    href: "#product-overview",
  },
  {
    title: "Beauty & Wellness",
    description:
      "We use our technology to deliver high-quality professional aesthetic treatments and services.",
    image: "/medical/telic/d2.webp",
    icon: MdSpa,
    href: "#latest-updates",
  },
  {
    title: "Pharmacy",
    description:
      "We provide effective, high-quality products that meet patients' needs and support pharmacy professionals.",
    image: "/medical/telic/d3.webp",
    icon: FaMortarPestle,
    href: "#quality",
  },
  {
    title: "Physiotherapy & Sport",
    description:
      "Our OXD solutions support effective physical therapy and products for demanding athletes.",
    image: "/medical/telic/d4.webp",
    icon: FaPersonRunning,
    href: "#latest-updates",
  },
];

export default function Divisions() {
  return (
    <section
      id="divisions"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        <SectionHeader
          eyebrow="OUR DIVISIONS"
          title="Wide-ranging solutions in our 4 divisions"
          description="Telic Group delivers innovative products and quality solutions across four specialized divisions: Medical, Physiotherapy & Sport, Beauty & Wellness, and Pharmacy."
          align="center"
        />

        {/* 1 col on mobile, 2 cols on tablet (768px-1035px), 4 cols on laptop/desktop (1036px+) */}
        <div
          className="w-full mt-12 sm:mt-16 2k:mt-24 4k:mt-32 divisions-grid gap-6 xl:gap-8 2k:gap-12 4k:gap-16"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {divisions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-[10px] 2k:rounded-[16px] 4k:rounded-[24px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-all duration-300 p-4 2k:p-6 4k:p-9 flex flex-col items-center text-center group"
              >
                {/* Image + Overlapping Orange Icon Badge */}
                <div className="relative w-full mb-7 2k:mb-12 4k:mb-16">
                  <div className="w-full aspect-[360/257] rounded-[10px] 2k:rounded-[14px] 4k:rounded-[20px] border border-[#4B5563]/40 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Overlapping Circular Badge */}
                  <div className="absolute -bottom-6 left-2.5 sm:left-3 2k:-bottom-10 2k:left-5 4k:-bottom-14 4k:left-7 w-14 h-14 sm:w-16 sm:h-16 min-[1036px]:w-[68px] min-[1036px]:h-[68px] xl:w-[76px] xl:h-[76px] 2k:w-28 2k:h-28 4k:w-40 4k:h-40 rounded-full bg-[#F36429] border-2 2k:border-4 4k:border-[6px] border-white flex items-center justify-center text-white shadow-md">
                    <Icon
                      className="w-6 h-6 sm:w-7 sm:h-7 xl:w-8 xl:h-8 2k:w-12 2k:h-12 4k:w-18 4k:h-18"
                      strokeWidth={2}
                    />
                  </div>
                </div>

                {/* Card Copy */}
                <div className="flex flex-col items-center flex-1 gap-2.5 2k:gap-4 4k:gap-6 px-2 pb-2">
                  <Typography variant="h3" color="dark">
                    {item.title}
                  </Typography>

                  <Typography
                    variant="p"
                    color="muted"
                    className="leading-relaxed"
                  >
                    {item.description}
                  </Typography>

                  <Link
                    href={item.href}
                    className="mt-auto pt-2 font-primary font-bold text-[0.9375rem] 2k:text-[1.4rem] 4k:text-[1.875rem] text-[#F36429] hover:text-[#D9531E] transition-colors"
                  >
                    View All
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
