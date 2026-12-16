"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const numberedCards = [
  {
    num: "01",
    title: "Ready for Any Environment",
    description:
      "Built to thrive in clinical settings—durable, waterproof, and easy to clean.",
  },
  {
    num: "02",
    title: "Sharper Imaging Every Time",
    description:
      "Vave’s V-Beam and auto-adjust technology capture the clear images every time.",
  },
  {
    num: "03",
    title: "Comprehensive Diagnostic Modes",
    description:
      "B-mode, Deep mode, M-mode, & Color-Doppler for versatile diagnostic capabilities.",
  },
];

const SmarterImaging = () => {
  return (
    <section
      id="smarter-imaging"
      className="w-full bg-white rounded-b-[36px] sm:rounded-b-[48px] lg:rounded-b-[64px] py-14 sm:py-20 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-12 sm:gap-16 min-[2500px]:gap-24">
        {/* Top Row: Video Clip 01 + Content */}
        <div className="grid grid-cols-1 min-[1036px]:grid-cols-2 items-center gap-8 lg:gap-12 min-[2500px]:gap-20">
          {/* Left on >=1036px, Second on <=1035px: Video Clip 01 */}
          <div
            className="order-2 min-[1036px]:order-1 w-full aspect-video relative overflow-hidden rounded-[24px] min-[2500px]:rounded-[36px] min-[3800px]:rounded-[48px]"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer
              type="short-1"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

          {/* Right on >=1036px, First on <=1035px: Content */}
          <div
            className="order-1 min-[1036px]:order-2 flex flex-col items-start gap-5 min-[2500px]:gap-8"
            data-aos="fade-left"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[4rem] min-[1035px]:max-[1500px]:!text-[2.5rem] min-[2500px]:text-[5.5rem] min-[3800px]:text-[7.5rem] leading-[1.22] font-medium text-[#043855]">
              Smarter Imaging, Right When You Need It
            </h2>

            <Typography
              variant="p"
              color="muted"
              className="leading-[1.56] w-full max-w-full"
            >
              New features designed to simplify scanning and enhance clarity—all
              within the Vave Universal Probe. Enjoy a smoother, more intuitive
              scanning experience. Get clearer results with the tools you need,
              all in one probe.
            </Typography>

            <div className="pt-2">
              <Button
                text="Explore Products"
                href="#empowering"
                variant="accent"
                className="rounded-[10px] font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: 3 Numbered Navy Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 min-[2500px]:gap-14"
          data-aos="fade-up"
        >
          {numberedCards.map((card) => (
            <div
              key={card.num}
              className="bg-[#043855] rounded-[16px] min-[2500px]:rounded-[24px] min-[3800px]:rounded-[32px] p-7 sm:p-10 lg:px-12 lg:py-11 min-[2500px]:p-16 min-[3800px]:p-20 shadow-[5px_11px_8px_-5px_rgba(0,0,0,0.24)] flex flex-col items-start gap-5 min-[2500px]:gap-8 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="w-20 h-17 min-[2500px]:w-28 min-[2500px]:h-24 min-[3800px]:w-36 min-[3800px]:h-32 rounded-[8px] min-[2500px]:rounded-[12px] bg-[#5997B9]/80 border border-white flex items-center justify-center shrink-0">
                <span
                  className="text-3xl sm:text-4xl min-[1035px]:max-[1500px]:text-[1.875rem] min-[2500px]:text-5xl min-[3800px]:text-7xl font-medium text-white"
                  style={{ fontFamily: "var(--font-primary)" }}
                >
                  {card.num}
                </span>
              </div>

              <h3 className="text-white font-medium">{card.title}</h3>

              <p className="text-base sm:text-lg min-[1035px]:max-[1500px]:text-[0.9375rem] min-[2500px]:text-2xl min-[3800px]:text-3xl font-normal leading-[1.56] text-white/95">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmarterImaging;
