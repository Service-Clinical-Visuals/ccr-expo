"use client";

import React from "react";
import { Check } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const POINTS = [
  "Wearable headband configuration provides convenient hands-free lighting during diagnostic examinations.",
  "Wireless design with an integrated rechargeable power unit provides flexible movement & reliable diagnostic lighting for clinical examinations.",
];

export default function HeadlightFeatures() {
  return (
    <section className="w-full bg-[var(--section-bg)] py-12 sm:py-16 lg:py-20 xl:py-[4.8vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_57.3%] gap-8 xl:gap-[2.1vw] items-center lg:max-2xl:items-stretch">
          <div className="max-lg:order-2" data-aos="fade-right">
            <Eyebrow className="mb-3 xl:mb-[0.8vw]">Our Commitment to Excellence</Eyebrow>
            <h2 className="section-title font-head font-extrabold text-black mb-5 xl:mb-[1.3vw]">
              Discover Surgical Instruments for Every Medical Speciality
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-5 xl:mb-[1.3vw]">
              The REDA Wireless OT-LED Headlight is a practical lighting solution designed for professional diagnostic
              applications. Featuring a black headband and fixed rechargeable unit, it offers medical professionals a
              wearable illumination system for convenient clinical use. Its wireless design provides greater freedom of
              movement, while the integrated lighting system supports clear visibility during examinations.
            </p>
            <ul className="section-text font-body text-[var(--body)] flex flex-col gap-[0.9em] mb-6 xl:mb-[1.5vw]">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-[0.8em]">
                  <span
                    aria-hidden
                    className="w-[1.7em] h-[1.7em] flex-shrink-0 rounded-full bg-[var(--primary)] text-white flex items-center justify-center"
                  >
                    <Check className="w-[1em] h-[1em]" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Button href="#contact">Further Information</Button>
          </div>

          <div
            className="relative w-full max-lg:aspect-video 2xl:aspect-video rounded-[16px] xl:rounded-[1.25vw] overflow-hidden"
            data-aos="fade-left"
            data-aos-delay="150"
          >
            <DynamicVideoPlayer type="short-2" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
