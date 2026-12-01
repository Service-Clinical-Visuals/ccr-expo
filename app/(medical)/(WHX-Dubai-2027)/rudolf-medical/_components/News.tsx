"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";
import { LongArrowIcon } from "./Button";

const newsItems = [
  {
    image: "/medical/rudolf-medical/s1.webp",
    date: "NOV 28, 2025",
    title: "Happy Thanksgiving!",
    excerpt:
      "To all our US customers, partners and friends celebrating today – we wish you a joyful Thanksgiving and a wonderful time with your loved ones.",
    href: "#news",
  },
  {
    image: "/medical/rudolf-medical/s2.webp",
    date: "NOV 25, 2025",
    title: "Greetings from India!",
    excerpt:
      "We are excited to be represented at #SMICTSI #ATCSA2025 in New Delhi, alongside our local distribution partner!",
    href: "#news",
  },
  {
    image: "/medical/rudolf-medical/s3.webp",
    date: "NOV 19, 2025",
    title: "Tradition Meets Precision. Partnerships That Last.",
    excerpt:
      "Just before #MEDICA, we had the pleasure of spending two valuable days reconnecting, sharing ideas and discussing future...",
    href: "#news",
  },
  {
    image: "/medical/rudolf-medical/s4.webp",
    date: "NOV 17 - 20, 2025",
    title: "MEDICA 2025: Discover the NewRUDOLF",
    excerpt:
      "Join our engineering and clinical teams at Hall 10, Stand B42 for hands-on trials of next-gen.",
    href: "#news",
  },
];

/**
 * News Section
 *
 * 4-column grid on desktop (>=1036px), 2-column on tablet (768px-1035px),
 * 1-column on mobile, using `s1.webp`–`s4.webp`.
 */
const News = () => {
  return (
    <section
      id="news"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#141916] overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <Typography
            variant="eyebrow"
            color="primary-muted"
            className="tracking-wider uppercase"
          >
            GERMAN METALLURGICAL STANDARDS
          </Typography>
          <Typography variant="h2" color="white" className="leading-[1.35]">
            Precision Manufacturing &amp; Cleanroom Sterility Guarantee
          </Typography>
        </div>

        {/* 4-Column News Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 min-[2500px]:gap-8"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {newsItems.map((item, idx) => (
            <article
              key={idx}
              className="bg-[#19201B] border border-[#2A382E] rounded-[8px] min-[2500px]:rounded-[12px] overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="w-full aspect-[16/10] overflow-hidden bg-[#0A0D0B]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-4 sm:p-5 min-[2500px]:p-7 space-y-2 min-[2500px]:space-y-3">
                  <span className="font-primary block text-[0.6875rem] min-[2500px]:text-[1rem] min-[3800px]:text-[1.375rem] font-semibold tracking-wider text-[#7EA30F] uppercase">
                    {item.date}
                  </span>
                  <h3 className="text-[1.0625rem] sm:text-[1.125rem] min-[2500px]:text-[1.625rem] min-[3800px]:text-[2.125rem] font-bold text-[#F8FAFC] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[0.8125rem] sm:text-[0.875rem] min-[2500px]:text-[1.25rem] min-[3800px]:text-[1.625rem] leading-[1.55] text-white/75">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 min-[2500px]:px-7 pb-4 sm:pb-5 min-[2500px]:pb-7">
                <Link
                  href={item.href}
                  className="pt-3 min-[2500px]:pt-4 border-t border-[#2A382E] flex items-center justify-between text-[#89B20D] hover:text-[#9EF01A] transition-colors group/link"
                >
                  <span className="font-primary text-[0.75rem] min-[2500px]:text-[1.125rem] min-[3800px]:text-[1.5rem] font-bold tracking-wider uppercase">
                    READ MORE
                  </span>
                  <LongArrowIcon
                    className="w-[18px] h-3 sm:w-5 sm:h-3.5 lg:w-[22px] lg:h-3.5 2k:w-8 2k:h-5 4k:w-11 4k:h-7 group-hover/link:translate-x-1 transition-transform duration-300 shrink-0"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom-Right View All */}
        <div className="flex justify-end">
          <Link
            href="#news"
            className="text-[0.875rem] sm:text-[1rem] min-[2500px]:text-[1.375rem] min-[3800px]:text-[1.875rem] font-semibold text-[#89B20D] hover:text-[#9EF01A] underline underline-offset-4 transition-colors"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default News;
