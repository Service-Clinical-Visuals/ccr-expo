"use client";

import React from "react";
import Typography from "./Typography";
import { Quote, Award, Cpu, Globe } from "lucide-react";

const pillars = [
  {
    step: "01 / WHAT WE BELIEVE IN",
    title: "Expert Authority",
    description:
      "A multidisciplinary team of specialists, institutions, and respected organizations creating projects grounded in real clinical needs—with 100% Spanish engineering and manufacturing quality.",
    icon: Award,
    eyebrowColor: "text-[#0E7490]",
    badgeBg: "bg-[#ECFEFF]",
    iconColor: "text-[#0E7490]",
  },
  {
    step: "02 / WHAT WE BELIEVE IN",
    title: "Technology Company",
    description:
      "Continuous R&D in embedded systems, PCB architecture, and turbine control—governed by ISO 13485 quality management, ISO 14971 risk management, and MDR/FDA regulatory rigor.",
    icon: Cpu,
    eyebrowColor: "text-[#047857]",
    badgeBg: "bg-[#ECFDF5]",
    iconColor: "text-[#047857]",
  },
  {
    step: "03 / WHAT WE BELIEVE IN",
    title: "Collective Action",
    description:
      "Uniting hospitals, universities, and public institutions to coordinate efforts toward a shared goal: delivering safer, smarter respiratory care to more people globally.",
    icon: Globe,
    eyebrowColor: "text-[#4338CA]",
    badgeBg: "bg-[#EEF2FF]",
    iconColor: "text-[#4338CA]",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-8 sm:gap-10 min-[2500px]:gap-14">
        {/* Top Header Split */}
        <div
          className="grid grid-cols-1 wide:grid-cols-2 gap-6 wide:gap-10 items-start"
          data-aos="fade-up"
        >
          <div className="space-y-2.5">
            <Typography variant="eyebrow" color="primary" className="block">
              WHO WE ARE &amp; WHAT WE DO
            </Typography>
            <Typography variant="h2" color="dark">
              Universal access to vital medical knowledge &amp; technology.
            </Typography>
          </div>

          <Typography variant="p" color="muted">
            Born in Murcia, Spain, in 2020, INBENTUS brings together hospitals,
            research centers, and universities with a shared mission: empowering
            healthcare professionals to focus on what matters most — saving lives.
          </Typography>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-black/30" />

        {/* Middle Row: Image + Quote Card */}
        <div className="grid grid-cols-1 wide:grid-cols-2 gap-6 sm:gap-8 min-[2500px]:gap-12 items-stretch">
          {/* Team Image */}
          <div
            className="w-full aspect-[16/9] wide:aspect-[2.15/1] rounded-[10px] min-[2500px]:rounded-[16px] overflow-hidden shadow-sm border border-[#E2E8F0] group"
            data-aos="fade-right"
          >
            <img
              src="/medical/INBENTUS%20Medical/about.webp"
              alt="INBENTUS Medical team at exhibition booth"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          {/* Quote Card */}
          <div
            className="w-full bg-white border border-[#E2E8F0] shadow-[0_3px_8px_rgba(0,0,0,0.24)] rounded-[10px] min-[2500px]:rounded-[16px] p-5 sm:p-6 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col justify-between gap-4 min-[2500px]:gap-6"
            data-aos="fade-left"
          >
            <div className="space-y-4 min-[2500px]:space-y-6">
              <div className="w-10 h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-2xl bg-[#F8F8F8] flex items-center justify-center">
                <Quote
                  className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-[#688DA6]"
                  strokeWidth={1.75}
                />
              </div>

              <Typography variant="p" color="muted">
                We are driven by developing innovative, life-saving technologies
                and making advanced medical solutions accessible, affordable and
                reliable for healthcare professionals and patients in every
                corner of the world, improving care and creating a healthier
                future for all through continuous innovation and dedicated
                service while advancing global healthcare standards for
                everyone.
              </Typography>
            </div>

            <div className="pt-4 border-t border-[#EFEFEF] flex items-center justify-between gap-4">
              <div>
                <p className="text-[#202020] font-semibold text-base min-[2500px]:text-2xl min-[3800px]:text-3xl leading-snug">
                  Rafael Valverde
                </p>
                <p className="text-[#688DA6] text-sm min-[2500px]:text-xl min-[3800px]:text-2xl leading-snug">
                  CEO &amp; Co-Founder, INBENTUS
                </p>
              </div>
              <span className="font-primary text-[#688DA6] text-base min-[2500px]:text-2xl min-[3800px]:text-3xl shrink-0">
                Murcia, ES
              </span>
            </div>
          </div>
        </div>

        {/* Bottom 3-Pillar Cards (tablet layout kept up to 1300px, 3 cols from 1301px+) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 wide:grid-cols-3 gap-6 sm:gap-8 min-[2500px]:gap-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`bg-white border border-[#E2E8F0] shadow-[0_3px_8px_rgba(0,0,0,0.24)] rounded-[10px] min-[2500px]:rounded-[16px] p-6 sm:p-7 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col gap-3 min-[2500px]:gap-5 hover:shadow-lg transition-shadow duration-300 ${
                  idx === 2 ? "md:col-span-2 wide:col-span-1" : ""
                }`}
              >
                <div
                  className={`w-11 h-11 min-[2500px]:w-16 min-[2500px]:h-16 min-[3800px]:w-22 min-[3800px]:h-22 rounded-2xl ${item.badgeBg} flex items-center justify-center`}
                >
                  <Icon
                    className={`w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-11 min-[3800px]:h-11 ${item.iconColor}`}
                    strokeWidth={1.75}
                  />
                </div>

                <span className={`eyebrow ${item.eyebrowColor}`}>
                  {item.step}
                </span>

                <Typography variant="h3" color="dark">
                  {item.title}
                </Typography>

                <Typography variant="p" color="muted">
                  {item.description}
                </Typography>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
