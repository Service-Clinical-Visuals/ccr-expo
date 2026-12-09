"use client";

import React from "react";
import Typography from "./Typography";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

interface FactItem {
  eyebrow?: string;
  titleBold: string;
  titleRegular?: string;
  subtitle?: string;
}

const factColumns: FactItem[][] = [
  [
    {
      titleBold: "FDA",
      titleRegular: "CLEARANCE",
      subtitle: "in 2025",
    },
    {
      titleBold: "INNOVATIVE",
      subtitle: "by redefining production with advanced automation technology",
    },
  ],
  [
    {
      eyebrow: "Delivering to",
      titleBold: "VALUE-BASED",
      titleRegular: "HEALTH CARE",
    },
    {
      titleBold: "FOLLOWING",
      titleRegular: "AO PRINCIPLES",
    },
  ],
  [
    {
      titleBold: "EU MDR",
      titleRegular: "CERTIFICATION",
      subtitle: "since 2022",
    },
    {
      titleBold: "FAIR",
      titleRegular: "PRICING",
      subtitle: "Transparency and immediate savings",
    },
  ],
  [
    {
      eyebrow: "Staff with",
      titleBold: "MORE THAN",
      titleRegular: "150 YEARS",
      subtitle: "of internal fixation experience",
    },
    {
      eyebrow: "Implants 100 %",
      titleBold: "MADE IN",
      titleRegular: "SWITZERLAND",
    },
  ],
  [
    {
      titleBold: "COMBINATION",
      titleRegular: "HOLE",
      subtitle: "with thread-in, thread-locking option",
    },
    {
      titleBold: "STERILE-PACKED",
      titleRegular: "IN CLEANROOM",
      subtitle: "Reliable. Available. Safe.",
    },
  ],
  [
    {
      titleBold: "X-RAY",
      titleRegular: "STERILIZED",
    },
  ],
];

/**
 * KeyFacts Section ("Key Facts & Company Highlights")
 *
 * Centered 70% header measure + 2-row horizontal Swiper carousel (2 stacked
 * cards per slide column) with custom crimson/grey pill pagination.
 */
const KeyFacts = () => {
  return (
    <section
      id="facts"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header (xl:max-w-[70%]) */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 sm:space-y-4 min-[2500px]:space-y-6"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="capitalize">
            Key Facts &amp; Company Highlights
          </Typography>
          <Typography variant="p" color="muted" className="leading-[1.5]">
            Genostis through key facts and insights highlighting our Swiss
            manufacturing heritage, advanced production capabilities, certified
            osteosynthesis implant systems, international partnerships, and
            commitment to delivering cost-effective, high-quality orthopaedic
            solutions. Our focus on precision, innovation, and reliability
            drives us to make advanced medical technologies more accessible to
            healthcare professionals and patients worldwide.
          </Typography>
        </div>

        {/* 2-Row Facts Carousel (2 stacked cards per column slide) */}
        <div
          className="w-full mt-10 sm:mt-14 min-[2500px]:mt-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={24}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) =>
                `<span class="${className} genostis-pill-bullet"></span>`,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1036: {
                slidesPerView: 3,
                spaceBetween: 28,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 32,
              },
            }}
            className="w-full !pb-14 min-[2500px]:!pb-20"
          >
            {factColumns.map((col, colIdx) => (
              <SwiperSlide key={colIdx} className="!h-auto flex items-start">
                <div className="w-full flex flex-col gap-6 sm:gap-7 min-[2500px]:gap-10 p-1.5">
                  {col.map((fact, idx) => (
                    <div
                      key={idx}
                      className="relative w-full h-[185px] sm:h-[205px] min-[2500px]:h-[280px] min-[3800px]:h-[370px] bg-white shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-6 sm:p-7 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col justify-center overflow-hidden group hover:shadow-xl transition-shadow duration-300"
                    >
                      {/* Top-Right Angled Corner Accent (#688391) */}
                      <div
                        className="absolute top-0 right-0 w-14 h-14 sm:w-[75px] sm:h-[75px] min-[2500px]:w-[105px] min-[2500px]:h-[105px] min-[3800px]:w-[140px] min-[3800px]:h-[140px] bg-[#688391]"
                        style={{
                          clipPath: "polygon(0 0, 100% 0, 100% 100%, 78% 22%)",
                        }}
                      />

                      <div className="relative z-10 pr-8 sm:pr-10 space-y-1 min-[2500px]:space-y-2.5">
                        {fact.eyebrow && (
                          <p className="text-xs sm:text-sm min-[2500px]:text-xl min-[3800px]:text-2xl font-normal text-[#4A4A4A]">
                            {fact.eyebrow}
                          </p>
                        )}
                        <div
                          className="text-xl sm:text-[23px] min-[2500px]:text-4xl min-[3800px]:text-5xl text-[#2E3B42] leading-[1.2] tracking-tight"
                          style={{ fontFamily: "var(--font-secondary)" }}
                        >
                          <span
                            className="font-bold text-inherit"
                            style={{ fontSize: "inherit", fontFamily: "inherit" }}
                          >
                            {fact.titleBold}
                          </span>
                          {fact.titleRegular && (
                            <>
                              {" "}
                              <span
                                className="font-normal text-inherit"
                                style={{
                                  fontSize: "inherit",
                                  fontFamily: "inherit",
                                }}
                              >
                                {fact.titleRegular}
                              </span>
                            </>
                          )}
                        </div>
                        {fact.subtitle && (
                          <p className="text-xs sm:text-sm min-[2500px]:text-xl min-[3800px]:text-2xl font-normal text-[#4A4A4A] leading-snug">
                            {fact.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .genostis-pill-bullet {
          width: 48px !important;
          height: 7px !important;
          border-radius: 20px !important;
          background-color: #d9d9d9 !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 5px !important;
          transition: all 0.3s ease;
          border: none !important;
        }
        .swiper-pagination-bullet-active.genostis-pill-bullet {
          width: 82px !important;
          background-color: #9f0215 !important;
        }
        @media (min-width: 2500px) {
          .genostis-pill-bullet {
            width: 72px !important;
            height: 10px !important;
          }
          .swiper-pagination-bullet-active.genostis-pill-bullet {
            width: 120px !important;
          }
        }
        .swiper-pagination-bullets {
          bottom: 0px !important;
        }
      `}</style>
    </section>
  );
};

export default KeyFacts;
