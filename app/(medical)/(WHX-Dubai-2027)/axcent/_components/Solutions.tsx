"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Typography from "./Typography";

const solutionCards = [
  {
    image: "/medical/axcent/p1.webp",
    title: "Patient Monitoring Solutions",
    description:
      "Advanced monitoring solutions designed to provide continuous tracking of vital signs and support informed clinical decisions.",
    cta: "Explore Monitoring",
    href: "#ventilation-tech",
  },
  {
    image: "/medical/axcent/p2.webp",
    title: "Anesthesia Workstations",
    description:
      "Integrated anesthesia systems designed to support controlled ventilation and patient management during surgical procedures.",
    cta: "Explore Anesthesia",
    href: "#ventilation-tech",
  },
  {
    image: "/medical/axcent/p3.webp",
    title: "Intensive Care Ventilators",
    description:
      "Advanced respiratory support systems engineered to meet the ventilation needs of neonatal, pediatric and adult patients.",
    cta: "Explore ICU Ventilators",
    href: "#respiratory-support",
  },
];

const Solutions = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-4"
          data-aos="fade-up"
        >
          <div className="flex items-center justify-center gap-3 min-[2500px]:gap-4">
            <span className="w-11 h-1 min-[2500px]:w-16 min-[2500px]:h-1.5 min-[3800px]:w-20 min-[3800px]:h-2 bg-[#2B9C96] shrink-0" />
            <Typography variant="eyebrow" color="primary">
              CLINICAL SOLUTIONS ECOSYSTEM
            </Typography>
          </div>
          <Typography variant="h2" color="black">
            Advanced Medical Solutions for Every Stage of Care
          </Typography>
          <Typography variant="p" color="dark">
            Explore a comprehensive range of medical equipment designed to
            support healthcare professionals across critical care, anesthesia
            and patient monitoring. Discover reliable technologies that combine
            precision, functionality and innovation to meet the demands of
            modern clinical environments.
          </Typography>
        </div>

        {/* 3 Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16 mt-12 min-[2500px]:mt-16">
          {solutionCards.map((card, idx) => (
            <div
              key={card.title}
              className={`flex flex-col gap-2 2k:gap-3 group ${
                idx === 2
                  ? "md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto lg:col-span-1 lg:w-full"
                  : ""
              }`}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              {/* Top Product Image Box */}
              <div className="w-full aspect-[533/433] bg-white rounded-[12px] min-[2500px]:rounded-[18px] min-[3800px]:rounded-[24px] border-b-[3px] border-[#006973] shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] flex items-center justify-center p-6 sm:p-8 min-[2500px]:p-12 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="max-w-full max-h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Bottom Info Card */}
              <div className="flex-1 bg-white rounded-[12px] min-[2500px]:rounded-[18px] min-[3800px]:rounded-[24px] border-t-[3px] border-[#006973] shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] p-6 sm:p-7 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <Typography variant="h3" color="black">
                    {card.title}
                  </Typography>
                  <Typography variant="p" color="dark">
                    {card.description}
                  </Typography>
                </div>

                <Link
                  href={card.href}
                  className="link-cta inline-flex items-center gap-2 sm:gap-2.5 2k:gap-4 4k:gap-5 text-[#2B9C96] hover:text-[#006973] transition-colors group/link w-fit"
                >
                  <span>{card.cta}</span>
                  <ArrowRight
                    className="w-4 h-4 sm:w-5 sm:h-5 2k:w-7 2k:h-7 4k:w-10 4k:h-10 group-hover/link:translate-x-1.5 transition-transform duration-300 shrink-0"
                    strokeWidth={2.5}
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

export default Solutions;
