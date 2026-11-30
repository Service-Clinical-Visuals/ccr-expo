"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Typography from "./Typography";

const newsItems = [
  {
    image: "/medical/axcent/n1.webp",
    title: "Product launch",
    description:
      "aXcent medical introduces the homecare ventilator products PRO and ULTRA to the Chinese market",
    cta: "Read All",
    href: "#news",
  },
  {
    image: "/medical/axcent/n2.webp",
    title: "ISO 13485 certification",
    description: "aXcent medical achieves ISO 13485 certification",
    cta: "View Certificate",
    href: "#news",
  },
  {
    image: "/medical/axcent/n3.webp",
    title: "MDD 93/42/EEC certification",
    description: "aXcent medical achieves MDD 93/42/EEC certification",
    cta: "View Certificate",
    href: "#news",
  },
];

const NewsSection = () => {
  return (
    <section
      id="news"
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
              LATEST NEWS &amp; UPDATES
            </Typography>
          </div>
          <Typography variant="h2" color="black">
            Stay Informed. Stay Connected.
          </Typography>
          <Typography variant="p" color="dark">
            Discover the latest updates from aXcent Medical, including company
            announcements, product developments, upcoming exhibitions and
            industry events. Stay connected with our journey as we continue to
            advance medical technology and support healthcare professionals
            worldwide.
          </Typography>
        </div>

        {/* 3 News Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16 mt-12 min-[2500px]:mt-16">
          {newsItems.map((item, idx) => (
            <article
              key={item.title}
              className={`bg-white rounded-[5px] 2k:rounded-[10px] shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] overflow-hidden flex flex-col group ${
                idx === 2
                  ? "md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto lg:col-span-1 lg:w-full"
                  : ""
              }`}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <div className="w-full aspect-[533/304] overflow-hidden bg-gray-50">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="p-6 sm:p-8 min-[2500px]:p-11 min-[3800px]:p-14 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <Typography variant="h3" color="black">
                    {item.title}
                  </Typography>
                  <Typography variant="p" color="dark">
                    {item.description}
                  </Typography>
                </div>

                <Link
                  href={item.href}
                  className="link-cta inline-flex items-center gap-2 sm:gap-2.5 2k:gap-4 4k:gap-5 text-[#2B9C96] hover:text-[#006973] transition-colors group/link w-fit"
                >
                  <span>{item.cta}</span>
                  <ArrowRight
                    className="w-4 h-4 sm:w-5 sm:h-5 2k:w-7 2k:h-7 4k:w-10 4k:h-10 group-hover/link:translate-x-1.5 transition-transform duration-300 shrink-0"
                    strokeWidth={2.5}
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
