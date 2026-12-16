"use client";

import React from "react";
import Typography from "./Typography";
import { Package, Settings } from "lucide-react";

const limitlessCards = [
  {
    title: "Wireless. Swappable Batteries",
    description:
      "A user-friendly software that's easy and intuitive.",
    Icon: Package,
  },
  {
    title: "It's Portable",
    description:
      "World's First Wireless, Handheld, Whole-Body Ultrasound with a Single PZT Transducer.",
    Icon: Settings,
  },
];

interface LimitlessProps {
  sectionRef?: React.RefObject<HTMLElement | null>;
  targetRef?: React.RefObject<HTMLImageElement | null>;
}

const Limitless = ({ sectionRef, targetRef }: LimitlessProps) => {
  return (
    <section
      ref={sectionRef}
      id="limitless"
      className="relative z-10 w-full bg-[#043855] py-12 sm:py-16 md:py-20 min-[1036px]:py-24 xl:py-28 min-[2500px]:py-36 min-[3800px]:py-48"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1036px]:flex-row items-center justify-between gap-10 md:gap-12 min-[1036px]:gap-12 xl:gap-16 min-[2500px]:gap-24 min-[3800px]:gap-32">
          {/* Left Column (48% on laptop, 42% on desktop+) */}
          <div
            className="w-full min-[1036px]:w-[48%] xl:w-[42%] flex flex-col gap-5 sm:gap-6 min-[2500px]:gap-10 min-[3800px]:gap-14"
            data-aos="fade-right"
          >
            <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] xl:text-[4rem] min-[1035px]:max-[1500px]:!text-[2.5rem] min-[2500px]:text-[5.5rem] min-[3800px]:text-[7.5rem] leading-[1.22] font-medium text-white">
              Our aim is to make ultrasound limitless.
            </h2>

            <Typography
              variant="p"
              color="white"
              className="text-[#F2F2F2] leading-[1.5] w-full max-w-full"
            >
              Say hello to the next generation of health care. It’s high tech.
              It&apos;s portable. It’s patient centric. And ultrasound is the
              standard of care.
            </Typography>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 min-[2500px]:gap-10 min-[3800px]:gap-14 pt-2">
              {limitlessCards.map((card) => {
                const Icon = card.Icon;
                return (
                  <div
                    key={card.title}
                    className="bg-white border border-white rounded-[10px] min-[2500px]:rounded-[18px] min-[3800px]:rounded-[24px] shadow-[4px_7px_4px_rgba(0,0,0,0.25)] p-5 sm:p-6 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col items-start gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-13 min-[2500px]:w-20 min-[2500px]:h-18 min-[3800px]:w-28 min-[3800px]:h-24 rounded-[10px] bg-[#00B8B9]/20 flex items-center justify-center shrink-0">
                      <Icon
                        className="w-6 h-6 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-14 min-[3800px]:h-14 text-[#00B8B9]"
                        strokeWidth={2}
                      />
                    </div>

                    <h3 className="text-lg sm:text-xl min-[1035px]:max-[1500px]:text-[1.125rem] min-[2500px]:text-3xl min-[3800px]:text-4xl font-medium text-black">
                      {card.title}
                    </h3>

                    <p className="text-sm sm:text-base min-[1035px]:max-[1500px]:text-[0.9375rem] min-[2500px]:text-xl min-[3800px]:text-3xl font-normal leading-[1.5] text-[#555555]">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Tilted Probe Landing Target (52% on laptop, 58% on desktop+) */}
          {/* Hidden on >=768px because the JoinMovement probe flies here via GSAP ScrollTrigger */}
          <div className="w-full min-[1036px]:w-[52%] xl:w-[58%] flex items-center justify-center py-6 min-[1036px]:py-0">
            <div className="w-full min-[1036px]:w-[115%] max-w-[300px] sm:max-w-[400px] md:max-w-[480px] min-[1036px]:max-w-[700px] xl:max-w-[760px] min-[2500px]:max-w-[1060px] min-[3800px]:max-w-[1380px]">
              <img
                ref={targetRef}
                src="/medical/vavehealth/join.webp"
                alt="Vave Wireless Portable Ultrasound Probe"
                className="w-full h-auto object-contain rotate-[38deg] drop-shadow-2xl md:opacity-0 pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Limitless;
