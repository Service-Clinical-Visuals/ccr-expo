"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Typography from "./Typography";

const newsItems = [
  {
    title: "New Baby Crib",
    description:
      "Discover Fazzini's specially designed baby crib, created to provide a comfortable and secure resting environment for newborns in hospitals and healthcare facilities. Combining practical functionality with thoughtful design, it supports convenient handling and everyday newborn care for healthcare professionals.",
    image: "/medical/Fazzini SRL/l1.webp",
    alt: "Fazzini New Baby Crib",
    href: "#news",
  },
  {
    title: "New Baby Crib",
    description:
      "Discover Fazzini's specially designed baby crib, created to provide a comfortable and secure resting environment for newborns in hospitals and healthcare facilities. Combining practical functionality with thoughtful design, it supports convenient handling and everyday newborn care for healthcare professionals.",
    image: "/medical/Fazzini SRL/l2.webp",
    alt: "Fazzini New Medical Monitor",
    href: "#news",
  },
];

const NewsSection = () => {
  return (
    <section id="news" className="w-full py-16 xl:py-24 min-[2500px]:py-32 bg-white overflow-hidden">
      <div className="custom-container flex flex-col">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <p className="text-[#177564] font-semibold uppercase tracking-wide">
            LATEST UPDATES &amp; ANNOUNCEMENTS
          </p>
          <Typography variant="h2" color="black" className="leading-[1.35]">
            What&apos;s New at Fazzini?
          </Typography>
          <Typography variant="p" color="dark" className="leading-[1.75]">
            Stay informed about our latest product launches, medical equipment innovations and company updates. Explore the developments and announcements that reflect our continued commitment to advancing healthcare solutions.
          </Typography>
        </div>

        {/* 2 News Cards (stacked up to 1035px, 2-col from 1036px+) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-[2500px]:gap-12 mt-10 sm:mt-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {newsItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] flex flex-col sm:flex-row overflow-hidden relative group"
            >
              {/* Left Image */}
              <div className="w-full sm:w-[43%] aspect-[4/3] sm:aspect-[352/442] bg-white overflow-hidden shrink-0">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Right Content */}
              <div className="w-full sm:w-[57%] bg-[#F8FAFA] p-6 sm:p-8 min-[2500px]:p-10 flex flex-col justify-between gap-6 relative">
                {/* Vertical #177564 accent line on top-right */}
                <div
                  aria-hidden="true"
                  className="w-[3px] min-[2500px]:w-[5px] h-24 sm:h-32 min-[2500px]:h-44 bg-[#177564] rounded-full absolute right-5 top-6 sm:top-8 min-[2500px]:top-10"
                />

                <div className="space-y-3 sm:space-y-4 pr-4">
                  <Typography variant="h3" color="black" className="!font-bold leading-snug">
                    {item.title}
                  </Typography>
                  <Typography variant="p" color="dark" className="leading-[1.75]">
                    {item.description}
                  </Typography>
                </div>

                <div>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-3 min-[2500px]:gap-4 text-[#177564] hover:text-[#005045] font-bold font-[family-name:var(--font-primary)] group/link transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight
                      className="w-4 h-4 sm:w-5 sm:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 group-hover/link:translate-x-1.5 transition-transform duration-300"
                      strokeWidth={2}
                    />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom-right Link */}
        <div className="w-full flex justify-end mt-6 sm:mt-8">
          <Link
            href="#news"
            className="text-[#177564] hover:text-[#005045] font-semibold underline underline-offset-4 transition-colors"
          >
            Read All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
