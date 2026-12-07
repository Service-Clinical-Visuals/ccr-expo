"use client";

import React from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function TechnicalExcellence() {
  return (
    <section id="technical" className="relative w-full bg-white py-14 sm:py-16 xl:py-[3.4vw] overflow-hidden">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[51%_1fr] max-xl:portrait:grid-cols-1 gap-10 xl:gap-[1.9vw] items-center">
          {/* Visual: stat pill + lavender circle + product */}
          <div
            className="relative w-full max-w-[640px] lg:max-w-none mx-auto aspect-[550/370]"
            data-aos="fade-right"
          >
            {/* Stat pill (sits behind the circle) */}
            <div className="absolute left-0 top-[41%] -translate-y-1/2 w-[62%] rounded-l-[2.6em] bg-[var(--primary-soft)] py-[1.2em] min-[481px]:py-[1.8em] pl-[1.4em] min-[481px]:pl-[2.4em] stat-label">
              <span aria-hidden className="absolute left-0 top-1/2 -translate-y-1/2 w-[4px] min-[2560px]:w-[7px] h-[60%] bg-[var(--primary)]" />
              {/* Keep the copy left of the circle (circle starts at ~72% of the pill) */}
              <div className="max-w-[calc(72%-1.4em)] min-[481px]:max-w-[calc(72%-2.4em)]">
                <p className="stat-value font-body font-semibold text-[var(--heading)] mb-[0.2em]">700,000</p>
                <p className="font-body text-[var(--body)]">Products used daily</p>
              </div>
            </div>

            {/* Circle */}
            <div className="absolute left-[44.8%] top-0 w-[55.8%] aspect-square rounded-full bg-[var(--primary-soft)]" />

            {/* Product */}
            <img
              src="/medical/gbuk/technical.webp"
              alt="GBUK purple enteral feeding connector"
              className="absolute left-[52%] top-[10.8%] w-[44.7%] h-auto object-contain drop-shadow-[0_12px_18px_rgba(60,20,120,0.18)]"
            />
          </div>

          {/* Text */}
          <div data-aos="fade-left" data-aos-delay="150">
            <Eyebrow className="mb-4 xl:mb-5">Technical Excellence</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-5">
              Innovative Healthcare Solutions
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-8 xl:mb-10">
              For more than 16 years, GBUK Group has designed, developed and distributed life-saving medical devices to
              the NHS and healthcare providers worldwide. During this time, the company has built a strong reputation
              for innovation, technical excellence and product quality. Through continuous development and a commitment
              to clinical needs, GBUK delivers reliable medical solutions that support healthcare professionals,
              enhance patient care and improve clinical outcomes across diverse medical disciplines.
            </p>
            <Button href="#products">Learn More</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
