"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";

const FEATURES = [
  { title: "Wireless Video Transmission", text: "Seamless wireless video connectivity." },
  { title: "Flexible 275° Angulation", text: "Enhanced maneuverability with up and down bending." },
  { title: "Compact & Lightweight Design", text: "Handheld, portable, and easy to operate." },
];

export default function Visualization360() {
  return (
    <section id="visualization" className="rg-bg-hex w-full py-12 sm:py-16 lg:py-20 xl:py-[6.2vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[57.3%_1fr] gap-8 xl:gap-[2.4vw] items-center">
          <div
            className="relative w-full aspect-video rounded-[14px] xl:rounded-[1vw] overflow-hidden bg-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.12)]"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer type="360" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          <div className="text-white" data-aos="fade-left" data-aos-delay="150">
            <h2 className="section-title font-head font-medium mb-4 xl:mb-[1.3vw]">
              Explore Every Angle with 360° Visualization
            </h2>
            <p className="section-text text-white/90 mb-6 xl:mb-[1.8vw]">
              Experience the Flexible Ureteroscope from every angle with an interactive 360° view. Explore its compact
              design, flexible insertion tube, and advanced wireless video transmission, offering a closer look at its key
              features and design.
            </p>
            <Button href="#products" variant="light">
              Explore Products
            </Button>
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 xl:gap-[2vw] mt-8 xl:mt-[3.4vw]">
          {FEATURES.map((f, i) => (
            <li
              key={f.title}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="h-full flex items-center sm:last:col-span-2 lg:last:col-span-1 gap-4 xl:gap-[1.1vw] rounded-[8px] xl:rounded-[0.5vw] bg-white px-5 py-5 lg:px-6 xl:px-[2.4vw] xl:py-[1.6vw] shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
            >
              <span className="flex-shrink-0 flex items-center justify-center w-9 h-9 xl:w-[2.2vw] xl:h-[2.2vw] xl:min-w-[28px] xl:min-h-[28px] rounded-full bg-[var(--primary)] text-white">
                <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" className="w-1/2 h-1/2">
                  <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="feature-title font-head font-medium text-[var(--heading)]">{f.title}</h3>
                <p className="feature-text text-[var(--body)] mt-0.5">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
