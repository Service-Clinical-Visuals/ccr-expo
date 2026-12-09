"use client";

import React from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const PILLARS = [
  {
    title: "Respiratory",
    text: "Spirometry, PFT, and CPET systems for pulmonologists and sports medicine.",
    icon: "/medical/geratherm/icon1.webp",
  },
  {
    title: "Home Care",
    text: "Clinical-grade thermometers, blood pressure monitors, and family diagnostics.",
    icon: "/medical/geratherm/icon2.webp",
  },
  {
    title: "Radiology",
    text: "nomag®IC MRI-compatible neonatal incubator systems for NICU transport.",
    icon: "/medical/geratherm/icon3.webp",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-white py-16 sm:py-20 xl:py-[5vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[39.8%_1fr] max-xl:portrait:grid-cols-1 gap-10 xl:gap-[2.1vw] items-stretch">
          {/* Image card — on desktop it stretches to the text column's height (photo fills, caption stays at the bottom) */}
          <figure
            className="flex flex-col w-full max-w-[640px] lg:max-w-none mx-auto rounded-[8px] border border-[var(--border)] overflow-hidden bg-white"
            data-aos="fade-right"
          >
            <div className="relative w-full aspect-[573/409] lg:aspect-auto lg:flex-1 lg:min-h-[260px] max-xl:portrait:aspect-[573/409]">
              <img
                src="/medical/geratherm/about.webp"
                alt="Geratherm Medical AG headquarters building"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <figcaption className="eyebrow flex-shrink-0 flex items-center justify-between gap-4 px-[1.9em] py-[1.1em] font-body tracking-[0.04em] uppercase">
              <span className="text-[var(--muted)]">Geratal &amp; Bad Kissingen</span>
              <span className="text-[var(--primary)]">Germany</span>
            </figcaption>
          </figure>

          {/* Text — small vertical inset so the card is slightly taller than the copy, as in the design */}
          <div className="flex flex-col justify-center lg:py-[1.15vw]" data-aos="fade-left" data-aos-delay="150">
            <Eyebrow className="mb-3 xl:mb-[1vw]">About Geratherm Medical AG</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-[1.6vw]">
              Better Healthcare Through Innovation.
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-6 xl:mb-[1.2vw] max-w-[50em]">
              From our engineering headquarters in Geratal and Bad Kissingen, Geratherm Medical AG designs and produces
              diagnostic devices across three core pillars: Respiratory Diagnostics Home Care, and Neonatal MRI Systems.
              Every instrument is calibrated for intuitive operation and rigorous patient hygiene.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 xl:gap-[1.6vw] mb-8 xl:mb-[2.1vw]">
              {PILLARS.map(({ title, text, icon }, i) => (
                <div
                  key={title}
                  className="rounded-[4px] border border-[var(--border)] bg-white px-[1em] 2xl:px-[1.4em] py-[1.2em] card-text transition-[border-color,box-shadow] duration-300 hover:border-[var(--primary)] hover:shadow-[0_10px_30px_-14px_rgba(6,104,179,0.45)]"
                  data-aos="fade-up"
                  data-aos-delay={200 + i * 100}
                >
                  <div className="flex items-center gap-[0.5em] mb-[0.4em]">
                    <img src={icon} alt="" aria-hidden className="w-[1.3em] h-[1.3em] object-contain flex-shrink-0" />
                    <h3 className="card-title font-head font-medium text-[var(--heading)]">{title}</h3>
                  </div>
                  <p className="font-body text-[var(--body)]">{text}</p>
                </div>
              ))}
            </div>

            <Button href="#products" className="self-start">Learn More</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
