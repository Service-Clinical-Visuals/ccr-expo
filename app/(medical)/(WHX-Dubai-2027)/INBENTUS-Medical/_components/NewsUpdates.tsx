"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";
import { ArrowUpRight } from "lucide-react";

const newsItems = [
  {
    image: "/medical/INBENTUS%20Medical/l1.webp",
    title: "INBENTUS Medical Technology...",
    excerpt:
      "INBENTUS Medical Technology has been supported by INFO and co-financed by the European FEDER fund. The purpose of this support is to contribute to the financing of...",
    href: "#news",
  },
  {
    image: "/medical/INBENTUS%20Medical/l2.webp",
    title: "Recognized for Excellence...",
    excerpt:
      "We are delighted to announce the recent achievements of our team and our products. The INBENTUS VIATORE mechanical ventilator has been awarded the prestigious ...",
    href: "#news",
  },
  {
    image: "/medical/INBENTUS%20Medical/l3.webp",
    title: "INBENTUS, winner of the...",
    excerpt:
      "Yesterday was a very special day for us for receiving the Emprende XXI Awards at the Day One Innovation Summit Murcia as the most innovative company with the highest growth...",
    href: "#news",
  },
  {
    image: "/medical/INBENTUS%20Medical/l4.webp",
    title: "Meet the INBENTUS team...",
    excerpt:
      "Today, International Women's Day, we would like to highlight the role of women in the technology and innovation sector, using our colleague Maria Esther Martínez as an example.",
    href: "#news",
  },
];

const NewsUpdates = () => {
  return (
    <section
      id="news"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Centered Header (xl:max-w-[70%]) */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3"
          data-aos="fade-up"
        >
          <Typography variant="eyebrow" color="primary" className="block">
            LATEST UPDATES &amp; DEVELOPMENTS
          </Typography>
          <Typography variant="h2" color="dark">
            Stay Informed About Our Progress, Innovations and Industry Milestones
          </Typography>
          <Typography variant="p" color="muted">
            Explore the latest news, announcements and achievements from
            INBENTUS. Discover company developments, technological advancements,
            strategic initiatives and industry contributions that reflect its
            ongoing commitment to advancing medical technology and improving
            respiratory care.
          </Typography>
        </div>

        {/* 4-Column News Grid (1 col mobile, 2 cols up to 1300px, 4 cols 1301px+) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 wide:grid-cols-4 gap-6 sm:gap-7 min-[2500px]:gap-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {newsItems.map((item, idx) => (
            <article
              key={idx}
              className="bg-white shadow-[0_3px_8px_rgba(0,0,0,0.24)] rounded-[10px] min-[2500px]:rounded-[16px] p-4 min-[2500px]:p-6 flex flex-col justify-between gap-4 min-[2500px]:gap-6 group hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex flex-col gap-4">
                {/* Thumbnail */}
                <div className="w-full aspect-[16/9] rounded-[8px] border border-black/25 overflow-hidden bg-gray-50">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Title */}
                <h3 className="font-primary font-medium text-lg sm:text-xl min-[2500px]:text-3xl min-[3800px]:text-4xl text-[#0F172A] leading-snug line-clamp-1">
                  {item.title}
                </h3>

                {/* Excerpt */}
                <Typography variant="p" color="muted">
                  {item.excerpt}
                </Typography>
              </div>

              <div className="pt-2">
                <Link
                  href={item.href}
                  style={{ "--btn-hover-bg": "#000642" } as React.CSSProperties}
                  className="btn-sweep inline-flex items-center gap-2 text-[#0F172A] hover:text-white px-3 py-1.5 rounded-[8px] font-semibold text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 shrink-0" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsUpdates;
