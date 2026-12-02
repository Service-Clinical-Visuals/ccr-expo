"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Typography from "./Typography";
import Button from "./Button";
import SectionBadge from "./SectionBadge";

import "swiper/css";
import "swiper/css/pagination";

const products = [
  {
    title: "Arthroscopic",
    image: "/medical/dewimed/p1.webp",
    link: "#products",
  },
  {
    title: "Orthodontics",
    image: "/medical/dewimed/p2.webp",
    link: "#products",
  },
  {
    title: "Surgical Lights",
    image: "/medical/dewimed/p3.webp",
    link: "#products",
  },
  {
    title: "Sterile Containers",
    image: "/medical/dewimed/p4.webp",
    link: "#products",
  },
  {
    title: "General Surgery & Dental",
    image: "/medical/dewimed/p5.webp",
    link: "#products",
  },
];

const Products = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col">
        {/* Header Row */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full max-w-full xl:max-w-[70%]">
            <SectionBadge text="PRODUCT" />
            <Typography variant="h2" color="dark" className="leading-snug">
              Precision in Every Instrument
            </Typography>
            <Typography variant="p" color="muted" className="leading-relaxed">
              Explore DEWIMED&apos;s precision-engineered arthroscopy instruments for reliable surgical performance.
            </Typography>
          </div>

          <div className="shrink-0 self-start md:self-center">
            <Button text="View All" href="#products" variant="primary" />
          </div>
        </div>

        {/* Products Carousel */}
        <div className="w-full mt-10 sm:mt-14 2k:mt-20" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) => {
                return `<span class="${className} dewimed-pill-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
              2500: { slidesPerView: 3, spaceBetween: 40 },
            }}
            className="w-full !pb-12 sm:!pb-14 2k:!pb-20"
          >
            {products.map((product, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex p-1.5">
                <div className="w-full bg-white rounded-[5px] p-4 sm:p-5 2k:p-8 4k:p-10 shadow-[0_2px_8px_rgba(99,99,99,0.2)] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
                  {/* Image Frame */}
                  <div className="w-full aspect-[16/10] rounded-[5px] overflow-hidden bg-gray-50 mb-4 sm:mb-5 2k:mb-8">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Card Footer Row */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Typography variant="h3" color="dark" className="truncate">
                      {product.title}
                    </Typography>

                    <Link
                      href={product.link}
                      className="inline-flex items-center gap-2 2k:gap-3.5 4k:gap-5 text-[var(--color-accent)] font-bold shrink-0 group/link cursor-pointer"
                    >
                      <span className="navbar !font-bold text-[var(--color-accent)] whitespace-nowrap">
                        View All
                      </span>
                      <span className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 xl:w-9 xl:h-9 2k:w-14 2k:h-14 4k:w-18 4k:h-18 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white transition-transform duration-300 group-hover/link:translate-x-1">
                        <ArrowRight
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-4.5 md:h-4.5 xl:w-5 xl:h-5 2k:w-8 2k:h-8 4k:w-10 4k:h-10"
                          strokeWidth={2.5}
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .dewimed-pill-bullet {
          width: 28px !important;
          height: 8px !important;
          border-radius: 5px !important;
          background-color: #ffffff !important;
          border: 2px solid #F8854A !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 5px !important;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .swiper-pagination-bullet-active.dewimed-pill-bullet {
          width: 72px !important;
          background-color: #F8854A !important;
          border-color: #F8854A !important;
        }
        @media (min-width: 2500px) {
          .dewimed-pill-bullet {
            width: 42px !important;
            height: 12px !important;
            margin: 0 7px !important;
          }
          .swiper-pagination-bullet-active.dewimed-pill-bullet {
            width: 108px !important;
          }
        }
        @media (min-width: 3800px) {
          .dewimed-pill-bullet {
            width: 56px !important;
            height: 16px !important;
            border-width: 3px !important;
            margin: 0 10px !important;
          }
          .swiper-pagination-bullet-active.dewimed-pill-bullet {
            width: 144px !important;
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
