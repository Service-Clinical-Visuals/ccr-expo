"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";
import SectionBadge from "./SectionBadge";
import { BadgeCheck } from "lucide-react";

const valueCards = [
  {
    icon: "badge" as const,
    text: "Products from DEWIMED are among the best available on the market: practical, proven, and constantly being developed further.",
  },
  {
    icon: "leaf" as const,
    text: "Long product lifecycles, multiple uses and sustainable raw materials, waste avoidance and energy efficiency in our operations are a matter of course.",
  },
];

const Values = () => {
  return (
    <section
      id="values"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="grid grid-cols-1 min-[1300px]:grid-cols-12 items-center gap-8 sm:gap-10 min-[1300px]:gap-x-14 xl:gap-x-20 2k:gap-x-28 4k:gap-x-36 min-[1300px]:gap-y-5">
          {/* 1. Heading Block (first on mobile/tablet <1300px; top-right on desktop 1300px+) */}
          <div
            className="min-[1300px]:col-start-7 min-[1300px]:col-span-6 min-[1300px]:row-start-1 min-[1300px]:self-end flex flex-col items-start gap-4 sm:gap-5"
            data-aos="fade-left"
          >
            <SectionBadge text="OUR VALUES" />

            <Typography variant="h2" color="dark" className="leading-snug">
              What is important to us
            </Typography>
          </div>

          {/* 2. Image (second on mobile/tablet <1300px; left column on desktop 1300px+) */}
          <div
            className="min-[1300px]:col-start-1 min-[1300px]:col-span-6 min-[1300px]:row-start-1 min-[1300px]:row-span-2 min-[1300px]:self-center relative"
            data-aos="fade-right"
          >
            <div className="relative w-full py-5 px-5 sm:py-7 sm:px-7 2k:py-10 2k:px-10">
              {/* Top-Right Solid Orange Accent Block */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-[26%] h-[24%] bg-[var(--color-accent)] rounded-[10px] z-0 pointer-events-none"
              />

              {/* Bottom-Left Outlined Orange Frame */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-[26%] h-[24%] border-[6px] sm:border-[8px] 2k:border-[12px] 4k:border-[16px] border-[var(--color-accent)] z-0 pointer-events-none"
              />

              {/* Main Values Image */}
              <div className="relative z-10 w-full aspect-[4/3] overflow-hidden shadow-md bg-white group">
                <img
                  src="/medical/dewimed/values.webp"
                  alt="DEWIMED corporate values"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* 3. Body Copy, Value Cards & CTA (third on mobile/tablet <1300px; bottom-right on desktop 1300px+) */}
          <div
            className="min-[1300px]:col-start-7 min-[1300px]:col-span-6 min-[1300px]:row-start-2 min-[1300px]:self-start flex flex-col items-start gap-4 sm:gap-5 2k:gap-7 4k:gap-10"
            data-aos="fade-left"
          >
            <Typography variant="p" color="muted" className="leading-relaxed">
              DEWIMED&apos;s commitment to health drives the values that guide our decisions and actions, ensuring quality, trust, and excellence. Through continuous improvement and responsible practices, we deliver reliable medical solutions that support healthcare professionals and improve patient care.
            </Typography>

            <div className="flex flex-col gap-4 sm:gap-5 2k:gap-7 4k:gap-9 w-full pt-1">
              {valueCards.map((card, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden w-full bg-white rounded-[10px] p-5 sm:p-6 2k:p-9 4k:p-12 shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl hover:-translate-y-1 flex items-center gap-4 sm:gap-6 2k:gap-8 4k:gap-12 transition-all duration-500 ease-in-out cursor-pointer"
                >
                  {/* Smoothly fading blue gradient hover overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#0C3E6B] to-[#1363B0] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out pointer-events-none"
                  />

                  <div className="relative z-10 shrink-0 flex items-center justify-center transition-transform duration-500 ease-in-out group-hover:scale-105">
                    {card.icon === "badge" ? (
                      <BadgeCheck
                        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 xl:w-16 xl:h-16 2k:w-24 2k:h-24 4k:w-32 4k:h-32 fill-[var(--color-accent)] text-white"
                        strokeWidth={2}
                      />
                    ) : (
                      <svg
                        viewBox="0 0 64 64"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 xl:w-16 xl:h-16 2k:w-24 2k:h-24 4k:w-32 4k:h-32 text-[var(--color-accent)]"
                      >
                        <path d="M26 52C26 32 36 16 56 12C54 34 42 46 26 46" />
                        <path d="M26 52L50 18" />
                        <path d="M26 46C14 46 8 36 8 22C18 22 26 30 26 42" />
                        <path d="M26 46L13 28" />
                      </svg>
                    )}
                  </div>
                  <Typography
                    variant="p"
                    color="none"
                    className="relative z-10 leading-relaxed text-[var(--color-muted)] group-hover:text-white transition-colors duration-500 ease-in-out"
                  >
                    {card.text}
                  </Typography>
                </div>
              ))}
            </div>

            <div className="pt-2 2k:pt-4 4k:pt-6">
              <Button text="View More" href="#surgical-benefits" variant="primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
