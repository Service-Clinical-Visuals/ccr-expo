"use client";

import React from "react";
import Link from "next/link";
import { Calendar, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Typography from "./Typography";

import "swiper/css";
import "swiper/css/pagination";

const newsItems = [
  {
    title: "Partnering for global impact...",
    date: "06.05.2026",
    excerpt:
      "With Activa, we have gained a strong partner with many years of experience in hospital sales and implant...",
    image: "/medical/Genostis AG/n1.webp",
  },
  {
    title: "Beyond the Booth: Dinner...",
    date: "12.01.2026",
    excerpt:
      "While the days at WHX Dubai are dedicated to products and partnerships, the evenings are about...",
    image: "/medical/Genostis AG/n2.webp",
  },
  {
    title: "Genostis at MEDICA 2025",
    date: "21.11.2025",
    excerpt:
      "4 days, countless conversations, many thanks, and one clear conclusion. See some moments of our week...",
    image: "/medical/Genostis AG/n3.webp",
  },
  {
    title: "Genostis at SICOT 2025",
    date: "19.09.2025",
    excerpt:
      "We extend our gratitude to all who attended the SICOT conference, with special thanks to the visitors...",
    image: "/medical/Genostis AG/n4.webp",
  },
  {
    title: "Genostis Symposium at SICOT...",
    date: "12.09.2025",
    excerpt:
      "Happy to reflect on our symposium last week at SICOT 2025: it was great to see such a strong turnout for...",
    image: "/medical/Genostis AG/n5.webp",
  },
  {
    title: "Complex Distal Radius Fracture...",
    date: "22.08.2025",
    excerpt:
      "We are pleased to highlight a recent complex trauma case treated by Dr. Juan M.ª Martín de Arriba...",
    image: "/medical/Genostis AG/n6.webp",
  },
];

/**
 * LatestNews Section ("Latest News, Updates & Global Highlights")
 *
 * Split header row + 4-column desktop Swiper carousel (1 col mobile, 2 cols tablet,
 * 3 cols laptop, 4 cols desktop) with overlapping circular crimson arrow buttons.
 */
const LatestNews = () => {
  return (
    <section
      id="news"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
        {/* Split Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-center justify-between gap-4 sm:gap-6"
          data-aos="fade-up"
        >
          <div className="w-full min-[1036px]:max-w-[35%]">
            <Typography variant="h2" color="dark" className="leading-[1.5]">
              Latest News, Updates &amp; Global Highlights
            </Typography>
          </div>

          <div className="w-full min-[1036px]:max-w-[52%]">
            <Typography
              variant="p"
              color="muted"
              className="min-[1036px]:text-right leading-[1.65]"
            >
              Stay updated with Genostis&apos; latest news, global
              partnerships, industry events, product developments, and
              innovations shaping the future of orthopaedic solutions while
              strengthening international collaborations and advancing healthcare
              worldwide.
            </Typography>
          </div>
        </div>

        {/* News Carousel */}
        <div className="w-full" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) =>
                `<span class="${className} genostis-pill-bullet"></span>`,
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
              1280: { slidesPerView: 4, spaceBetween: 28 },
            }}
            className="w-full !pb-14 min-[2500px]:!pb-20"
          >
            {newsItems.map((item, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex p-2 pb-14 sm:pb-16 min-[2500px]:pb-22">
                <div className="relative w-full bg-white rounded-[24px] sm:rounded-[30px] min-[2500px]:rounded-[42px] min-[3800px]:rounded-[56px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-4 sm:p-5 min-[2500px]:p-7 min-[3800px]:p-10 pb-12 sm:pb-14 min-[2500px]:pb-20 min-[3800px]:pb-28 flex flex-col group hover:shadow-xl transition-shadow duration-300">
                  {/* Card Image */}
                  <div className="w-full aspect-[356/249] rounded-[20px] sm:rounded-[25px] min-[2500px]:rounded-[36px] overflow-hidden mb-4 min-[2500px]:mb-6">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col gap-2 min-[2500px]:gap-3.5 flex-1">
                    <Typography
                      variant="h3"
                      color="dark"
                      className="capitalize leading-[1.4] line-clamp-1"
                    >
                      {item.title}
                    </Typography>

                    <div className="flex items-center gap-2 min-[2500px]:gap-3 text-[#4A4A4A]">
                      <Calendar
                        className="w-4 h-4 sm:w-5 sm:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-[#688391] shrink-0"
                        strokeWidth={2}
                      />
                      <span className="text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl font-normal">
                        {item.date}
                      </span>
                    </div>

                    <Typography
                      variant="p"
                      color="muted"
                      className="leading-[1.5] line-clamp-3 mt-1"
                    >
                      {item.excerpt}
                    </Typography>
                  </div>

                  {/* Bottom-Center Overlapping Circular Arrow Button */}
                  <Link
                    href="#news"
                    aria-label={`Read more about ${item.title}`}
                    className="absolute left-1/2 -translate-x-1/2 -bottom-10 sm:-bottom-[44px] min-[2500px]:-bottom-14 min-[3800px]:-bottom-18 w-[76px] h-[76px] sm:w-[82px] sm:h-[82px] min-[2500px]:w-[110px] min-[2500px]:h-[110px] min-[3800px]:w-[144px] min-[3800px]:h-[144px] rounded-full bg-[#9F0215] text-white border-[7px] sm:border-[8px] min-[2500px]:border-[10px] border-white flex items-center justify-center overflow-hidden group/btn z-10"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#688391] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out pointer-events-none"
                    />
                    <ArrowUpRight
                      className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-18 min-[3800px]:h-18"
                      strokeWidth={2.25}
                    />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
