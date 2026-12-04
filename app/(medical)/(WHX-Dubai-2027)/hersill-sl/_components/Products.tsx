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
  { title: "Anaesthesia", image: "/medical/hersill-sl/p1.webp", link: "#" },
  { title: "Ventilation", image: "/medical/hersill-sl/p2.webp", link: "#" },
  { title: "Hospital pipeline equipment", image: "/medical/hersill-sl/p3.webp", link: "#" },
  { title: "Oxygen therapy", image: "/medical/hersill-sl/p4.webp", link: "#" },
  { title: "Medical suction", image: "/medical/hersill-sl/p5.webp", link: "#" },
  { title: "Ambulance equipment", image: "/medical/hersill-sl/p6.webp", link: "#" },
  { title: "Home care", image: "/medical/hersill-sl/p7.webp", link: "#" },
  { title: "Emergency", image: "/medical/hersill-sl/p8.webp", link: "#" },
];

/**
 * Our Product Range Section
 */
const Products = () => {
  return (
    <section id="products" className="w-full py-16 xl:py-24 bg-[#F5F5F5] overflow-hidden">
      <div className="custom-container flex flex-col">
        {/* Top Split Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-end justify-between gap-6 pb-6 border-b border-black/25"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full min-[1036px]:max-w-[48%]">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 min-[2500px]:px-6 min-[2500px]:py-2.5 min-[3800px]:px-8 min-[3800px]:py-3.5 rounded-full border border-[#18191A]/10">
              <span className="w-1.5 h-1.5 min-[2500px]:w-2.5 min-[2500px]:h-2.5 min-[3800px]:w-3.5 min-[3800px]:h-3.5 rounded-full bg-[#1976D2] shrink-0" />
              <span className="uppercase tracking-wide font-medium text-[#4A4A4A]">
                Our Product Range
              </span>
            </div>

            <Typography variant="h2" color="dark" className="leading-[1.4]">
              Advanced Medical Equipment for Every Healthcare Need
            </Typography>
          </div>

          <div className="w-full min-[1036px]:max-w-[45%] min-[1036px]:text-right">
            <Typography variant="p" color="muted" className="leading-relaxed">
              HERSILL offers a comprehensive range of innovative medical
              equipment and healthcare solutions, designed to support medical
              professionals across hospitals, emergency services, home care, and
              critical care environments.
            </Typography>
          </div>
        </div>

        {/* Products Carousel */}
        <div className="w-full mt-10" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
            }}
            className="w-full !pb-12 hersill-swiper"
          >
            {products.map((product) => (
              <SwiperSlide key={product.title} className="!h-auto flex p-1.5">
                <div className="w-full bg-white rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-12 shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  {/* Inner Image Frame */}
                  <div className="w-full aspect-[483/341] rounded-[15px] min-[2500px]:rounded-[22px] min-[3800px]:rounded-[28px] border border-black/25 overflow-hidden bg-white flex items-center justify-center mb-5 cursor-pointer">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Bottom Title & Circular Arrow Button */}
                  <div className="flex items-center justify-between gap-4 mt-auto">
                    <Typography variant="h3" color="dark" className="leading-snug">
                      {product.title}
                    </Typography>

                    <Link
                      href={product.link}
                      aria-label={`View ${product.title}`}
                      className="group/btn relative overflow-hidden w-11 h-11 sm:w-12 sm:h-12 min-[2500px]:w-16 min-[2500px]:h-16 min-[3800px]:w-24 min-[3800px]:h-24 rounded-full bg-[#124379] text-white flex items-center justify-center shadow-[0_3px_8px_rgba(0,0,0,0.24)] transition-colors duration-500 ease-out shrink-0"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-out bg-[#1976D2]"
                      />
                      <ArrowUpRight
                        className="relative z-10 w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        strokeWidth={2.25}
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
        .hersill-swiper .swiper-pagination {
          bottom: 0px !important;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
        }
        .hersill-swiper .swiper-pagination-bullet {
          width: 9px !important;
          height: 9px !important;
          border-radius: 36px !important;
          background-color: #d9d9d9 !important;
          opacity: 1 !important;
          margin: 0 !important;
          transition: all 0.3s ease;
        }
        .hersill-swiper .swiper-pagination-bullet-active {
          width: 64px !important;
          background-color: #124379 !important;
        }
      `}</style>
    </section>
  );
};

export default Products;
