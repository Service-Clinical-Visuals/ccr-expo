"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";

export default function UreteroscopeFeature() {
  return (
    <section id="specials" className="w-full bg-[var(--section-bg)] py-12 sm:py-16 lg:py-20 xl:py-[6.2vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_57.5%] gap-8 xl:gap-[2.8vw] items-center">
          <div className="max-lg:order-2" data-aos="fade-right">
            <h2 className="section-title font-head font-medium text-[var(--heading)] mb-4 xl:mb-[1.3vw]">
              Advanced <span className="text-[var(--primary)]">Flexible Ureteroscope</span>
              <br className="hidden sm:block" /> Precise visualization and easy maneuverability
            </h2>
            <p className="section-text text-[var(--body)] mb-6 xl:mb-[1.6vw]">
              The Flexible Ureteroscope is designed to support efficient urological examinations with advanced
              visualization and flexible navigation. Featuring wireless video transmission, a fiber-free design, and 275°
              up and down angulation, it offers enhanced maneuverability and ease of operation. Its lightweight, handheld
              construction ensures convenient handling.
            </p>
            <Button href="#products">Explore Product</Button>
          </div>

          <div className="relative w-full aspect-[625/325] overflow-hidden bg-black/5" data-aos="fade-left" data-aos-delay="150">
            <DynamicVideoPlayer type="short-1" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
