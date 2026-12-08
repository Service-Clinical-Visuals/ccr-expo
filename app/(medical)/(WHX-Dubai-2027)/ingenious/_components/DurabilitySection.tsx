"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Eyebrow from "./Eyebrow";

const FEATURES = [
  {
    title: "Universal Eyepiece & C-Mount Lock",
    text: "One-handed coupling to Spectra 4K camera heads and standard DIN light cables.",
  },
  {
    title: "Hermetic Sapphire Tip Seal",
    text: "Scratch-resistant distal sapphire window prevents moisture ingress across 1,000+ cycles.",
  },
  {
    title: "Color-Coded Angle Rings",
    text: "Instant scrub-nurse recognition for 0°, 30°, 45°, and 70° optical shafts.",
  },
];

export default function DurabilitySection() {
  return (
    <section className="ing-bg-hex w-full py-16 sm:py-20 xl:py-[5vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_48.7%] gap-10 xl:gap-[2.1vw] items-center">
          {/* Text */}
          <div className="order-2 xl:order-1" data-aos="fade-right">
            <Eyebrow variant="deep" className="mb-2 xl:mb-3">
              Sinuscope Video Series
            </Eyebrow>
            <h2 className="section-title font-head font-semibold text-white mb-4 xl:mb-[1.2vw]">
              Autoclavable Durability &amp; Quick-Lock Optical Coupling.
            </h2>
            <p className="section-text font-body text-white/95 mb-6 xl:mb-[1.6vw]">
              Constructed With Laser-Welded Stainless Steel Shafts And Gold-Plated Optical Seals, These Instruments Are
              Engineered To Withstand Repeated Steam Sterilization Cycles At 134°C. This Durable Construction Helps
              Prevent Internal Fogging And Ensure Reliable Performance Throughout Repeated Clinical Use.
            </p>
            <ol className="flex flex-col">
              {FEATURES.map((f, i) => (
                <li
                  key={f.title}
                  className="py-5 xl:py-[1.1vw] first:pt-0 border-b border-black/15 last:border-b-0 last:pb-0"
                >
                  <h3 className="card-title font-head font-medium text-white flex items-baseline gap-[0.6em] mb-[0.4em]">
                    <span className="font-semibold">{String(i + 1).padStart(2, "0")}</span>
                    {f.title}
                  </h3>
                  <p className="small-text font-body text-white/95">{f.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Video */}
          <div
            className="order-1 xl:order-2 relative w-full aspect-video rounded-[20px] xl:rounded-[1.4vw] overflow-hidden bg-black shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)]"
            data-aos="fade-left"
            data-aos-delay="150"
          >
            <DynamicVideoPlayer type="short-2" className="absolute inset-0 w-full h-full aspect-video object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
