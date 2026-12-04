"use client";

import React from "react";
import Typography from "./Typography";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const newsItems = [
  {
    title: 'Beatriz Blanco: "Engineering must be...',
    date: "Oct 21, 2026",
    excerpt:
      "Beatriz Blanco examines the evolution of hospital engineering, its technological challenges and the value of...",
    image: "/medical/hersill-sl/n1.webp",
    link: "#",
  },
  {
    title: "'Imagine, a place to find yourself': patients'...",
    date: "Oct 19, 2026",
    excerpt:
      "San Carlos Clinical Hospital and Hersill are refurbishing their Mental Health Day Centre with immersive rooms...",
    image: "/medical/hersill-sl/n2.webp",
    link: "#",
  },
  {
    title: "Hersill is taking part in MEDICA 2026...",
    date: "Oct 14, 2026",
    excerpt:
      "Hersill is taking part in MEDICA 2026, the international medical technology trade fair where the...",
    image: "/medical/hersill-sl/n3.webp",
    link: "#",
  },
  {
    title: "Music therapy for older adults: the human...",
    date: "Oct 2, 2026",
    excerpt:
      "Music therapy for older adults opens up new avenues for compassionate care, connection and wellbeing for people...",
    image: "/medical/hersill-sl/n4.webp",
    link: "#",
  },
  {
    title: "Hersill is supporting Saniclown for another...",
    date: "Sep 14, 2026",
    excerpt:
      "Hersill supports Saniclown in organising improvisation and clowning workshops for psychiatric patients...",
    image: "/medical/hersill-sl/n5.webp",
    link: "#",
  },
];

/**
 * News & Updates Section
 */
const News = () => {
  return (
    <section id="news" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col">
        {/* Top Split Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-end justify-between gap-6 pb-6 border-b border-black/25"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full min-[1036px]:max-w-[46%]">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 min-[2500px]:px-6 min-[2500px]:py-2.5 min-[3800px]:px-8 min-[3800px]:py-3.5 rounded-full border border-[#18191A]/10">
              <span className="w-1.5 h-1.5 min-[2500px]:w-2.5 min-[2500px]:h-2.5 min-[3800px]:w-3.5 min-[3800px]:h-3.5 rounded-full bg-[#1976D2] shrink-0" />
              <span className="uppercase tracking-wide font-medium text-[#4A4A4A]">
                News &amp; Updates
              </span>
            </div>

            <Typography variant="h2" color="dark" className="leading-[1.4]">
              Latest News, Events &amp; Global Healthcare Industry Insights
            </Typography>
          </div>

          <div className="w-full min-[1036px]:max-w-[44%] min-[1036px]:text-right">
            <Typography variant="p" color="muted" className="leading-relaxed">
              Stay informed with HERSILL&apos;s latest news, industry events,
              press releases, and initiatives. Discover our innovations,
              collaborations, and contributions shaping the future of healthcare
              and medical technology.
            </Typography>
          </div>
        </div>

        {/* News Carousel */}
        <div className="w-full mt-10" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
            }}
            className="w-full !pb-12 hersill-swiper"
          >
            {newsItems.map((item) => (
              <SwiperSlide key={item.title} className="!h-auto flex p-1.5">
                <article className="w-full bg-white rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-12 shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  {/* Image */}
                  <div className="w-full aspect-[491/328] rounded-[18px] min-[2500px]:rounded-[24px] min-[3800px]:rounded-[30px] border border-black/20 overflow-hidden bg-white mb-5 cursor-pointer">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-3 flex-1">
                    <Typography
                      variant="h3"
                      color="dark"
                      className="capitalize line-clamp-1"
                    >
                      {item.title}
                    </Typography>

                    <div className="flex items-center gap-2 min-[2500px]:gap-3 text-[#4A4A4A]">
                      <Calendar
                        className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-[#10253D] shrink-0"
                        strokeWidth={1.75}
                      />
                      <Typography variant="p" color="muted" className="!p-0 !m-0">
                        {item.date}
                      </Typography>
                    </div>

                    <Typography
                      variant="p"
                      color="muted"
                      className="leading-relaxed line-clamp-2"
                    >
                      {item.excerpt}
                    </Typography>
                  </div>

                  <div className="pt-4 mt-auto">
                    <Link
                      href={item.link}
                      className="inline-flex items-center font-primary text-base sm:text-lg min-[2500px]:text-2xl min-[3800px]:text-3xl text-[#2A2A2A] underline underline-offset-4 hover:text-[#124379] transition-colors capitalize"
                    >
                      Read More &gt;
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default News;
