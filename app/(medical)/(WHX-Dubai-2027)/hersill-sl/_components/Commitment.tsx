"use client";

import React from "react";
import Typography from "./Typography";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const commitments = [
  {
    title: "Our R+D",
    description:
      "HERSILL's R&D Department is widely recognized across the industry and academic institutions, driving healthcare innovation and developing advanced products that strengthen its global position in medical technology worldwide.",
    image: "/medical/hersill-sl/c1.webp",
    link: "#",
  },
  {
    title: "Our Quality",
    description:
      "HERSILL applies to all its areas of work, a high level of quality and exigency, guaranteed by the main international quality certifications, keeping them always in force. From product conception to after-sales service, including development, manufacturing and marketing.",
    image: "/medical/hersill-sl/c2.webp",
    link: "#",
  },
  {
    title: "Social Responsibility",
    description:
      "At HERSILL we are strongly committed to the 2030 Sustainable Development Goals. HERSILL promotes sustainability through renewable energy, inclusive employment, and partnerships with UNICEF and Recover Foundation.",
    image: "/medical/hersill-sl/c3.webp",
    link: "#",
  },
  {
    title: "Our Export",
    description:
      "HERSILL distributes its medical equipment through its network of expert representatives in the sale of medical equipment with presence in more than 100 countries. Market trust reflects our customer focus and flexible cooperation.",
    image: "/medical/hersill-sl/c4.webp",
    link: "#",
  },
];

/**
 * Our Commitment Section
 *
 * Overlapping image + #124379 content card carousel.
 */
const Commitment = () => {
  return (
    <section id="commitment" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col">
        {/* Top Split Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-end justify-between gap-6 pb-6 border-b border-black/25"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full min-[1036px]:max-w-[42%]">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 min-[2500px]:px-6 min-[2500px]:py-2.5 min-[3800px]:px-8 min-[3800px]:py-3.5 rounded-full border border-[#18191A]/10">
              <span className="w-1.5 h-1.5 min-[2500px]:w-2.5 min-[2500px]:h-2.5 min-[3800px]:w-3.5 min-[3800px]:h-3.5 rounded-full bg-[#1976D2] shrink-0" />
              <span className="uppercase tracking-wide font-medium text-[#4A4A4A]">
                Our Commitment
              </span>
            </div>

            <Typography variant="h2" color="dark" className="leading-[1.4]">
              Innovation, Quality &amp; Global Excellence
            </Typography>
          </div>

          <div className="w-full min-[1036px]:max-w-[48%] min-[1036px]:text-right">
            <Typography variant="p" color="muted" className="leading-relaxed">
              HERSILL advances healthcare through innovation, quality medical
              solutions, and responsible practices. With R&amp;D expertise,
              international certifications, sustainable initiatives, and
              distribution across 100+ countries, HERSILL delivers reliable
              medical technologies and builds lasting customer relationships.
            </Typography>
          </div>
        </div>

        {/* Commitment Carousel */}
        <div className="w-full mt-10" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              1036: { slidesPerView: 2, spaceBetween: 32 },
            }}
            className="w-full !pb-12 hersill-swiper"
          >
            {commitments.map((item) => (
              <SwiperSlide key={item.title} className="!h-auto flex p-1.5">
                <div className="w-full relative flex flex-col sm:flex-row items-center group">
                  {/* Left Overlapping Image */}
                  <div className="w-full sm:w-[48%] aspect-[409/324] rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] overflow-hidden shadow-lg relative z-20 shrink-0 sm:-mr-[14%]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Right #124379 Card */}
                  <div className="w-full sm:w-[66%] bg-[#124379] text-white rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] p-6 sm:py-8 sm:pr-7 sm:pl-[18%] -mt-4 sm:mt-0 pt-8 sm:pt-8 min-h-[280px] sm:min-h-[340px] min-[2500px]:min-h-[460px] min-[3800px]:min-h-[620px] flex flex-col justify-between gap-4 relative z-10 shadow-md">
                    <div className="space-y-3">
                      <Typography variant="h2" color="white" className="capitalize">
                        {item.title}
                      </Typography>
                      <Typography
                        variant="p"
                        color="white"
                        className="text-white/90 leading-relaxed"
                      >
                        {item.description}
                      </Typography>
                    </div>

                    <div>
                      <Link
                        href={item.link}
                        className="inline-flex items-center font-primary text-lg sm:text-xl min-[2500px]:text-3xl min-[3800px]:text-4xl text-white underline underline-offset-4 hover:text-white/80 transition-colors"
                      >
                        Read More &gt;&gt;
                      </Link>
                    </div>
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

export default Commitment;
