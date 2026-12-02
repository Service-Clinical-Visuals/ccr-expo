"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const products = [
  { title: "Endoscopy", image: "/medical/elcon/p1.webp" },
  { title: "Surgical Instruments", image: "/medical/elcon/p2.webp" },
  { title: "Sterilization Containers", image: "/medical/elcon/p3.webp" },
  { title: "Engine Systems", image: "/medical/elcon/p4.webp" },
  { title: "Station Vessels", image: "/medical/elcon/p5.webp" },
  { title: "Surgical Saws", image: "/medical/elcon/p6.webp" },
  { title: "Specialty Instruments", image: "/medical/elcon/p7.webp" },
];

const Products = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-20">
        {/* Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="w-full max-w-full xl:max-w-[70%] space-y-3 sm:space-y-4 min-[2500px]:space-y-6">
            <div className="flex items-center gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7">
              <span className="w-[5px] sm:w-[6px] min-[2500px]:w-[8px] min-[3800px]:w-[11px] h-10 sm:h-12 min-[2500px]:h-16 min-[3800px]:h-22 bg-[#EA8C2B] rounded-[10px] shrink-0" />
              <Typography
                variant="h4"
                color="primary"
                className="uppercase tracking-wide !font-bold"
              >
                PRODUCTS
              </Typography>
            </div>

            <Typography variant="h2" color="dark">
              Precision Instruments for Every Medical Need
            </Typography>

            <Typography variant="p" color="muted">
              Explore ELCON&apos;s range of high-quality surgical instruments, endoscopy solutions
              and specialised medical equipment, designed with precision, quality and innovation in
              mind.
            </Typography>
          </div>

          <div className="shrink-0 self-start min-[1036px]:self-center">
            <Button text="View All" href="#products" />
          </div>
        </div>

        {/* Products Carousel */}
        <div className="w-full" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) => {
                return `<span class="${className} elcon-pill-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
              1280: { slidesPerView: 3, spaceBetween: 32 },
            }}
            className="w-full !pb-12 sm:!pb-14 min-[2500px]:!pb-20"
          >
            {products.map((product, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex">
                <div className="w-full aspect-[16/11] rounded-[10px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[22px] overflow-hidden border border-gray-200/80 shadow-sm bg-white group cursor-pointer">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .elcon-pill-bullet {
          width: 6px !important;
          height: 6px !important;
          border-radius: 9999px !important;
          background-color: #ffffff !important;
          border: 1px solid #ea8c2b !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 3px !important;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active.elcon-pill-bullet {
          width: 28px !important;
          border-radius: 5px !important;
          background-color: #ea8c2b !important;
          border-color: #ea8c2b !important;
        }
        @media (min-width: 481px) {
          .elcon-pill-bullet {
            width: 8px !important;
            height: 8px !important;
          }
          .swiper-pagination-bullet-active.elcon-pill-bullet {
            width: 36px !important;
          }
        }
        @media (min-width: 768px) {
          .elcon-pill-bullet {
            width: 10px !important;
            height: 10px !important;
            margin: 0 4px !important;
          }
          .swiper-pagination-bullet-active.elcon-pill-bullet {
            width: 48px !important;
          }
        }
        @media (min-width: 2500px) {
          .elcon-pill-bullet {
            width: 16px !important;
            height: 16px !important;
            border-width: 2px !important;
            margin: 0 6px !important;
          }
          .swiper-pagination-bullet-active.elcon-pill-bullet {
            width: 76px !important;
            border-radius: 8px !important;
          }
        }
        @media (min-width: 3800px) {
          .elcon-pill-bullet {
            width: 22px !important;
            height: 22px !important;
            border-width: 2.5px !important;
            margin: 0 9px !important;
          }
          .swiper-pagination-bullet-active.elcon-pill-bullet {
            width: 108px !important;
            border-radius: 11px !important;
          }
        }
        .swiper-pagination-bullets {
          bottom: 0px !important;
        }
      `}</style>
    </section>
  );
};

export default Products;
