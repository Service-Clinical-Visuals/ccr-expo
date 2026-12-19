"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";

export default function TechnologyInAction() {
  return (
    <section id="technology" className="w-full bg-[var(--section-bg)] py-12 sm:py-16 lg:py-20 xl:py-[4.6vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[57.5%_1fr] gap-8 xl:gap-[2.1vw] items-center">
          <div className="relative w-full aspect-[625/325] overflow-hidden bg-black/5" data-aos="fade-right">
            <DynamicVideoPlayer type="short-2" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          <div data-aos="fade-left" data-aos-delay="150">
            <h2 className="section-title font-head font-medium text-[var(--heading)] mb-4 xl:mb-[1vw]">
              Discover Advanced <span className="text-[var(--primary)]">Medical Technology</span>
              <br className="hidden sm:block" /> in Action
            </h2>
            <p className="section-text text-[var(--body)] mb-6 xl:mb-[1.2vw]">
              The Flexible Ureteroscope is designed for advanced urological examinations, offering flexible navigation and
              convenient operation. Equipped with wireless video transmission and a fiber-free design, it provides a
              modern approach to visualization. Its 275° up and down angulation, compact insertion tube, and lightweight
              handheld construction make it suitable for versatile clinical applications.
            </p>
            <Button href="#products">Explore Product</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
