"use client";

import React from "react";
import Link from "next/link";
import { Play, FileText, Lightbulb, ChevronRight } from "lucide-react";
import Typography from "./Typography";

const infothekCards = [
  {
    title: "Product Videos",
    subtitle: "See our solutions in action.",
    image: "/medical/kawe/k1.webp",
    icon: Play,
    href: "#clinical-video",
  },
  {
    title: "Research Stethoscopes",
    subtitle: "Explore our research and studies.",
    image: "/medical/kawe/k2.webp",
    icon: FileText,
    href: "#products",
  },
  {
    title: "Research lighting technology",
    subtitle: "Discover innovative lighting solutions.",
    image: "/medical/kawe/k3.webp",
    icon: Lightbulb,
    href: "#illumination",
  },
];

/**
 * KaWe Knowledge & Resources (Infothek) Section
 *
 * - Centered header with `xl:max-w-[70%]` measure constraint.
 * - 3-column resource cards (1 col mobile, 2 cols tablet up to 1035px, 3 cols >= 1036px).
 * - Responsive circular icons and navigation chevrons scaled up to 4K.
 */
const Infothek = () => {
  return (
    <section id="infothek" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <Typography variant="eyebrow" color="accent">
            KNOWLEDGE &amp; RESOURCES
          </Typography>
          <Typography variant="h2" color="dark" className="leading-tight">
            Explore Our Infothek
          </Typography>
          <Typography variant="p" color="dark" className="leading-[1.75]">
            Discover useful information, product videos, research insights and
            technological developments from KaWe. Explore our resources to learn
            more about our products, innovations and medical expertise.
          </Typography>
        </div>

        {/* 3-Column Resource Grid (centers odd 3rd card on tablet 768px-1035px) */}
        <div
          className="flex flex-col md:max-[1035px]:flex-row md:max-[1035px]:flex-wrap md:max-[1035px]:justify-center min-[1036px]:grid min-[1036px]:grid-cols-3 gap-6 xl:gap-8 min-[2500px]:gap-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {infothekCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="w-full md:max-[1035px]:w-[calc(50%-0.75rem)] min-[1036px]:w-full bg-[#F8F9FF] border border-[#BFC7D1] rounded-[15px] min-[2500px]:rounded-[20px] overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300 group"
              >
                {/* Card Top Image */}
                <div className="w-full aspect-[533/296] overflow-hidden bg-white">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Card Bottom Info Bar */}
                <div className="p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-[2500px]:gap-6 min-w-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 min-[2500px]:w-20 min-[2500px]:h-20 min-[3800px]:w-24 min-[3800px]:h-24 rounded-full bg-[#009FE3] flex items-center justify-center text-white shrink-0">
                      <Icon
                        className="w-6 h-6 sm:w-7 sm:h-7 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-12 min-[3800px]:h-12"
                        strokeWidth={2}
                      />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <h3 className="text-[#0B1C30] font-semibold leading-snug truncate">
                        {card.title}
                      </h3>
                      <p className="text-[#111111] text-sm min-[2500px]:text-xl min-[3800px]:text-2xl leading-snug">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="w-9 h-9 min-[2500px]:w-12 min-[2500px]:h-12 min-[3800px]:w-16 min-[3800px]:h-16 rounded-full bg-[#0095EB]/25 flex items-center justify-center text-[#0095EB] shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                    <ChevronRight
                      className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9"
                      strokeWidth={2.5}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Infothek;
