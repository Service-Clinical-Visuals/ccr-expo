"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";
import SectionBadge from "./SectionBadge";

const About = () => {
  return (
    <section id="about" className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-white overflow-hidden">
      <div className="custom-container">
        <div className="grid grid-cols-1 min-[1300px]:grid-cols-12 items-center gap-8 sm:gap-10 min-[1300px]:gap-x-14 xl:gap-x-20 2k:gap-x-28 4k:gap-x-36 min-[1300px]:gap-y-5">
          {/* 1. Heading Block (first on mobile/tablet <1300px; top-right on desktop 1300px+) */}
          <div
            className="min-[1300px]:col-start-7 min-[1300px]:col-span-6 min-[1300px]:row-start-1 min-[1300px]:self-end flex flex-col items-start gap-4 sm:gap-5"
            data-aos="fade-left"
          >
            <SectionBadge text="WHO WE ARE" />

            <Typography variant="h2" color="dark" className="leading-snug">
              A Legacy of Excellence. A Future of Innovation.
            </Typography>
          </div>

          {/* 2. Image (second on mobile/tablet <1300px; left column on desktop 1300px+) */}
          <div
            className="min-[1300px]:col-start-1 min-[1300px]:col-span-6 min-[1300px]:row-start-1 min-[1300px]:row-span-2 min-[1300px]:self-center relative"
            data-aos="fade-right"
          >
            <div className="relative w-full">
              {/* Soft Orange Blur Accent (bottom-left behind image) */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 2k:-bottom-6 2k:-left-6 w-[92%] h-[92%] bg-[var(--color-accent)] rounded-[11px] blur-[12px] opacity-85 z-0 pointer-events-none"
              />

              {/* Orange Ring Accent (top-right behind image) */}
              <div
                aria-hidden="true"
                className="absolute -top-6 -right-4 sm:-top-9 sm:-right-6 2k:-top-14 2k:-right-9 4k:-top-20 4k:-right-12 w-24 h-24 sm:w-32 sm:h-32 2k:w-48 2k:h-48 4k:w-64 4k:h-64 rounded-full border-[14px] sm:border-[22px] 2k:border-[32px] 4k:border-[44px] border-[var(--color-accent)] z-0 pointer-events-none"
              />

              {/* Main Image */}
              <div className="relative z-10 w-full aspect-[16/11] rounded-[11px] overflow-hidden shadow-md bg-white group">
                <img
                  src="/medical/dewimed/about.webp"
                  alt="DEWIMED leadership team"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* 3. Body Copy & CTA (third on mobile/tablet <1300px; bottom-right on desktop 1300px+) */}
          <div
            className="min-[1300px]:col-start-7 min-[1300px]:col-span-6 min-[1300px]:row-start-2 min-[1300px]:self-start flex flex-col items-start gap-4 sm:gap-5 2k:gap-7 4k:gap-10"
            data-aos="fade-left"
          >
            <div className="space-y-4 2k:space-y-6 4k:space-y-8">
              <Typography variant="p" color="muted" className="leading-relaxed">
                Founded in 1978 by Jobst von Dewitz and his wife Sybille, DEWIMED began with a vision to provide high-quality medical devices and healthcare solutions. Through strategic partnerships, the company has grown into an internationally recognized brand built on quality, sustainability, and reliability.
              </Typography>

              <Typography variant="p" color="muted" className="leading-relaxed">
                Today, under the leadership of the second generation, Christiane Schiller and Martin Schiller, DEWIMED continues to strengthen its global presence, offering premium materials, exceptional precision, and reliable medical solutions.
              </Typography>

              <Typography variant="p" color="muted" className="leading-relaxed">
                Through continuous collaboration with healthcare professionals, DEWIMED develops user-friendly products driven by its philosophy of{" "}
                <strong className="font-bold text-[var(--color-heading)]">
                  &quot;Innovation Born of Responsibility.&quot;
                </strong>{" "}
                Its commitment remains focused on quality, efficiency, and continuous improvement{" "}
                <strong className="font-bold text-[var(--color-heading)]">
                  – For our customers, with our customers.
                </strong>
              </Typography>
            </div>

            <div className="pt-2 2k:pt-4 4k:pt-6">
              <Button text="Know About Us" href="#values" variant="primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
