"use client";

import React from "react";
import Typography from "./Typography";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const newsItems = [
  {
    title: "10 Years Of PRIME Medical...",
    description:
      "In June 2026, PRIME Medical Solutions proudly celebrated its 10th anniversary.",
    image: "/medical/Prime Medical/l1.webp",
    link: "#news",
  },
  {
    title: "Innovative FlowCell System",
    description:
      "We are proud to introduce the revolutionary FlowCell System, a breakthrough in the prevention",
    image: "/medical/Prime Medical/l2.webp",
    link: "#news",
  },
  {
    title: "Welcome To Our Booth (Hall 14-E52)!",
    description:
      "PRIME Medical Solutions welcomed visitors to its booth at MEDICA 2024...",
    image: "/medical/Prime Medical/l3.webp",
    link: "#news",
  },
];

/**
 * LatestNews Section - Prime Medical Solutions
 *
 * 1. Background: White with subtle wavy background asset (`bg.webp`).
 * 2. Header: Centered with `xl:max-w-[70%]` width constraint.
 * 3. Grid: 1 col mobile, 2 cols tablet (`md:grid-cols-2`), 3 cols desktop (`min-[1036px]:grid-cols-3`).
 * 4. Card: Top-right circular `#007682` `ArrowUpRight` button + framed image + title & summary.
 */
const LatestNews = () => {
  return (
    <section
      id="news"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white bg-[url('/medical/Prime%20Medical/bg_light.webp')] bg-cover bg-center bg-no-repeat overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Section Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 sm:space-y-4"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="capitalize">
            Latest News &amp; Innovations
          </Typography>
          <Typography variant="p" color="muted">
            Discover the latest updates, product innovations, company milestones, and events from PRIME Medical Solutions as we continue advancing pressure care and improving patient well-being through innovative healthcare technologies and solutions designed for better patient outcomes and comfort, supporting caregivers and enhancing standards of care worldwide.
          </Typography>
        </div>

        {/* News Cards Grid */}
        <div
          className="w-full mt-10 sm:mt-14 min-[2500px]:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {newsItems.map((item, idx) => (
            <div
              key={idx}
              className="relative bg-white rounded-[24px] sm:rounded-[30px] min-[3800px]:rounded-[48px] p-5 sm:p-6 min-[2500px]:p-9 min-[3800px]:p-12 shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Framed Image */}
              <div className="relative w-full aspect-[483/342] rounded-[20px] min-[3800px]:rounded-[32px] border border-[#111111]/25 flex items-center justify-center p-4 bg-white overflow-hidden mb-5 min-[2500px]:mb-8 cursor-pointer">
                {/* Top-Right Circular Action Button inside the inner card */}
                <Link
                  href={item.link}
                  aria-label={`Read more about ${item.title}`}
                  className="overflow-hidden absolute top-3 right-3 min-[2500px]:top-5 min-[2500px]:right-5 z-10 w-10 h-10 sm:w-11 sm:h-11 min-[2500px]:w-16 min-[2500px]:h-16 min-[3800px]:w-24 min-[3800px]:h-24 rounded-full bg-[#007682] text-white flex items-center justify-center shadow-md group/btn cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#004B54] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out"
                  />
                  <ArrowUpRight
                    className="relative z-10 w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10"
                    strokeWidth={2.2}
                  />
                </Link>

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Title & Summary */}
              <div className="flex flex-col gap-1.5 mt-auto">
                <Typography variant="h3" color="dark" className="capitalize">
                  {item.title}
                </Typography>
                <Typography variant="p" color="muted">
                  {item.description}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
