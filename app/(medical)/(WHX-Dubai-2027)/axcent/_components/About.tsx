"use client";

import React from "react";
import { ShieldCheck, SlidersHorizontal, Headset } from "lucide-react";
import Typography from "./Typography";
import Button from "./Button";

const aboutCards = [
  {
    icon: ShieldCheck,
    title: "German Quality Rigor",
    description:
      "Strict conformity to ISO 13485:2016 and European Medical Device Directive standards.",
  },
  {
    icon: SlidersHorizontal,
    title: "Tailored Solutions",
    description:
      "Flexible, modular configurations matching unique clinical workflows and budgets.",
  },
  {
    icon: Headset,
    title: "Lifetime Support",
    description:
      "Continuous clinical training, spare parts availability, and 24/7 technical hotline.",
  },
];

const About = () => {
  return (
    <section id="about" className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden">
      <div className="custom-container">
        <div className="grid grid-cols-1 split:grid-cols-2 split:grid-rows-[1fr_auto_auto_1fr] gap-y-6 split:gap-y-0 split:gap-x-12 2k:gap-x-16 4k:gap-x-24 items-start">
          {/* 1. Eyebrow & Heading (1st on Mobile/Tablet up to 1300px, Vertically Centered Top-Right on 1301px+) */}
          <div
            className="split:col-start-2 split:row-start-2 space-y-2.5 2k:space-y-4 split:pb-5 2k:pb-7 4k:pb-10"
            data-aos="fade-left"
          >
            <div className="flex items-center gap-3 2k:gap-4">
              <span className="w-11 h-1 2k:w-16 2k:h-1.5 4k:w-20 4k:h-2 bg-[#2B9C96] shrink-0" />
              <Typography variant="eyebrow" color="primary">
                ABOUT AXCENT MEDICAL
              </Typography>
            </div>
            <Typography variant="h2" color="black">
              Advancing the Future of Medical Technology
            </Typography>
          </div>

          {/* 2. Image (2nd on Mobile/Tablet up to 1300px, Left Column on 1301px+) */}
          <div
            className="w-full split:col-start-1 split:row-start-1 split:row-span-4 split:self-center"
            data-aos="fade-right"
          >
            <div className="relative w-full aspect-[820/654] rounded-[12px] 2k:rounded-[18px] 4k:rounded-[24px] overflow-hidden shadow-sm group">
              <img
                src="/medical/axcent/about.webp"
                alt="aXcent Medical exhibition booth and team"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* 3. Quote, Mission, Value Cards & CTA (3rd on Mobile/Tablet up to 1300px, Vertically Centered Bottom-Right on 1301px+) */}
          <div
            className="w-full split:col-start-2 split:row-start-3 flex flex-col gap-5 2k:gap-7 4k:gap-10"
            data-aos="fade-left"
          >

            {/* Welcome Quote Box */}
            <div className="bg-[#EFF4FF] border-l-[3px] border-[#2B9C96] rounded-[12px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[20px] p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-11">
              <Typography variant="p" color="muted" className="italic">
                “Dear customers, friends &amp; partners — The aXcent medical team
                welcomes you. We are committed to making our products and
                services as ergonomic as possible and to meet the highest
                quality standards: for you, and the safety of the patient.”
              </Typography>
            </div>

            {/* Mission Paragraph */}
            <Typography variant="p" color="dark">
              Our mission is to translate rigorous German engineering into
              intuitive, life-saving clinical equipment. Whether in high-pressure
              operating theaters, intensive care units, or critical transport
              scenarios, aXcent medical equipment guarantees absolute accuracy,
              robust durability, and sustainable lifetime service.
            </Typography>

            {/* 3 Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8">
              {aboutCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-white rounded-[12px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[20px] shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] p-4 sm:p-5 min-[2500px]:p-7 min-[3800px]:p-9 flex flex-col gap-3 min-[2500px]:gap-4"
                  >
                    <div className="flex items-center gap-3 2k:gap-5 4k:gap-6">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 2k:w-16 2k:h-16 4k:w-24 4k:h-24 rounded-[8px] 2k:rounded-[12px] 4k:rounded-[16px] bg-[#E5EEFF] flex items-center justify-center shrink-0 text-[#006973]">
                        <Icon
                          className="w-4 h-4 sm:w-5 sm:h-5 2k:w-8 2k:h-8 4k:w-12 4k:h-12"
                          strokeWidth={2}
                        />
                      </div>
                      <Typography variant="h4" className="text-[#001026] font-bold">
                        {card.title}
                      </Typography>
                    </div>
                    <Typography variant="p" color="dark" className="!leading-relaxed">
                      {card.description}
                    </Typography>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="pt-1">
              <Button
                text="Explore More"
                href="#products"
                variant="primary"
                showIcon={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
