"use client";

import React from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-white py-16 sm:py-20 xl:py-[5.3vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[48.9%_1fr] max-xl:portrait:grid-cols-1 gap-10 xl:gap-[2.3vw] items-center">
          {/* Image */}
          <div data-aos="fade-right">
            <img
              src="/medical/gbuk/about.webp"
              alt="GBUK exhibition stand showcasing enteral and gastrostomy devices"
              className="w-full max-w-[720px] lg:max-w-none mx-auto aspect-[792/545] object-cover rounded-[8px]"
            />
          </div>

          {/* Text */}
          <div data-aos="fade-left" data-aos-delay="150">
            <Eyebrow className="mb-4 xl:mb-5">About GBUK Group</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-5">
              Advancing Healthcare Through Innovation, Quality and Patient-Centered Medical Solutions
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-8 xl:mb-10">
              GBUK Group is a UK-based medical technology company with over 16 years of experience delivering
              innovative medical devices and healthcare solutions. Through strong NHS partnerships and an expanding
              international distribution network, the company supports healthcare professionals across multiple
              clinical areas. With a commitment to quality, continuous development and clinical excellence, GBUK Group
              strives to improve patient outcomes and advance healthcare standards worldwide.
            </p>
            <Button href="#technical">Discover Our Story</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
