"use client";

import React from "react";
import {
  Search,
  Hand,
  Hammer,
  Zap,
  Box,
  FlaskConical,
  UserSearch,
  ShieldCheck,
  Workflow,
  Activity,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SectionHeader from "./SectionHeader";
import Typography from "./Typography";

const qualitySlides = [
  [
    { title: "Strict controls on raw materials", icon: Search },
    { title: "Sterilization guarantee", icon: Hand },
    { title: "Component assembly controls", icon: Hammer },
    { title: "Welds resistance", icon: Zap },
  ],
  [
    { title: "Real environments simulation test", icon: Box },
    { title: "Microbiologic Analysis", icon: FlaskConical },
    { title: "Controls in Real Environments", icon: UserSearch },
    { title: "Packaging Verification", icon: ShieldCheck },
  ],
  [
    { title: "Adhesive Resistance", icon: Workflow },
    { title: "Conductivity Verification", icon: Activity },
  ],
];

export default function Quality() {
  return (
    <section
      id="quality"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse min-[1301px]:flex-row items-center gap-10 min-[1301px]:gap-12 xl:gap-16 2k:gap-24 4k:gap-32">
          {/* Left Column: Quality Image (50%) */}
          <div className="w-full min-[1301px]:w-1/2" data-aos="fade-right">
            <div className="relative w-full aspect-[820/651] rounded-[11px] 2k:rounded-[18px] 4k:rounded-[24px] overflow-hidden shadow-md group">
              <img
                src="/medical/telic/quality.webp"
                alt="Quality control in Telic medical devices facility"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column: Quality Details & 3-Slide Carousel (50%) */}
          <div
            className="w-full min-[1301px]:w-1/2 flex flex-col gap-6 2k:gap-10 4k:gap-14"
            data-aos="fade-left"
          >
            <SectionHeader
              eyebrow="QUALITY"
              title="Quality in medical devices"
              description="The ISO 13485:2016 standard ensures quality throughout the medical device lifecycle, with every team member committed to compliance at every stage. Telic maintains high standards of quality and service through strict product quality controls, ensuring reliable disposable products trusted by hospitals worldwide."
              align="left"
            />

            <div className="w-full">
              <Swiper
                modules={[Pagination, Autoplay]}
                slidesPerView={1}
                spaceBetween={16}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                pagination={{
                  clickable: true,
                  renderBullet: (_index, className) =>
                    `<span class="${className} telic-quality-bullet"></span>`,
                }}
                className="w-full !pb-10 2k:!pb-14 4k:!pb-20"
              >
                {qualitySlides.map((slideItems, slideIdx) => (
                  <SwiperSlide key={slideIdx} className="p-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 xl:gap-6 2k:gap-10 4k:gap-14">
                      {slideItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.title}
                            className="bg-white rounded-[8px] 2k:rounded-[14px] 4k:rounded-[20px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-5 sm:p-6 2k:p-9 4k:p-12 flex items-center gap-4 2k:gap-7 4k:gap-10"
                          >
                            {/* Orange Icon Circle */}
                            <div className="w-12 h-12 sm:w-14 sm:h-14 xl:w-16 xl:h-16 2k:w-24 2k:h-24 4k:w-36 4k:h-36 rounded-full bg-[#F36429] flex items-center justify-center text-white shrink-0 shadow-sm">
                              <Icon
                                className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 2k:w-11 2k:h-11 4k:w-16 4k:h-16"
                                strokeWidth={2}
                              />
                            </div>

                            {/* Subtle Vertical Divider */}
                            <div className="w-1 2k:w-1.5 4k:w-2.5 h-12 sm:h-14 xl:h-16 2k:h-24 4k:h-36 rounded-full bg-[#F36429]/50 shrink-0" />

                            {/* Label */}
                            <Typography
                              variant="h3"
                              color="dark"
                              weight="semibold"
                              className="leading-snug"
                            >
                              {item.title}
                            </Typography>
                          </div>
                        );
                      })}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .telic-quality-bullet {
          width: 14px !important;
          height: 6px !important;
          border-radius: 5px !important;
          background-color: #ffffff !important;
          border: 1px solid #f36429 !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 3px !important;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .swiper-pagination-bullet-active.telic-quality-bullet {
          width: 40px !important;
          background-color: #f36429 !important;
          border-color: #f36429 !important;
        }
        @media (min-width: 1036px) {
          .telic-quality-bullet {
            width: 16px !important;
            height: 8px !important;
            margin: 0 4px !important;
          }
          .swiper-pagination-bullet-active.telic-quality-bullet {
            width: 48px !important;
          }
        }
        @media (min-width: 2500px) {
          .telic-quality-bullet {
            width: 24px !important;
            height: 12px !important;
            border-width: 2px !important;
            margin: 0 6px !important;
          }
          .swiper-pagination-bullet-active.telic-quality-bullet {
            width: 72px !important;
          }
        }
        @media (min-width: 3800px) {
          .telic-quality-bullet {
            width: 34px !important;
            height: 16px !important;
            border-width: 2px !important;
            margin: 0 9px !important;
          }
          .swiper-pagination-bullet-active.telic-quality-bullet {
            width: 100px !important;
          }
        }
      `}</style>
    </section>
  );
}
