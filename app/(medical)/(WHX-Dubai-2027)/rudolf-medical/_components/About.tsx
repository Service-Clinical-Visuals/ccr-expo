"use client";

import React from "react";
import { Award, Eye } from "lucide-react";
import Typography from "./Typography";
import Button from "./Button";

const featureCards = [
  {
    icon: Award,
    iconColor: "text-[#9EF01A]",
    title: "German Engineering Precision",
    description:
      "Handcrafted surgical instruments fabricated with micro-tolerances. Each telescope tube undergoes laser alignment for crystal edge-to-edge resolution.",
    spec: "DIN 1.4404 // 316L Surgical Alloy",
  },
  {
    icon: Eye,
    iconColor: "text-[#94DE2D]",
    title: "Optical Clarity & Durability",
    description:
      "Scratch-resistant sapphire crystal front and ocular windows. High-temperature gold soldering seals moisture out during harsh chemical reprocessing.",
    spec: "Sapphire Glass // 9 Mohs Hardness",
  },
];

const metrics = [
  {
    value: "75+",
    valueColor: "text-[#9EF01A]",
    label: "YEARS EXPERIENCE",
    sublabel: "Pioneering in Germany",
  },
  {
    value: "10,000+",
    valueColor: "text-[#F8FAFC]",
    label: "SURGICAL SKU CATALOG",
    sublabel: "Precision Instruments",
  },
  {
    value: "60+",
    valueColor: "text-[#94DE2D]",
    label: "DISTRIBUTION NATIONS",
    sublabel: "International Presence",
  },
  {
    value: "100%",
    valueColor: "text-[#9EF01A]",
    label: "TESTED & CALIBRATED",
    sublabel: "Individual Microscopic QC",
  },
];

/**
 * About Section
 *
 * Two-column split (stacked on mobile & tablet up to 1035px; side-by-side from 1036px)
 * followed by a 4-column interactive metric counter bar.
 */
const About = () => {
  return (
    <section
      id="about"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#141916] overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
        {/* Top Two-Column Split (stacked up to 1300px) */}
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-8 min-[1301px]:gap-10 xl:gap-12 2k:gap-16 4k:gap-24">
          {/* Left Column: Text + 2 Feature Cards + CTA */}
          <div
            className="w-full min-[1301px]:w-[52%] flex flex-col gap-5 sm:gap-6 2k:gap-8 4k:gap-12"
            data-aos="fade-right"
          >
            <div className="space-y-3 min-[2500px]:space-y-4">
              <Typography
                variant="eyebrow"
                color="primary-muted"
                className="tracking-wider uppercase"
              >
                ABOUT RUDOLF MEDICAL
              </Typography>

              <Typography variant="h2" color="white" className="leading-[1.35]">
                75 Years of Expertise in Surgical Precision
              </Typography>

              <Typography
                variant="p"
                color="white"
                className="text-white/85 leading-[1.6]"
              >
                RUDOLF Medical is a German medical technology company
                specializing in the development and manufacturing of
                high-quality surgical instruments and medical devices. With
                decades of experience, the company combines advanced
                manufacturing technologies, precision engineering and skilled
                craftsmanship to deliver reliable solutions for modern surgical
                procedures. Its extensive product portfolio supports healthcare
                professionals across multiple surgical specialties worldwide.
              </Typography>
            </div>

            {/* 2 Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10">
              {featureCards.map((card, idx) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#19201B] border border-[#2A382E] rounded-[8px] min-[2500px]:rounded-[12px] p-5 min-[2500px]:p-8 min-[3800px]:p-11 flex flex-col justify-between gap-4 min-[2500px]:gap-6"
                  >
                    <div className="space-y-3 min-[2500px]:space-y-4">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 2k:w-[72px] 2k:h-[72px] 4k:w-24 4k:h-24 bg-[#262B28] border border-[#2A382E] rounded-[4px] 2k:rounded-[8px] flex items-center justify-center shrink-0">
                        <IconComponent
                          className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 2k:w-9 2k:h-9 4k:w-12 4k:h-12 ${card.iconColor}`}
                          strokeWidth={2}
                        />
                      </div>

                      <h3 className="text-[1.125rem] sm:text-[1.25rem] min-[2500px]:text-[1.875rem] min-[3800px]:text-[2.5rem] font-medium text-[#F8FAFC] leading-snug">
                        {card.title}
                      </h3>

                      <p className="text-[0.875rem] sm:text-[0.9375rem] min-[2500px]:text-[1.375rem] min-[3800px]:text-[1.875rem] leading-[1.6] text-white/80">
                        {card.description}
                      </p>
                    </div>

                    <div className="border-t border-[#2A382E]/60 pt-3 min-[2500px]:pt-4">
                      <span className="font-primary text-[0.75rem] min-[2500px]:text-[1.125rem] min-[3800px]:text-[1.5rem] font-medium tracking-[0.06em] text-[#94DE2D]">
                        {card.spec}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-1">
              <Button text="Learn More" href="#inspection" variant="outline" />
            </div>
          </div>

          {/* Right Column: Facility Image */}
          <div className="w-full min-[1301px]:w-[48%]" data-aos="fade-left">
            <div className="relative w-full aspect-[4/3] min-[1301px]:aspect-[820/711] rounded-[12px] 2k:rounded-[18px] overflow-hidden border border-[#2A382E] shadow-2xl group">
              <img
                src="/medical/rudolf-medical/about.webp"
                alt="RUDOLF Medical Headquarters in Germany"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Bottom Metric Counters Bar */}
        <div
          className="w-full bg-[#0A0D0B] border border-[#2A382E] rounded-[16px] min-[2500px]:rounded-[24px] p-6 sm:p-8 min-[2500px]:p-12 min-[3800px]:p-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0"
          data-aos="fade-up"
        >
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center text-center px-4 min-[2500px]:px-8 ${
                idx > 0
                  ? "lg:border-l lg:border-[#2A382E]"
                  : ""
              }`}
            >
              <span className={`metric-number ${item.valueColor}`}>
                {item.value}
              </span>
              <span className="font-primary mt-2 min-[2500px]:mt-4 text-[0.875rem] sm:text-[1rem] min-[2500px]:text-[1.375rem] min-[3800px]:text-[1.875rem] font-bold tracking-[0.04em] uppercase text-[#F8FAFC]">
                {item.label}
              </span>
              <span className="font-inter mt-1 text-[0.75rem] sm:text-[0.875rem] min-[2500px]:text-[1.25rem] min-[3800px]:text-[1.625rem] text-[#64748B]">
                {item.sublabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
