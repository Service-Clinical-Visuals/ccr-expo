"use client";

import React from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const STEPS = [
  {
    step: "Step 01 · Acquire",
    title: "USB Plug-and-Play Hardware",
    text: "Connect PFTstik, Bodystik, or Spirostik to any clinical workstation. Real-time ambient BTPS correction runs automatically.",
    icon: "/medical/geratherm/icon4.webp",
  },
  {
    step: "Step 02 · Evaluate",
    title: "BLUE CHERRY® SQL Core",
    text: "Unified SQL database stores longitudinal patient trends, automated ATS/ERS acceptability checks, and customizable clinical reports.",
    icon: "/medical/geratherm/icon5.webp",
  },
  {
    step: "Step 03 · Distribute",
    title: "Bidirectional HIS / EHR Sync",
    text: "Native HL7 and GDT/BDT interfaces pull patient worklists and push signed PDF/XML diagnostic results straight to hospital archives.",
    icon: "/medical/geratherm/icon6.webp",
  },
];

export default function Integration() {
  return (
    <section id="integration" className="w-full bg-[var(--primary)] py-14 sm:py-16 xl:py-[5.5vw]">
      <div className="custom-container">
        <div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8 xl:mb-[2.3vw]"
          data-aos="fade-up"
        >
          <div className="max-w-[24em] section-title">
            <Eyebrow variant="light" className="mb-[0.5em]">
              PFTstik Video Showcase 01
            </Eyebrow>
            <h2 className="font-head font-semibold text-white">
              Seamless integration from single practice to multi- lab hospital networks.
            </h2>
          </div>
          <Button href="#contact" variant="outline-light" className="self-start md:self-auto">
            Learn More
          </Button>
        </div>

        {/* 1 col on phones, 2 on tablets (3rd card centred), 3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-[2.2vw]">
          {STEPS.map(({ step, title, text, icon }, i) => (
            <div
              key={title}
              className={`card-text bg-white rounded-[2px] px-[1.4em] sm:px-[1.6em] 2xl:px-[2.9em] py-[1.2em] transition-transform duration-300 hover:-translate-y-1 ${
                i === 2 ? "md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto lg:col-span-1 lg:w-auto lg:mx-0" : ""
              }`}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="flex items-start justify-between gap-4 mb-[0.9em]">
                <img src={icon} alt="" aria-hidden className="w-[1.75em] h-[1.75em] object-contain flex-shrink-0" />
                <span className="step-text font-body font-medium uppercase tracking-[0.06em] text-[var(--primary)] text-right">
                  {step}
                </span>
              </div>
              <h3 className="card-title font-head font-medium text-[var(--heading)] mb-[0.3em]">{title}</h3>
              <p className="font-body text-[var(--body)]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
