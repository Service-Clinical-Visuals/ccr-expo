"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const QualityAssurance = () => {
  return (
    <section
      id="quality-assurance"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="grid grid-cols-1 min-[1300px]:grid-cols-12 items-center gap-y-6 sm:gap-y-8 min-[1300px]:gap-x-12 xl:gap-x-16 min-[1300px]:gap-y-5 min-[2500px]:gap-x-24 min-[3800px]:gap-x-32">
          {/* Eyebrow + Heading: 1st on mobile/tablet (<1300px), top-right on desktop (>=1300px) */}
          <div
            className="order-1 min-[1300px]:col-start-7 min-[1300px]:col-span-6 min-[1300px]:row-start-1 min-[1300px]:self-end flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-8 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <div className="flex items-center gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7">
              <span className="w-[5px] sm:w-[6px] min-[2500px]:w-[8px] min-[3800px]:w-[11px] h-10 sm:h-12 min-[2500px]:h-16 min-[3800px]:h-22 bg-[#EA8C2B] rounded-[10px] shrink-0" />
              <Typography
                variant="h4"
                color="primary"
                className="uppercase tracking-wide !font-bold"
              >
                QUALITY ASSURANCE
              </Typography>
            </div>

            <Typography variant="h2" color="dark">
              Committed to Quality, Safety and Precision
            </Typography>
          </div>

          {/* Image with soft orange glow: 2nd on mobile/tablet (<1300px), left column on desktop (>=1300px) */}
          <div
            className="order-2 min-[1300px]:col-start-1 min-[1300px]:col-span-6 min-[1300px]:row-start-1 min-[1300px]:row-span-2 w-full relative p-3 sm:p-5 min-[2500px]:p-8"
            data-aos="fade-right"
          >
            <div
              aria-hidden="true"
              className="absolute inset-1 sm:inset-2 bg-[#EA8C2B]/75 blur-[28px] min-[2500px]:blur-[44px] rounded-[10px] pointer-events-none z-0"
            />
            <div className="relative z-10 w-full aspect-[4/3] rounded-[10px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[22px] overflow-hidden shadow-lg bg-white group">
              <img
                src="/medical/elcon/quality.webp"
                alt="ELCON surgical instruments quality inspection"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Paragraphs + CTA: 3rd on mobile/tablet (<1300px), bottom-right on desktop (>=1300px) */}
          <div
            className="order-3 min-[1300px]:col-start-7 min-[1300px]:col-span-6 min-[1300px]:row-start-2 min-[1300px]:self-start flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-8 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <Typography variant="p" color="muted">
              Where human health hangs in the balance, safety and quality are paramount. From
              development and production to infrastructure, Elcon Medical Instruments is certified
              according to all criteria of DIN EN ISO 13485 and Regulation (EU) 2017/745 (MDR), and
              is approved for the American market. Our blanks undergo their initial forging in
              renowned forges across the country. Upon completion, the instruments are rigorously
              tested by our specialists. This is a standard that requires continuous improvement.
            </Typography>

            <Typography variant="p" color="muted">
              We regularly observe physicians at work, evaluate our customers&apos; optimization
              suggestions, and collaborate with renowned scientists from around the world to find
              new solutions. The result: a product range that meets the highest standards and
              virtually all disciplines of modern medicine. And all this at competitive prices. With
              surgical instruments from Elcon, you&apos;re always operating at the cutting edge. And
              so are your patients.
            </Typography>

            <div className="pt-2 min-[2500px]:pt-4 min-[3800px]:pt-6">
              <Button text="Know More" href="#contact-cta" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityAssurance;
