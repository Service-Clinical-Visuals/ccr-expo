"use client";

import React from "react";
import SectionHeader from "./SectionHeader";
import Typography from "./Typography";
import Button from "./Button";

export default function About() {
  return (
    <section
      id="about"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse min-[1301px]:flex-row items-center gap-12 min-[1301px]:gap-14 xl:gap-20 2k:gap-28 4k:gap-36">
          {/* Left Column: Image with blurred orange accent rectangles */}
          <div
            className="w-full min-[1301px]:w-[48%] relative py-6 px-4 sm:py-8 sm:px-7 2k:py-12 2k:px-10 4k:py-16 4k:px-14"
            data-aos="fade-right"
          >
            {/* Top-right orange blurred glow */}
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-[68%] h-[72%] bg-[#F36429]/50 blur-[7.5px] 2k:blur-[12px] 4k:blur-[16px] rounded-[10px] 2k:rounded-[18px] 4k:rounded-[24px] pointer-events-none"
            />
            {/* Bottom-left orange blurred glow */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 w-[68%] h-[72%] bg-[#F36429]/50 blur-[7.5px] 2k:blur-[12px] 4k:blur-[16px] rounded-[10px] 2k:rounded-[18px] 4k:rounded-[24px] pointer-events-none"
            />

            {/* Main Image */}
            <div className="relative z-10 w-full aspect-[763/574] rounded-[11px] 2k:rounded-[18px] 4k:rounded-[24px] overflow-hidden shadow-md bg-white group">
              <img
                src="/medical/telic/about.webp"
                alt="Telic Group medical device production and quality testing"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column: Who We Are */}
          <div
            className="w-full min-[1301px]:w-[52%] flex flex-col gap-5 2k:gap-8 4k:gap-12"
            data-aos="fade-left"
          >
            <SectionHeader
              eyebrow="WHO WE ARE"
              title="Driven by Experience. Growing Through Innovation."
              align="left"
            />

            <div className="space-y-5 2k:space-y-8 4k:space-y-10">
              <Typography variant="p" color="muted" className="leading-relaxed">
                Since 1982,{" "}
                <strong className="font-bold text-[#4B5563]">
                  Telic Group has been manufacturing products and solutions for
                  healthcare professionals worldwide,
                </strong>{" "}
                with a strong commitment to quality and safety. We develop
                single-use medical devices, diagnostic products, and cosmetics
                for health, wellness, and sports. Our dedicated team focuses on
                meeting customer needs while remaining aware of societal
                challenges and committed to environmental sustainability.
              </Typography>

              <Typography variant="p" color="muted" className="leading-relaxed">
                <strong className="font-bold text-[#4B5563]">
                  The Telic Medical Division
                </strong>{" "}
                offers a wide range of products manufactured in our own
                facilities using proprietary technology, including
                electrosurgical plates, electrosurgical pencils, ECG, diagnostic
                and defibrillation electrodes, ultrasound gels, vascular
                identification loops, and surgical light handle covers.{" "}
                <strong className="font-bold text-[#4B5563]">
                  The Physical Therapy, Sports, and Aesthetics Division
                </strong>{" "}
                provides wellness solutions, including massage oils, creams,
                gels, and aesthetic treatments, featuring formulas developed by
                our R&amp;D team. Telic Group products meet{" "}
                <strong className="font-bold text-[#4B5563]">ISO 13485</strong>{" "}
                quality standards, and our cosmetic manufacturing processes are
                supported by{" "}
                <strong className="font-bold text-[#4B5563]">GMP</strong>{" "}
                certification. Today, we operate in more than{" "}
                <strong className="font-bold text-[#4B5563]">
                  100 countries,
                </strong>{" "}
                serving internationally renowned clients.
              </Typography>
            </div>

            <div className="pt-2 2k:pt-4 4k:pt-6">
              <Button text="Know About Us" href="#divisions" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
