"use client";

import React from "react";
import Typography from "./Typography";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const productionImages = [
  {
    src: "/medical/Genostis AG/p1.webp",
    alt: "Swiss cleanroom manufacturing operator",
  },
  {
    src: "/medical/Genostis AG/p2.webp",
    alt: "Automated medical implant production line",
  },
  {
    src: "/medical/Genostis AG/p3.webp",
    alt: "Precision CNC and automated manufacturing equipment",
  },
  {
    src: "/medical/Genostis AG/p4.webp",
    alt: "Optical inspection and quality control tomoscope",
  },
];

/**
 * AutomatedManufacturing Section ("Advanced Automated Manufacturing & Production Excellence")
 *
 * Split header row + horizontal Swiper carousel of production facility images
 * with Genostis pill pagination.
 */
const AutomatedManufacturing = () => {
  return (
    <section
      id="manufacturing"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
        {/* Split Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-center justify-between gap-4 sm:gap-6"
          data-aos="fade-up"
        >
          <div className="w-full min-[1036px]:max-w-[42%]">
            <Typography variant="h2" color="dark" className="leading-[1.5]">
              Advanced Automated Manufacturing &amp; Production Excellence
            </Typography>
          </div>

          <div className="w-full min-[1036px]:max-w-[50%]">
            <Typography
              variant="p"
              color="muted"
              className="min-[1036px]:text-right leading-[1.65]"
            >
              Our manufacturing facility is located in Switzerland, a region
              renowned for precision engineering, world-class watchmaking,
              advanced medical technology, and innovative automated production
              standards.
            </Typography>
          </div>
        </div>

        {/* Production Carousel */}
        <div className="w-full" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) =>
                `<span class="${className} genostis-pill-bullet"></span>`,
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 2, spaceBetween: 32 },
            }}
            className="w-full !pb-14 min-[2500px]:!pb-20"
          >
            {productionImages.map((img, idx) => (
              <SwiperSlide key={idx} className="p-1.5">
                <div className="w-full aspect-[820/475] rounded-[24px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] overflow-hidden shadow-[0_3px_8px_rgba(0,0,0,0.24)] group cursor-pointer">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default AutomatedManufacturing;
