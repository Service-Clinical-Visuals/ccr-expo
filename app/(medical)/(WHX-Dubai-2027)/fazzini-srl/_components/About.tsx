"use client";

import React from "react";
import Link from "next/link";
import { History, Network, Eye } from "lucide-react";
import Typography from "./Typography";

const aboutCards = [
  {
    title: "Our History",
    description: "Over 25 years of continuous growth from Milan to global hospital networks.",
    Icon: History,
  },
  {
    title: "Organization",
    description: "Integrated R&D, regulatory compliance, and international logistics.",
    Icon: Network,
  },
  {
    title: "Vision of Future",
    description: "Advancing electro-medical precision and sustainable clinical manufacturing.",
    Icon: Eye,
  },
];

const About = () => {
  return (
    <section id="about" className="w-full py-16 xl:py-24 min-[2500px]:py-32 bg-white overflow-hidden">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-y-5 lg:gap-x-12 xl:gap-x-16 min-[2500px]:gap-x-24 items-center">
          {/* 1. Heading (First on mobile/tablet; top-right on desktop) */}
          <div
            className="lg:col-start-7 lg:col-span-6 lg:row-start-1 lg:self-end space-y-2 min-[2500px]:space-y-4"
            data-aos="fade-left"
          >
            <p className="text-[#177564] font-semibold uppercase tracking-wide">
              WHO ARE WE
            </p>
            <Typography variant="h2" color="black" className="leading-[1.35]">
              Driven by Experience. Committed to Better Healthcare.
            </Typography>
          </div>

          {/* 2. Building Image with centered #177564 vertical bar (Second on mobile/tablet; left column on desktop) */}
          <div
            className="w-full relative flex items-center justify-center my-4 lg:my-0 lg:col-start-1 lg:col-span-6 lg:row-start-1 lg:row-span-2"
            data-aos="fade-right"
          >
            {/* Vertical #177564 accent bar */}
            <div
              aria-hidden="true"
              className="absolute -top-6 -bottom-6 lg:-inset-y-[999px] left-1/2 -translate-x-1/2 w-[110px] sm:w-[140px] lg:w-[178px] min-[2500px]:w-[250px] min-[3800px]:w-[340px] bg-[#177564] z-0"
            />

            <div className="relative z-10 w-full aspect-[820/483] rounded-[5px] overflow-hidden shadow-md group cursor-pointer">
              <img
                src="/medical/Fazzini SRL/about.webp"
                alt="Fazzini SRL headquarters building"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* 3. Description, 3 Feature Cards & CTA (Third on mobile/tablet; bottom-right on desktop) */}
          <div
            className="lg:col-start-7 lg:col-span-6 lg:row-start-2 lg:self-start flex flex-col gap-5 min-[2500px]:gap-8"
            data-aos="fade-left"
          >
            <Typography variant="p" color="dark" className="leading-[1.75]">
              With decades of experience in the medical industry, Fazzini delivers a comprehensive range of hospital furniture, medical devices and healthcare solutions. Combining quality, innovation and reliability, we support healthcare professionals with products designed to meet the evolving needs of modern medical environments.
            </Typography>

            {/* 3 Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8 pt-1">
              {aboutCards.map((card) => {
                const IconComponent = card.Icon;
                return (
                  <div
                    key={card.title}
                    className="bg-white border border-[#BEC9C5] rounded-[10px] min-[2500px]:rounded-[14px] p-4 min-[2500px]:p-6 min-[3800px]:p-9 flex flex-col gap-2 min-[2500px]:gap-3.5 hover:border-[#177564] transition-colors"
                  >
                    <div className="flex items-center gap-2 min-[2500px]:gap-3">
                      <IconComponent
                        className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-[#177564] shrink-0"
                        strokeWidth={2}
                      />
                      <Typography
                        variant="h4"
                        color="secondary"
                        className="!font-semibold leading-tight"
                      >
                        {card.title}
                      </Typography>
                    </div>
                    <p className="text-[13px] min-[2500px]:text-lg min-[3800px]:text-2xl leading-[1.54] text-[#111111] font-[family-name:var(--font-tertiary)]">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 min-[2500px]:pt-4">
              <Link
                href="#products"
                className="button btn-sweep inline-flex items-center justify-center bg-[#177564] text-white px-7 py-2.5 min-[2500px]:px-10 min-[2500px]:py-4 min-[3800px]:px-14 min-[3800px]:py-6 rounded-[5px] min-[2500px]:rounded-[8px] min-[3800px]:rounded-[12px] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-xs hover:shadow-md"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
