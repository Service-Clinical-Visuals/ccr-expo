"use client";

import React from "react";
import { CircleCheck } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const POINTS = [
  "One-hand vertical lock across 60° swivel arc",
  "Integrated shutter for Rint / Rocc & MIP / MEP",
  "Expandable with Add-on CO Diffusion station",
];

export default function VideoShowcase1() {
  return (
    <section className="w-full bg-[var(--primary-soft)] py-14 sm:py-16 xl:py-[5.2vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[65.3%_1fr] max-xl:portrait:grid-cols-1 gap-10 xl:gap-[2.1vw] items-center">
          <div
            className="relative w-full aspect-video rounded-[16px] overflow-hidden bg-white"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer type="short-1" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          <div data-aos="fade-left" data-aos-delay="150">
            <Eyebrow className="mb-3 xl:mb-[1vw]">PFTstik Video Showcase 01</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-[1.1vw]">
              Rapid patient setup in sitting or standing posture.
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-5 xl:mb-[1.2vw]">
              See how clinicians position the PFTstik flexible arm in seconds for pediatric, geriatric, and wheelchair
              patients—without recalibrating the flow sensor between appointments.
            </p>
            <ul className="section-text flex flex-col gap-[0.6em] mb-8 xl:mb-[2.1vw]">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-[0.7em] font-body text-[var(--body)] leading-[1.5]">
                  <CircleCheck className="w-[1.05em] h-[1.05em] mt-[0.22em] text-[var(--primary)] flex-shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Button href="#products">Explore Product</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
