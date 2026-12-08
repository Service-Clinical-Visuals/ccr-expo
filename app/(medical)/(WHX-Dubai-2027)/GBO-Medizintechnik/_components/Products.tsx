"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Typography from "./Typography";
import Button from "./Button";

import "swiper/css";
import "swiper/css/pagination";

const products = [
  {
    title: "Hochtontherapie",
    description: "High-tone therapy is an advanced form of electrotherapy.",
    image: "/medical/GBO%20Medizintechnik/p1.webp",
    link: "#product-overview",
  },
  {
    title: "PNP treatment",
    description: "PNP causes nerve pain, tingling, and numbness.",
    image: "/medical/GBO%20Medizintechnik/p2.webp",
    link: "#product-overview",
  },
  {
    title: "Electrotherapy",
    description: "Electrotherapy supports natural healing.",
    image: "/medical/GBO%20Medizintechnik/p3.webp",
    link: "#product-overview",
  },
  {
    title: "Ultrasound therapy",
    description: "Ultrasound therapy aids muscle and joint treatment.",
    image: "/medical/GBO%20Medizintechnik/p4.webp",
    link: "#product-overview",
  },
  {
    title: "High-frequency heat therapy",
    description: "High-frequency heat therapy targets deep and superficial tissues.",
    image: "/medical/GBO%20Medizintechnik/p5.webp",
    link: "#product-overview",
  },
  {
    title: "Extension beds",
    description: "Extension tables provide heat, vibration, and stretching therapy.",
    image: "/medical/GBO%20Medizintechnik/p6.webp",
    link: "#product-overview",
  },
  {
    title: "skinnylift",
    description: "Skinny LIFT offers innovative beauty treatments.",
    image: "/medical/GBO%20Medizintechnik/p7.webp",
    link: "#product-overview",
  },
];

/**
 * Products Section ("OUR PRODUCTS")
 *
 * - Responsive Swiper carousel: 1 slide on mobile, 2 on tablet (768px-1035px), 3 on laptop/desktop (1036px+).
 */
const Products = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="w-full max-w-full xl:max-w-[70%] space-y-3 min-[2500px]:space-y-5">
            <div className="inline-flex items-center gap-3 min-[2500px]:gap-4">
              <Typography variant="h4" color="primary" className="uppercase tracking-wide !font-bold">
                OUR PRODUCTs
              </Typography>
              <span className="w-6 min-[2500px]:w-9 min-[3800px]:w-12 h-[2px] min-[2500px]:h-[3px] bg-[var(--color-primary)] rounded-full" />
            </div>

            <Typography variant="h2" color="dark">
              Medical Technology for{" "}
              <span className="text-[var(--color-primary)] !text-[length:inherit] !font-bold">
                Every Therapy Need
              </span>
            </Typography>

            <Typography variant="p" color="body">
              GBO offers 6 therapy methods and 19 in-house products, combining
              proven technology, easy operation, and German quality for
              professional care.
            </Typography>
          </div>

          <div className="shrink-0 self-start min-[1036px]:self-center">
            <Button
              text="View All Products"
              href="#product-overview"
              variant="primary"
              showIcon={true}
            />
          </div>
        </div>

        {/* Swiper Carousel */}
        <div className="w-full" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) => {
                return `<span class="${className} gbo-pill-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
              2500: { slidesPerView: 3, spaceBetween: 40 },
            }}
            className="gbo-products-swiper w-full !pb-12 min-[2500px]:!pb-16"
          >
            {products.map((product) => (
              <SwiperSlide key={product.title} className="!h-auto flex p-1.5">
                <div className="w-full h-full bg-white rounded-[20px] min-[2500px]:rounded-[28px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-shadow duration-300 p-4 sm:p-5 min-[2500px]:p-7 min-[3800px]:p-10 flex flex-col group">
                  {/* Image Frame */}
                  <div className="w-full aspect-[16/10] rounded-[16px] min-[2500px]:rounded-[24px] border border-[#4B5563]/16 overflow-hidden bg-white flex items-center justify-center mb-5 min-[2500px]:mb-7 shrink-0">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Card Footer */}
                  <div className="flex-1 flex flex-col justify-between gap-2 min-[2500px]:gap-3">
                    <div className="flex items-center gap-2.5 min-[2500px]:gap-4">
                      <span className="w-1.5 min-[2500px]:w-2 min-[3800px]:w-3 h-7 min-[2500px]:h-10 min-[3800px]:h-14 bg-[#EA8C2B] rounded-full shrink-0" />
                      <h3 className="text-[#333333] line-clamp-1">{product.title}</h3>
                    </div>

                    <div className="flex items-end justify-between gap-4 pl-4 min-[2500px]:pl-6">
                      <p className="text-[#4A4A4A] line-clamp-2 flex-1">
                        {product.description}
                      </p>

                      <Link
                        href={product.link}
                        className="inline-flex items-center gap-1.5 min-[2500px]:gap-2.5 min-[3800px]:gap-4 text-[#EA8C2B] hover:text-[#D47818] button !font-bold whitespace-nowrap shrink-0 group/link transition-colors"
                      >
                        <span>View All</span>
                        <ArrowRight
                          className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 group-hover/link:translate-x-1 transition-transform duration-300"
                          strokeWidth={2}
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .gbo-products-swiper .swiper-wrapper {
          display: flex;
          align-items: stretch;
        }
        .gbo-pill-bullet {
          width: 48px !important;
          height: 6px !important;
          border-radius: 20px !important;
          background-color: #efefef !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 4px !important;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active.gbo-pill-bullet {
          width: 72px !important;
          background-color: #ea8c2b !important;
        }
        .swiper-pagination-bullets {
          bottom: 0px !important;
        }
      `}</style>
    </section>
  );
};

export default Products;
