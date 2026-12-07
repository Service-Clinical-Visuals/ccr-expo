"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Typography from "./Typography";
import Button from "./Button";

const newsItems = [
  {
    category: "EXHIBITIONS",
    title: "JFR Medical at Leading Respiratory Trade Fairs",
    description:
      "Presenting our non-invasive ventilation portfolio and connected JETNOVA V Series to international healthcare partners.",
    image: "/medical/JFR-Medical/l1.webp",
    link: "#news",
  },
  {
    category: "PRODUCT DEVELOPMENT",
    title: "Advancing Connected Non-Invasive Ventilation",
    description:
      "How the Android-based 8-inch interface and built-in FiO₂ monitoring streamline clinical respiratory workflows.",
    image: "/medical/JFR-Medical/l2.webp",
    link: "#news",
  },
  {
    category: "QUALITY & REGULATORY",
    title: "EN ISO 13485 & MDR Readiness in Heikendorf",
    description:
      "Our ongoing commitment to European Medical Device Regulation compliance and German manufacturing precision.",
    image: "/medical/JFR-Medical/l3.webp",
    link: "#news",
  },
];

const News = () => {
  return (
    <section
      id="news"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Top Header Row */}
        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full max-w-full xl:max-w-[65%]">
            <div className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
              <span className="w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full bg-[#D82528] shrink-0" />
              <Typography variant="eyebrow" color="dark">
                LATEST UPDATES
              </Typography>
            </div>
            <Typography variant="h2" color="dark" className="leading-snug">
              What&apos;s Happening at JFR Medical?
            </Typography>
            <Typography
              variant="p"
              color="secondary"
              className="leading-relaxed text-[#111111]"
            >
              Stay connected with JFR Medical and explore the latest company
              announcements, industry exhibitions, product innovations and
              developments in respiratory healthcare, along with updates on
              advanced medical technologies and company milestones.
            </Typography>
          </div>

          <div className="shrink-0 self-start lg:self-center">
            <Button text="View All News" href="#news" variant="primary" />
          </div>
        </div>

        {/* 3-Card News Grid (centered odd card on tablet) */}
        <div
          className="flex flex-wrap justify-center items-stretch gap-6 lg:gap-8 min-[156.25rem]:gap-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {newsItems.map((item) => (
            <article
              key={item.title}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc((100%-64px)/3)] min-[156.25rem]:w-[calc((100%-96px)/3)] bg-white shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] flex flex-col overflow-hidden group"
            >
              {/* Top Image */}
              <div className="w-full aspect-[16/10] bg-[#D9D9D9] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 min-[2500px]:p-10 min-[3800px]:p-14 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3 min-[2500px]:space-y-4">
                  <p className="text-xs sm:text-sm min-[2500px]:text-xl min-[3800px]:text-2xl font-semibold uppercase tracking-wide text-[rgba(60,64,67,0.78)]">
                    {item.category}
                  </p>
                  <Typography variant="h3" color="dark" className="leading-snug">
                    {item.title}
                  </Typography>
                  <Typography
                    variant="p"
                    color="secondary"
                    className="leading-relaxed text-[#111111]"
                  >
                    {item.description}
                  </Typography>
                </div>

                <Link
                  href={item.link}
                  className="inline-flex items-center gap-1.5 min-[2500px]:gap-3 min-[3800px]:gap-4 text-[#D82528] hover:text-[#A00013] font-semibold text-sm sm:text-base min-[2500px]:text-xl min-[3800px]:text-3xl transition-colors group/link w-fit"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-[18px] h-[18px] min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 group-hover/link:translate-x-1 transition-transform duration-300 shrink-0" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
