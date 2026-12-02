"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";
import SectionBadge from "./SectionBadge";
import { Heart, MessageSquare, ArrowRight } from "lucide-react";

const newsItems = [
  {
    image: "/medical/dewimed/n1.webp",
    date: "OCT 28 - 2026",
    excerpt:
      "Vietnam! an impressive journey full of new perspectives, valuable encounters, and exciting opportunities! Our trip to Vietnam for the International Exhibition for Pharmaceuticals & Medical Devices was a truly special experience for us! , We would like to sincerely thank everyone we had the pleasure of meeting during the exhibition",
    likes: 16,
    comments: 1,
    href: "#news",
  },
  {
    image: "/medical/dewimed/n2.webp",
    date: "16 - 19 NOV 2026",
    excerpt:
      "Dear all, of course we’ll be attending MEDICA again this year. For us, MEDICA is always one of the highlights of the year! We’re really looking forward to exciting conversations, inspiring encounters, making new connections, and of course, seeing many familiar faces again! See you at MEDICA!",
    likes: 26,
    comments: 5,
    href: "#news",
  },
];

const News = () => {
  return (
    <section
      id="news"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 sm:space-y-4 2k:space-y-6"
          data-aos="fade-up"
        >
          <SectionBadge text="LATEST UPDATES" />

          <Typography variant="h2" color="dark" className="leading-snug">
            What&apos;s New at DEWIMED
          </Typography>

          <Typography variant="p" color="muted" className="leading-relaxed">
            Stay up to date with the latest news, company updates, events, and developments from DEWIMED. Discover what&apos;s new in medical technology and explore the latest highlights from our journey.
          </Typography>
        </div>

        {/* Two News Cards Grid (stacks on mobile & tablet up to 1035px; 2 cols from 1036px+) */}
        <div
          className="w-full grid grid-cols-1 min-[1036px]:grid-cols-2 gap-8 2k:gap-12 4k:gap-16 mt-10 sm:mt-14 2k:mt-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {newsItems.map((item, idx) => (
            <article
              key={idx}
              className="w-full bg-white rounded-[6px] shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-shadow duration-300 overflow-hidden flex flex-col sm:flex-row group"
            >
              {/* Left Image */}
              <div className="w-full sm:w-[43%] aspect-[4/3] sm:aspect-auto shrink-0 overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.date}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Right Content */}
              <div className="flex-1 p-5 sm:p-6 2k:p-9 4k:p-12 flex flex-col justify-between gap-4 2k:gap-6">
                <div className="space-y-3 2k:space-y-5">
                  {/* Date Row */}
                  <div className="flex items-center gap-2.5 2k:gap-4">
                    <svg
                      viewBox="0 0 36 36"
                      fill="currentColor"
                      className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 xl:w-7 xl:h-7 2k:w-10 2k:h-10 4k:w-14 4k:h-14 text-[var(--color-primary)] shrink-0"
                    >
                      <circle cx="30" cy="7" r="4" />
                      <path d="M29 13.8a6 6 0 0 1-5-5.8H12v2a1 1 0 0 1-2 0V8H6a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V13.8a6 6 0 0 1-3 0ZM10 26H8v-2h2Zm0-5H8v-2h2Zm0-5H8v-2h2Zm6 10h-2v-2h2Zm0-5h-2v-2h2Zm0-5h-2v-2h2Zm6 10h-2v-2h2Zm0-5h-2v-2h2Zm0-5h-2v-2h2Zm6 10h-2v-2h2Zm0-5h-2v-2h2Zm0-5h-2v-2h2Z" />
                      <path d="M10 10a1 1 0 0 0 1-1V3a1 1 0 0 0-2 0v6a1 1 0 0 0 1 1Z" />
                    </svg>
                    <span className="navbar uppercase text-[var(--color-muted)]">
                      {item.date}
                    </span>
                  </div>

                  {/* Description */}
                  <Typography variant="p" color="muted" className="leading-relaxed">
                    {item.excerpt}
                  </Typography>
                </div>

                {/* Bottom Metrics & Read More */}
                <div className="flex flex-col gap-3 pt-2">
                  <div className="flex items-center gap-5 2k:gap-8">
                    <div className="inline-flex items-center gap-1.5 2k:gap-3">
                      <Heart
                        className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 xl:w-6 xl:h-6 2k:w-8 2k:h-8 4k:w-11 4k:h-11 text-[var(--color-accent)] fill-[var(--color-accent)]"
                      />
                      <span className="navbar text-[var(--color-muted)]">{item.likes}</span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 2k:gap-3">
                      <MessageSquare
                        className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 xl:w-6 xl:h-6 2k:w-8 2k:h-8 4k:w-11 4k:h-11 text-[var(--color-accent)] fill-[var(--color-accent)]"
                      />
                      <span className="navbar text-[var(--color-muted)]">{item.comments}</span>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 2k:gap-3.5 text-[var(--color-accent)] font-bold group/link cursor-pointer"
                    >
                      <span className="navbar !font-bold text-[var(--color-accent)]">
                        Read More
                      </span>
                      <ArrowRight
                        className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 xl:w-6 xl:h-6 2k:w-8 2k:h-8 4k:w-11 4k:h-11 transition-transform duration-300 group-hover/link:translate-x-1.5"
                        strokeWidth={2.5}
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
