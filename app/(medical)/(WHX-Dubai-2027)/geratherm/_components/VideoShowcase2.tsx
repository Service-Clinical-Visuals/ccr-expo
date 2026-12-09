"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const STATS = [
  { value: "Methacholine", label: "Automated provocation protocol" },
  { value: "MIP / MEP", label: "Neuromuscular respiratory drive" },
];

export default function VideoShowcase2() {
  return (
    <section className="w-full bg-[var(--primary-soft)] py-14 sm:py-16 xl:py-[5vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_65.3%] max-xl:portrait:grid-cols-1 gap-10 xl:gap-[2.1vw] items-center">
          <div className="order-2 lg:order-1 max-xl:portrait:order-2" data-aos="fade-right">
            <Eyebrow className="mb-3 xl:mb-[1vw]">PFTstik Video Showcase 02</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-[1.1vw]">
              Live flow-volume coaching &amp; leak detection.
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-5 xl:mb-[1vw]">
              Watch BLUE CHERRY® guide technicians through bronchial provocation and MIP/MEP maneuvers, flagging
              mouthpiece leaks in real time so every effort meets ATS/ERS repeatability criteria.
            </p>

            <div className="grid grid-cols-1 min-[481px]:grid-cols-2 gap-4 xl:gap-[2.1vw] mb-8 xl:mb-[2.1vw] max-w-[560px] lg:max-w-none">
              {STATS.map((s) => (
                <div key={s.value} className="min-w-0 break-words rounded-[4px] border border-[var(--border)] bg-white/40 px-[1em] py-[0.7em]">
                  <p className="stat-value font-body text-[var(--primary)] mb-[0.2em]">{s.value}</p>
                  <p className="stat-label font-body text-[var(--body)]">{s.label}</p>
                </div>
              ))}
            </div>

            <Button href="#products">Explore Product</Button>
          </div>

          <div
            className="order-1 lg:order-2 max-xl:portrait:order-1 relative w-full aspect-video rounded-[16px] overflow-hidden bg-white"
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
