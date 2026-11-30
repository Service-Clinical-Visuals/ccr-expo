"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const newsItems = [
  {
    title: "Summer Time / Medical Fair Asia",
    category: "Bricon Medical, Exhibitions",
    excerpt:
      "Summer Break & Upcoming Trade Fair We’re taking a summer break:Our company will be closed from 10 to 21 August 2026.",
    image: "/medical/bricon/n1.webp",
  },
  {
    title: "WHX Dubai",
    category: "Exhibitions",
    excerpt:
      "Bricon is proud to be part of the WHX Dubai formerly (Arab Health) this year again, the meeting point for the global...",
    image: "/medical/bricon/n2.webp",
  },
  {
    title: "Merry Christmas",
    category: "Bricon Medical, Bricon Technology",
    excerpt:
      "As the festive season arrives, Bricon extends warm Christmas wishes to our customers, partners, healthcare professionals...",
    image: "/medical/bricon/n3.webp",
  },
  {
    title: "See you at DWG",
    category: "Exhibitions",
    excerpt:
      "From December 10–12, 2025, the spine community will gather at the DWG Congress in the RheinMain CongressCenter...",
    image: "/medical/bricon/n4.webp",
  },
  {
    title: "Let’s connect at Eurospine 2025",
    category: "Exhibitions",
    excerpt:
      "Let’s Connect at Eurospine 2025 From 22–24 October 2025, the Bella Center in Copenhagen will once again become...",
    image: "/medical/bricon/n5.webp",
  },
];

const NewsUpdates = () => {
  return (
    <section id="news" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col items-center">
        {/* Section Header: Centered with xl:max-w-[70%] */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5 min-[3800px]:space-y-7"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="capitalize tracking-tight">
            News &amp; Updates
          </Typography>
          <Typography variant="p" color="muted" className="leading-relaxed">
            Discover the latest news, announcements and updates from Bricon. Explore our participation in medical exhibitions, industry events, company activities and milestones. Stay informed about our developments, upcoming events and opportunities to connect with our team as we contribute to innovation and excellence in medical technology.
          </Typography>
        </div>

        {/* News Carousel */}
        <div
          className="w-full mt-10 sm:mt-12 min-[2500px]:mt-16 min-[3800px]:mt-24"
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
                return `<span class="${className} bricon-pill-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
              1280: { slidesPerView: 3, spaceBetween: 32 },
            }}
            className="w-full !pb-14 min-[2500px]:!pb-20 min-[3800px]:!pb-28 !overflow-hidden"
          >
            {newsItems.map((item, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex p-1.5">
                <div className="w-full bg-white rounded-[20px] min-[2500px]:rounded-[30px] min-[3800px]:rounded-[40px] p-5 sm:p-6 min-[2500px]:p-9 min-[3800px]:p-12 shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left group">
                  {/* News Image */}
                  <div className="w-full aspect-[16/10] rounded-[15px] min-[2500px]:rounded-[22px] min-[3800px]:rounded-[30px] border border-black/20 bg-white overflow-hidden mb-5 min-[2500px]:mb-8 min-[3800px]:mb-10 cursor-pointer">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5 flex-1">
                    <Typography variant="h3" color="dark" className="capitalize">
                      {item.title}
                    </Typography>

                    <span className="text-[#727272] block">
                      {item.category}
                    </span>

                    <Typography
                      variant="p"
                      color="muted"
                      className="leading-relaxed line-clamp-2 mb-3 min-[2500px]:mb-5 min-[3800px]:mb-7"
                    >
                      {item.excerpt}
                    </Typography>

                    <Link
                      href="#contact"
                      className="mt-auto text-[#7EBA27] hover:text-[#6DA320] underline underline-offset-4 font-medium text-base sm:text-lg min-[2500px]:text-2xl min-[3800px]:text-3xl transition-colors w-fit"
                    >
                      Read More &gt;&gt;
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default NewsUpdates;
