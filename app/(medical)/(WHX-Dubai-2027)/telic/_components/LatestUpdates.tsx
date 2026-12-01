"use client";

import React from "react";
import Link from "next/link";
import SectionHeader from "./SectionHeader";
import Typography from "./Typography";

const articles = [
  {
    title: "Professional Massage Oils: How to Choose | Telic",
    description:
      "Discover how to choose professional massage oils based on skin type, technique, and treatment needs.",
    image: "/medical/telic/l1.webp",
    href: "#latest-updates",
  },
  {
    title: "Professional Moisturizing Creams",
    description:
      "Choosing the right moisturizers for professional treatments has a direct impact on treat...",
    image: "/medical/telic/l2.webp",
    href: "#latest-updates",
  },
  {
    title: "Heat Cream for Physiotherapy",
    description:
      "In physiotherapy, heat cream is one of the most commonly used products for preparing mus...",
    image: "/medical/telic/l3.webp",
    href: "#latest-updates",
  },
];

export default function LatestUpdates() {
  return (
    <section
      id="latest-updates"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        <SectionHeader
          eyebrow="LATEST UPDATES"
          title="News, Insights & Developments"
          description="Stay updated with the latest news, insights, and developments from Telic Group. Explore informative articles, company updates, and industry trends covering healthcare, medical products, physiotherapy, and innovative solutions."
          align="center"
        />

        {/* 1 col on mobile, 2 cols on tablet (768px-1035px), 3 cols on laptop/desktop (1036px+) */}
        <div
          className="w-full mt-12 sm:mt-16 2k:mt-24 4k:mt-32 updates-grid gap-6 xl:gap-8 2k:gap-12 4k:gap-16"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {articles.map((article) => (
            <div
              key={article.title}
              className="bg-white rounded-[10px] 2k:rounded-[16px] 4k:rounded-[24px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-all duration-300 p-4 2k:p-6 4k:p-9 flex flex-col items-center text-center group"
            >
              <div className="w-full aspect-[503/274] rounded-[10px] 2k:rounded-[14px] 4k:rounded-[20px] overflow-hidden mb-5 2k:mb-8 4k:mb-10">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col items-center flex-1 gap-2.5 2k:gap-4 4k:gap-6 px-2 pb-2">
                <Typography variant="h3" color="dark" className="leading-snug">
                  {article.title}
                </Typography>

                <Typography variant="p" color="muted" className="leading-relaxed">
                  {article.description}
                </Typography>

                <Link
                  href={article.href}
                  className="mt-auto pt-2 font-primary font-bold text-[0.9375rem] 2k:text-[1.4rem] 4k:text-[1.875rem] text-[#F36429] hover:text-[#D9531E] transition-colors"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
