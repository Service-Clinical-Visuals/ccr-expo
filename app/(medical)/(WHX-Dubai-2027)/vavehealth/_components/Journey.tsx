"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Typography from "./Typography";
import { Cpu, Box } from "lucide-react";

const VisionIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 3v2M6.5 4.5l1 1.7M17.5 4.5l-1 1.7" />
  </svg>
);

const journeyCards = [
  {
    title: "Our Vision",
    description:
      "Making medical imaging simple, portable, and affordable to improve healthcare outcomes for all.",
    featured: false,
    Icon: VisionIcon,
  },
  {
    title: "Our Technology",
    description:
      "Cutting-edge ultrasound technology designed for reliability, precision, and ease of use in any setting.",
    featured: true,
    Icon: Cpu,
  },
  {
    title: "Our Commitment",
    description:
      "Breaking down barriers in healthcare by empowering providers in underserved areas with quality imaging tools.",
    featured: false,
    Icon: Box,
  },
];

const Journey = () => {
  const markRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = markRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        rotationY: 180,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        repeatDelay: 0.4,
        ease: "power2.inOut",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      className="w-full py-12 sm:py-16 xl:py-20 min-[2500px]:py-28 min-[3800px]:py-36 bg-[#043855] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1301px]:flex-row items-center min-[1301px]:items-stretch gap-10 min-[1301px]:gap-14 xl:gap-20 min-[2500px]:gap-28">
          {/* Left: 3D Vave Brand Mark */}
          <div
            className="w-full min-[1301px]:w-[30%] flex items-center justify-center shrink-0"
            data-aos="fade-right"
          >
            <img
              ref={markRef}
              src="/medical/vavehealth/vm.webp"
              alt="Vave 3D Brand Mark"
              className="w-56 sm:w-72 min-[1301px]:w-auto min-[1301px]:h-full min-[1301px]:max-w-none min-[1301px]:scale-125 object-contain drop-shadow-2xl will-change-transform"
            />
          </div>

          {/* Right: White Card Container */}
          <div
            className="w-full min-[1301px]:w-[70%] bg-white rounded-[24px] min-[2500px]:rounded-[36px] min-[3800px]:rounded-[48px] p-5 sm:p-8 xl:px-10 xl:py-8 min-[2500px]:p-12 min-[3800px]:p-16 shadow-xl"
            data-aos="fade-left"
          >
            {/* Header */}
            <div className="text-center w-full max-w-full mx-auto space-y-2 min-[2500px]:space-y-3">
              <Typography variant="h2" color="muted" className="tracking-tight">
                Vave’s Journey: Pioneering the Future of Healthcare
              </Typography>
              <Typography variant="p" color="muted" className="leading-relaxed">
                With an unwavering commitment to excellence, we’ve reached
                groundbreaking milestones that inspire us to continually
                redefine what&apos;s possible.
              </Typography>
            </div>

            {/* 3 Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 min-[2500px]:gap-10 mt-6 min-[2500px]:mt-10">
              {journeyCards.map((card) => {
                const Icon = card.Icon;
                return (
                  <div
                    key={card.title}
                    className={`rounded-[24px] min-[2500px]:rounded-[32px] p-5 min-[2500px]:p-8 min-[3800px]:p-12 flex flex-col items-start gap-3 min-[2500px]:gap-5 shadow-[4px_7px_4px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-1 ${card.featured
                      ? "bg-[#043855] text-white"
                      : "bg-white text-black border border-[#043855]"
                      }`}
                  >
                    <div
                      className={`w-14 h-13 min-[2500px]:w-20 min-[2500px]:h-18 min-[3800px]:w-28 min-[3800px]:h-24 rounded-[5px] min-[2500px]:rounded-[10px] flex items-center justify-center shrink-0 ${card.featured ? "bg-white/20" : "bg-[#00B8B9]/20"
                        }`}
                    >
                      <Icon
                        className={`w-6 h-6 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-14 min-[3800px]:h-14 ${card.featured ? "text-white" : "text-[#00B8B9]"
                          }`}
                        strokeWidth={2}
                      />
                    </div>

                    <h3
                      className={`font-medium ${card.featured ? "text-white" : "text-black"
                        }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`text-sm sm:text-base min-[1035px]:max-[1500px]:text-[0.9375rem] min-[2500px]:text-xl min-[3800px]:text-3xl font-medium leading-[1.5] ${card.featured ? "text-white/95" : "text-[#555555]"
                        }`}
                    >
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
