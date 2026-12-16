"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const FEATURES = [
  "Comes with a fixed rechargeable battery.",
  "Adjustable headband",
  "Comes with a fixed rechargeable battery.",
];

export default function Headlight360() {
  return (
    <section id="headlight" className="w-full bg-[var(--section-bg)] py-12 sm:py-16 lg:py-20 xl:py-[3.6vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[57.3%_1fr] gap-8 xl:gap-[2.1vw] items-center lg:max-2xl:items-stretch">
          <div
            className="relative w-full max-lg:aspect-video xl:aspect-video rounded-[16px] xl:rounded-[1.25vw] overflow-hidden"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer type="360" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          <div
            className="xl:max-2xl:flex xl:max-2xl:flex-col xl:max-2xl:items-start xl:max-2xl:justify-between"
            data-aos="fade-left"
            data-aos-delay="150"
          >
            <Eyebrow className="mb-3 xl:mb-[0.9vw]">Precision Diagnostic Equipment</Eyebrow>
            <h2 className="section-title font-head font-extrabold text-[var(--heading)] mb-4 xl:mb-[1.3vw]">
              Wireless OT-LED Headlight for Enhanced Visibility
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-6 xl:mb-[1.5vw]">
              The Wireless OT-LED Headlight is a black, rechargeable LED headlight designed for convenient illumination
              during diagnostic procedures. It features an adjustable headband for comfortable hands-free use and comes
              with a fixed rechargeable battery, offering a practical lighting solution for medical professionals. Its
              wireless design supports ease of movement and convenience during examinations.
            </p>
            <Button href="#products" size="md" shape="pill">
              Explore Product
            </Button>
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 xl:gap-[2.1vw] mt-8 xl:mt-[2.9vw]">
          {FEATURES.map((feature, i) => (
            <li key={i} data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="feature-text h-full min-h-[4.6em] sm:min-h-[5.8em] flex items-center justify-center rounded-[10px] bg-white p-5 text-center font-head font-extrabold text-[var(--heading)] shadow-[3px_3px_3px_rgba(0,0,0,0.28)]">
                <span className="max-w-[11em]">{feature}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
