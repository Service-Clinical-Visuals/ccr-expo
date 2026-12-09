"use client";

import React from "react";
import Typography from "./Typography";
import { Award, Settings, ShieldCheck, Globe } from "lucide-react";

const highlights = [
  {
    title: "1959 Pioneer Legacy",
    description:
      "Founded alongside Prof. Dr. Kurt Semm, who transformed gynecological surgery through modern laparoscopic instrumentation and insufflation.",
    Icon: Award,
  },
  {
    title: "Exclusive German Production",
    description:
      "Specialized professionals manufacture all devices and reusable instruments exclusively in Germany under strict 93/42/EEC and MDR regulatory standards, ensuring consistent quality and safety.",
    Icon: Settings,
  },
  {
    title: "Full Value-Chain Expertise",
    description:
      "In-house engineering, clinical usability testing, regulatory documentation, and global technical RMA services, ensuring reliable support throughout the medical device lifecycle.",
    Icon: ShieldCheck,
  },
  {
    title: "Global Clinical Impact",
    description:
      "From 4K OR towers in European clinics to portable, battery-powered C3 thermocoagulators for cervical cancer prevention worldwide, advancing medical innovation and improving access to care.",
    Icon: Globe,
  },
];

/**
 * MissionQuality Section
 *
 * ARCHITECTURAL REFERENCE:
 * - Light gray background (`#F8F8F8`) with two-column split (`min-[1036px]:flex-row`).
 * - Left Column (50%): Pill badge, H2 heading, 2 body paragraphs.
 * - Right Column (50%): 2x2 grid of highlight cards with responsively scaled Lucide icons.
 */
const MissionQuality = () => {
  return (
    <section
      id="company"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F8F8F8] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1300px]:flex-row items-center gap-10 min-[1300px]:gap-12 xl:gap-14 min-[2500px]:gap-20 min-[3800px]:gap-28 w-full">
          {/* Left Column: Mission & Certification Copy (40%) */}
          <div
            className="w-full min-[1300px]:w-[40%] flex flex-col items-start gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-right"
          >
            <div className="inline-flex items-center gap-2.5 min-[2500px]:gap-4 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-full bg-[#4CA42F]/10 border border-[#4CA42F]/25">
              <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-[#4CA42F] shrink-0" />
              <span className="font-semibold uppercase tracking-[0.3px] text-[#4CA42F]">
                Mission &amp; Quality Since 1959
              </span>
            </div>

            <Typography
              variant="h2"
              color="dark"
              className="leading-[1.42] tracking-[0.005em]"
            >
              Deeply Rooted in Laparoscopic History. Built for a Better Tomorrow.
            </Typography>

            <Typography
              variant="p"
              color="body"
              className="leading-[1.5] tracking-[0.005em]"
            >
              Shaped by the pioneering vision of our founder, Prof. Dr. Kurt Semm, WISAP manages the entire value chain at its headquarters in Brunnthal near Munich. From research and development to precision German manufacturing, regulatory approval and global distribution, the company combines decades of medical expertise with advanced engineering capabilities to deliver reliable, high-quality solutions for minimally invasive surgery worldwide.
            </Typography>

            <Typography
              variant="p"
              color="body"
              className="leading-[1.5] tracking-[0.005em]"
            >
              WISAP is certified to EN ISO 13485:2016, maintaining quality management focused on product safety and reliability. With TÜV SÜD recognition and compliance with European Union Medical Device Regulation (MDR), the company upholds high standards in medical device manufacturing.
            </Typography>
          </div>

          {/* Right Column: 2x2 Feature Cards Grid (60%) */}
          <div
            className="w-full min-[1300px]:w-[60%] grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 min-[2500px]:gap-9 min-[3800px]:gap-12"
            data-aos="fade-left"
          >
            {highlights.map((item) => {
              const IconComponent = item.Icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#D4D4D4] rounded-[10px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[24px] p-5 sm:p-6 min-[2500px]:p-9 min-[3800px]:p-12 flex flex-col gap-3 min-[2500px]:gap-5 hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-10 h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-[8px] min-[2500px]:rounded-[12px] bg-[#E4F2E0] flex items-center justify-center text-[#4CA42F] shrink-0">
                    <IconComponent
                      className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10"
                      strokeWidth={1.75}
                    />
                  </div>

                  <h3 className="text-[1.0625rem] min-[2500px]:text-[1.6rem] min-[3800px]:text-[2.125rem] font-bold text-[#202020] font-secondary leading-snug">
                    {item.title}
                  </h3>

                  <Typography variant="p" color="body" className="leading-[1.55]">
                    {item.description}
                  </Typography>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionQuality;
