"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Typography from "./Typography";
import { LongArrowIcon } from "./Button";

import "swiper/css";
import "swiper/css/pagination";

const products = [
  { title: "Open Surgery", image: "/medical/rudolf-medical/p1.webp", link: "#products" },
  { title: "ENT", image: "/medical/rudolf-medical/p2.webp", link: "#products" },
  { title: "NEURO BASIC", image: "/medical/rudolf-medical/p3.webp", link: "#products" },
  { title: "Laparoscopy", image: "/medical/rudolf-medical/p4.webp", link: "#products" },
  { title: "Endo Gynecology", image: "/medical/rudolf-medical/p5.webp", link: "#products" },
  { title: "Endo Urology", image: "/medical/rudolf-medical/p6.webp", link: "#products" },
  { title: "Arthroscopy", image: "/medical/rudolf-medical/p7.webp", link: "#products" },
  { title: "Endoscopy Tower", image: "/medical/rudolf-medical/p8.webp", link: "#products" },
  { title: "Container", image: "/medical/rudolf-medical/p9.webp", link: "#products" },
  { title: "SET Recommendations", image: "/medical/rudolf-medical/p10.webp", link: "#products" },
];

/**
 * Products Section
 *
 * Centered header (`xl:max-w-[70%]`) + 10-card Swiper carousel:
 * - Mobile (<768px): 1 slide
 * - Tablet (768px-1035px): 2 slides
 * - Laptop (1036px-1279px): 3 slides
 * - Desktop (>=1280px): 4 slides
 */
const Products = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#141916] overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Section Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <Typography
            variant="eyebrow"
            color="primary-muted"
            className="tracking-wider uppercase"
          >
            OUR PRODUCT PORTFOLIO
          </Typography>
          <Typography variant="h2" color="white" className="leading-[1.35]">
            Comprehensive Surgical Solutions for Every Specialty
          </Typography>
          <Typography
            variant="p"
            color="white"
            className="text-white/80 leading-[1.6]"
          >
            Explore an extensive range of precision-engineered surgical
            instruments and advanced medical equipment designed to meet the
            demands of modern healthcare. From conventional surgical instruments
            to specialized endoscopic solutions, RUDOLF Medical delivers
            quality, reliability and functionality for healthcare professionals
            worldwide.
          </Typography>
        </div>

        {/* Products Swiper Carousel */}
        <div
          className="w-full mt-10 sm:mt-14 min-[2500px]:mt-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) => {
                return `<span class="${className} rudolf-dot-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 28 },
              2500: { slidesPerView: 4, spaceBetween: 40 },
            }}
            className="w-full !pb-12 min-[2500px]:!pb-16"
          >
            {products.map((product, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex">
                <div className="w-full flex flex-col gap-2.5 min-[2500px]:gap-4 group">
                  {/* Top Image Frame */}
                  <div className="w-full aspect-[390/468] rounded-[5px] min-[2500px]:rounded-[8px] overflow-hidden bg-[#181818] border border-[#2A382E]/60">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Bottom Title + CTA Box */}
                  <div className="w-full bg-[#1A201B] border border-[#2A382E] rounded-[5px] min-[2500px]:rounded-[8px] py-3.5 px-4 min-[2500px]:py-5 min-[2500px]:px-6 min-[3800px]:py-7 flex flex-col items-center justify-center gap-2 min-[2500px]:gap-3.5 text-center">
                    <h3 className="text-[1.25rem] sm:text-[1.375rem] min-[2500px]:text-[2rem] min-[3800px]:text-[2.625rem] font-bold text-white leading-tight">
                      {product.title}
                    </h3>

                    <Link
                      href={product.link}
                      className="inline-flex items-center justify-center gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5 border-2 border-[#89B20D] text-[#89B20D] hover:bg-[#89B20D] hover:text-[#0A0D0B] rounded-[5px] px-4 py-1 min-[2500px]:px-6 min-[2500px]:py-2 min-[3800px]:px-8 min-[3800px]:py-3 transition-all duration-300 group/btn cursor-pointer"
                    >
                      <span className="button whitespace-nowrap">
                        Explore Products
                      </span>
                      <LongArrowIcon
                        className="w-[18px] h-3 sm:w-5 sm:h-3.5 lg:w-[22px] lg:h-3.5 2k:w-8 2k:h-5 4k:w-11 4k:h-7 group-hover/btn:translate-x-1 transition-transform duration-300 shrink-0"
                      />
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .rudolf-dot-bullet {
          width: 10px !important;
          height: 10px !important;
          border-radius: 9999px !important;
          background-color: #d9d9d9 !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 4px !important;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active.rudolf-dot-bullet {
          width: 12px !important;
          height: 12px !important;
          background-color: #7ea30f !important;
        }
        @media (min-width: 768px) {
          .rudolf-dot-bullet {
            width: 12px !important;
            height: 12px !important;
            margin: 0 5px !important;
          }
          .swiper-pagination-bullet-active.rudolf-dot-bullet {
            width: 14px !important;
            height: 14px !important;
          }
        }
        @media (min-width: 2500px) {
          .rudolf-dot-bullet {
            width: 18px !important;
            height: 18px !important;
            margin: 0 8px !important;
          }
          .swiper-pagination-bullet-active.rudolf-dot-bullet {
            width: 22px !important;
            height: 22px !important;
          }
        }
        @media (min-width: 3800px) {
          .rudolf-dot-bullet {
            width: 24px !important;
            height: 24px !important;
            margin: 0 12px !important;
          }
          .swiper-pagination-bullet-active.rudolf-dot-bullet {
            width: 30px !important;
            height: 30px !important;
          }
        }
        .swiper-pagination-bullets {
          bottom: 0px !important;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </section>
  );
};

export default Products;
