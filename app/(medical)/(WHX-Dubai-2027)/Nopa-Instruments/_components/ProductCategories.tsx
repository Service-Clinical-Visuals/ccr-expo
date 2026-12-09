"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const categories = [
  {
    title: "General Surgery",
    description:
      "Scissors, clamps, forceps and needle holders for everyday surgery.",
    image: "/medical/Nopa Instruments/p1.webp",
    link: "#product-range",
  },
  {
    title: "Arthroscopy",
    description:
      "Instruments for minimally invasive procedures on knee, shoulder and hip",
    image: "/medical/Nopa Instruments/p2.webp",
    link: "#product-range",
  },
  {
    title: "Plastic Surgery & ENT",
    description:
      "Delicate instruments for reconstructive and head and neck surgery",
    image: "/medical/Nopa Instruments/p3.webp",
    link: "#product-range",
  },
  {
    title: "Sterilisation Containers",
    description:
      "Patented sterile barrier containers for safe instrument reprocessing.",
    image: "/medical/Nopa Instruments/p4.webp",
    link: "#product-range",
  },
  {
    title: "Endoscopy",
    description:
      "Precision endoscopic instruments for minimally invasive diagnostics and surgery.",
    image: "/medical/Nopa Instruments/p5.webp",
    link: "#product-range",
  },
  {
    title: "Gynecology & Urology",
    description:
      "Specialized surgical instruments engineered for gentle, accurate procedures.",
    image: "/medical/Nopa Instruments/p6.webp",
    link: "#product-range",
  },
  {
    title: "Orthopedics & Trauma",
    description:
      "Robust bone-cutting, holding, and reduction instruments for orthopedic care.",
    image: "/medical/Nopa Instruments/p7.webp",
    link: "#product-range",
  },
  {
    title: "Dental Instruments",
    description:
      "High-precision extraction forceps, elevators, and diagnostic dental tools.",
    image: "/medical/Nopa Instruments/p8.webp",
    link: "#product-range",
  },
  {
    title: "Microsurgery",
    description:
      "Ultra-fine forceps, needle holders, and scissors for delicate micro-procedures.",
    image: "/medical/Nopa Instruments/p9.webp",
    link: "#product-range",
  },
];

/**
 * ProductCategories Section
 *
 * - Tablet (768px–1035px): 2 slides per view.
 * - Laptop / Desktop (1036px+): 3 slides per view.
 * - Custom rectangular bar pagination matching Figma design.
 */
const ProductCategories = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col">
        {/* Top Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-4 w-full max-w-full xl:max-w-[60%]">
            <div className="flex items-stretch gap-4 sm:gap-5 min-[2500px]:gap-7">
              <div className="w-[6px] min-[2500px]:w-[9px] min-[3800px]:w-[12px] bg-[#D20202] shrink-0" />
              <div className="flex flex-col justify-center gap-2 min-[2500px]:gap-3">
                <Typography
                  variant="h4"
                  color="primary"
                  className="uppercase tracking-wide"
                >
                  PRODUCT CATEGORIES .
                </Typography>
                <Typography variant="h2" color="dark">
                  Explore Our Surgical Instruments
                </Typography>
              </div>
            </div>

            <Typography variant="p" color="muted">
              Today, we are one of the Top 5 manufacturers and suppliers of surgical
              instruments and sterilisation containers in Tuttlingen, supplying clients
              from over 120 countries worldwide.
            </Typography>
          </div>

          <div className="shrink-0 self-start min-[1036px]:self-center">
            <Button text="Learn More" href="#product-range" variant="primary" />
          </div>
        </div>

        {/* Swiper Carousel */}
        <div
          className="w-full mt-10 sm:mt-14 min-[2500px]:mt-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) => {
                return `<span class="${className} nopa-rect-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
              2500: { slidesPerView: 3, spaceBetween: 40 },
            }}
            className="w-full !pb-14 min-[2500px]:!pb-20"
          >
            {categories.map((item, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex p-2">
                <div className="relative w-full p-4 sm:p-5 min-[2500px]:p-8 flex flex-col justify-between group">
                  {/* Notched White Card SVG Backdrop matching Figma Rectangle 286 */}
                  <svg
                    viewBox="0 0 533 365"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none z-0 transition-all duration-300"
                    style={{
                      filter: "drop-shadow(0px 3px 8px rgba(0, 0, 0, 0.24))",
                    }}
                  >
                    <path
                      d="M10,0 H523 A10,10 0 0 1 533,10 V291 A10,10 0 0 1 523,301 H395 A10,10 0 0 0 385,311 V355 A10,10 0 0 1 375,365 H10 A10,10 0 0 1 0,355 V10 A10,10 0 0 1 10,0 Z"
                      fill="#FFFFFF"
                    />
                  </svg>

                  {/* Framed Image */}
                  <div className="relative z-10 w-full aspect-[16/10] rounded-[10px] min-[2500px]:rounded-[14px] border border-[#4B5563]/40 bg-white flex items-center justify-center p-4 overflow-hidden mb-5 min-[2500px]:mb-8">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Card Footer: Title & Description (kept clear of bottom-right notch) */}
                  <div className="relative z-10 flex flex-col gap-2 min-[2500px]:gap-4 flex-1 justify-end pr-[30%]">
                    <Typography variant="h3" color="dark">
                      {item.title}
                    </Typography>

                    <Typography
                      variant="p"
                      color="muted"
                      className="line-clamp-2"
                    >
                      {item.description}
                    </Typography>
                  </div>

                  {/* View All Button centered inside the bottom-right cutout */}
                  <div className="absolute bottom-0 right-0 w-[27.77%] h-[17.53%] flex items-center justify-center z-20">
                    <Button
                      text="View All"
                      href={item.link}
                      variant="primary"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .nopa-rect-bullet {
          width: 22px !important;
          height: 11px !important;
          border-radius: 0px !important;
          background-color: transparent !important;
          border: 1px solid #d20202 !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 6px !important;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .swiper-pagination-bullet-active.nopa-rect-bullet {
          width: 119px !important;
          background-color: #d20202 !important;
          border-color: #d20202 !important;
        }
        .swiper-pagination-bullets {
          bottom: 0px !important;
        }
        @media (min-width: 2500px) {
          .nopa-rect-bullet {
            width: 34px !important;
            height: 16px !important;
          }
          .swiper-pagination-bullet-active.nopa-rect-bullet {
            width: 170px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductCategories;
