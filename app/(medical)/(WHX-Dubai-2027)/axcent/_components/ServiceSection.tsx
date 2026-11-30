"use client";

import React from "react";
import { GraduationCap, Headset, Wrench, Globe } from "lucide-react";
import Typography from "./Typography";
import Button from "./Button";

const serviceCards = [
  {
    icon: GraduationCap,
    title: "Product Training",
    description: "Comprehensive training for safe and efficient use.",
  },
  {
    icon: Headset,
    title: "Technical Support",
    description: "Reliable assistance whenever you need it.",
  },
  {
    icon: Wrench,
    title: "Maintenance Services",
    description: "Keep your equipment in optimal condition.",
  },
  {
    icon: Globe,
    title: "Global Support",
    description: "Worldwide support for our customers.",
  },
];

const ServiceSection = () => {
  return (
    <section id="services" className="w-full bg-white overflow-hidden">
      {/* Full-Width Banner Image */}
      <div className="w-full h-[220px] sm:h-[320px] lg:h-[420px] min-[2500px]:h-[580px] min-[3800px]:h-[780px] overflow-hidden">
        <img
          src="/medical/axcent/service.webp"
          alt="Healthcare professional operating medical monitor"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Content & Service Cards */}
      <div className="custom-container py-14 xl:py-20 2k:py-28 4k:py-36">
        <div className="flex flex-col split:flex-row items-start split:items-center gap-10 split:gap-12 2k:gap-16">
          {/* Left: Service Intro */}
          <div
            className="w-full split:w-[32%] flex flex-col gap-4 2k:gap-6"
            data-aos="fade-right"
          >
            <div className="space-y-2.5 min-[2500px]:space-y-4">
              <div className="flex items-center gap-3 min-[2500px]:gap-4">
                <span className="w-11 h-1 min-[2500px]:w-16 min-[2500px]:h-1.5 min-[3800px]:w-20 min-[3800px]:h-2 bg-[#2B9C96] shrink-0" />
                <Typography variant="eyebrow" color="primary">
                  SERVICE
                </Typography>
              </div>
              <Typography variant="h2" color="black">
                Product and Service Trainings
              </Typography>
            </div>

            <Typography variant="p" color="dark">
              Get the most out of your aXcent medical devices with professional
              training and dedicated support. Our services include product
              training, technical assistance and more - whenever you need us.
            </Typography>

            <div className="pt-2">
              <Button
                text="Learn More"
                href="#contact"
                variant="primary"
                showIcon={false}
              />
            </div>
          </div>

          {/* Right: 4 Service Cards */}
          <div
            className="w-full split:w-[68%] grid grid-cols-1 sm:grid-cols-2 split:grid-cols-4 gap-5 2k:gap-7 4k:gap-10"
            data-aos="fade-left"
          >
            {serviceCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white border-2 border-[#DDEFF9] rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] shadow-[0_12px_24px_rgba(0,140,217,0.07)] p-6 min-[2500px]:p-8 min-[3800px]:p-11 flex flex-col items-center text-center justify-between gap-4 min-[2500px]:gap-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 2k:w-36 2k:h-36 4k:w-48 4k:h-48 rounded-full bg-[#EAF6F5] flex items-center justify-center text-[#2B9C96] shrink-0">
                    <Icon
                      className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 2k:w-18 2k:h-18 4k:w-24 4k:h-24"
                      strokeWidth={1.75}
                    />
                  </div>

                  <div className="space-y-2">
                    <Typography variant="h4" color="black" className="font-semibold">
                      {card.title}
                    </Typography>
                    <Typography variant="p" color="dark">
                      {card.description}
                    </Typography>
                  </div>

                  <span className="w-14 h-[3px] min-[2500px]:w-20 min-[2500px]:h-1 min-[3800px]:w-28 min-[3800px]:h-1.5 bg-[#2B9C96] rounded-full" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
