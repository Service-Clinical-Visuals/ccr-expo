"use client";

import React from "react";
import Typography from "./Typography";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const products = [
  {
    title: "ProCell II",
    description: "Prevention & treatment of pressure ulcers grade II.",
    image: "/medical/Prime Medical/s1.webp",
    link: "#products",
  },
  {
    title: "ProCell II Hybrid",
    description: "A combination of memory foam and air cells for prevention of ulcers.",
    image: "/medical/Prime Medical/s2.webp",
    link: "#products",
  },
  {
    title: "ProCell III",
    description: "Prevention & treatment of pressure ulcers grade II.",
    image: "/medical/Prime Medical/s3.webp",
    link: "#products",
  },
  {
    title: "ProCell IV",
    description: "Prevention for high risk patients & intensive treatment...",
    image: "/medical/Prime Medical/s4.webp",
    link: "#products",
  },
  {
    title: "ProCell V",
    description: "Prevention for high risk patients & intensive treatment of pressure...",
    image: "/medical/Prime Medical/s1.webp",
    link: "#products",
  },
  {
    title: "Optiva IV",
    description: "Prevention for high risk patients & intensive treatment of...",
    image: "/medical/Prime Medical/s2.webp",
    link: "#products",
  },
  {
    title: "BariCell IV B",
    description: "Prevention for high risk patients & intensive treatment...",
    image: "/medical/Prime Medical/s3.webp",
    link: "#products",
  },
  {
    title: "FlowCell",
    description: "Low-air-loss therapy, preventing pressure ulcers...",
    image: "/medical/Prime Medical/s4.webp",
    link: "#products",
  },
];

/**
 * Products Section - Prime Medical Solutions
 *
 * 1. Background: `#F5F5F5` with subtle wavy background asset (`bg.webp`).
 * 2. Header: Centered with `xl:max-w-[70%]` width constraint.
 * 3. Swiper Carousel:
 *    - 1 slide (<768px), 2 slides (768px–1035px Tablet), 3 slides (1036px–1279px Laptop), 4 slides (>=1280px Desktop).
 *    - Card with `rounded-[24px] sm:rounded-[30px]`, inner image frame, and circular `#007682` `ArrowUpRight` action button.
 */
const Products = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F5F5F5] bg-[url('/medical/Prime%20Medical/bg_light.webp')] bg-cover bg-center bg-no-repeat overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Section Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 sm:space-y-4"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="capitalize">
            Dynamic solutions for specific market requirements.
          </Typography>
          <Typography variant="p" color="muted">
            We offer high-end systems for both prevention and treatment of pressure ulcers in any care environment. The range of mattresses and pumps can be equipped with smart features to assist the care giver as well as the user. Following the requested product lifecycle, we offer combinations of PVC, N/PVC, N/PU and TPU with the highest production standards in the market.
          </Typography>
        </div>

        {/* Products Carousel */}
        <div className="w-full mt-10 sm:mt-14 min-[2500px]:mt-20" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) => {
                return `<span class="${className} prime-pill-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
              1280: { slidesPerView: 4, spaceBetween: 32 },
            }}
            className="w-full !pb-14 min-[2500px]:!pb-20"
          >
            {products.map((product, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex p-2">
                <div className="relative w-full aspect-[390/477] flex flex-col justify-between group drop-shadow-[0_3px_8px_rgba(0,0,0,0.24)]">
                  {/* Single-Path Notched White Card Silhouette (matches Figma Subtract 390x477) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 390 477"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full z-0"
                  >
                    <path
                      d="M 37 0 H 353 A 37 37 0 0 1 390 37 V 362 A 21 21 0 0 1 369 383 H 334 A 32 32 0 0 0 302 415 V 456 A 21 21 0 0 1 281 477 H 37 A 37 37 0 0 1 0 440 V 37 A 37 37 0 0 1 37 0 Z"
                      fill="#FFFFFF"
                    />
                  </svg>

                  {/* Card Content */}
                  <div className="relative z-10 flex flex-col justify-between h-full p-[6.5%] pt-[6%] pb-[5%]">
                    {/* Inner Image Frame */}
                    <div className="w-full aspect-[336/330] rounded-[20px] min-[3800px]:rounded-[32px] border border-[#111111]/25 flex items-center justify-center p-4 sm:p-5 bg-white overflow-hidden cursor-pointer">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="max-w-full max-h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* Title & Description (kept clear of bottom-right cutout) */}
                    <div className="flex flex-col gap-1 pr-[24%] mt-auto pt-3">
                      <Typography variant="h3" color="dark" className="capitalize truncate">
                        {product.title}
                      </Typography>
                      <Typography variant="p" color="muted" className="line-clamp-2">
                        {product.description}
                      </Typography>
                    </div>
                  </div>

                  {/* Circular Action Button tucked inside the bottom-right cutout */}
                  <Link
                    href={product.link}
                    aria-label={`View ${product.title}`}
                    className="absolute bottom-[3.2%] right-[2.2%] z-20 overflow-hidden w-[16.8%] aspect-square rounded-full bg-[#007682] border-2 border-[#007682] text-white flex items-center justify-center shadow-sm group/btn cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#004B54] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out"
                    />
                    <ArrowUpRight
                      className="relative z-10 w-[44%] h-[44%]"
                      strokeWidth={2.2}
                    />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .prime-pill-bullet {
          width: 8px !important;
          height: 8px !important;
          border-radius: 9999px !important;
          background-color: #d9d9d9 !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 4px !important;
          transition: all 0.3s ease;
          border: none !important;
        }
        .swiper-pagination-bullet-active.prime-pill-bullet {
          width: 76px !important;
          border-radius: 0px !important;
          background-color: #007682 !important;
        }
        .swiper-pagination-bullets {
          bottom: 0px !important;
        }
        @media (min-width: 2500px) {
          .prime-pill-bullet {
            width: 12px !important;
            height: 12px !important;
          }
          .swiper-pagination-bullet-active.prime-pill-bullet {
            width: 110px !important;
          }
        }
        @media (min-width: 3800px) {
          .prime-pill-bullet {
            width: 16px !important;
            height: 16px !important;
          }
          .swiper-pagination-bullet-active.prime-pill-bullet {
            width: 148px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Products;
