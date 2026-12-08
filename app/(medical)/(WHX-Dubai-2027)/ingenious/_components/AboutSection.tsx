"use client";

import React from "react";
import { Check } from "lucide-react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const HIGHLIGHTS = [
  "Engineered For Precision And Surgical Excellence",
  "Excellence In Every Operation",
  "Forward-Thinking Solutions For Healthcare",
  "Surgical Precision, Redefined Through Innovation",
];

/** Circular "12+ Years Of Experience In Medical" badge with the brand E mark. */
function ExperienceBadge() {
  return (
    <svg viewBox="0 0 200 200" className="w-[78%] max-w-[170px] 2xl:max-w-none h-auto" role="img" aria-label="12+ years of experience in medical">
      <defs>
        <path id="ing-badge-circle" d="M100,100 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0" />
      </defs>
      <g className="ing-spin">
        <text
          fill="#1E1E1E"
          fontSize="19"
          fontWeight="700"
          letterSpacing="1"
          style={{ fontFamily: "var(--font-head)" }}
        >
          <textPath href="#ing-badge-circle" startOffset="0" textLength="405" lengthAdjust="spacing">
            12+ Years Of Experience In Medical ·
          </textPath>
        </text>
      </g>
      {/* Brand "E" mark: three slanted bars */}
      <g fill="#7DBE38">
        <path d="M80 72 h44 l-4 12 h-44 z" />
        <path d="M86 94 h38 l-4 12 h-38 z" />
        <path d="M76 116 h44 l-4 12 h-44 z" />
      </g>
    </svg>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-white py-16 sm:py-20 xl:py-[3.8vw]">
      <div className="custom-container">
        <div className="small-text grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] 2xl:grid-cols-[15.5em_minmax(0,32%)_1fr] gap-6 md:gap-8 2xl:gap-[2.1vw] 2xl:items-center">
          {/* Cards */}
          <div
            className="order-2 md:order-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 md:grid-rows-[auto_1fr] 2xl:grid-rows-none gap-5 2xl:gap-[1.2vw] 2xl:py-[0.5vw]"
            data-aos="fade-right"
          >
            <div className="flex items-center justify-center rounded-[10px] bg-[var(--primary-soft)] py-6 px-4 2xl:p-4 2xl:aspect-[247/200]">
              <ExperienceBadge />
            </div>
            <div className="rounded-[10px] bg-[var(--dark)] text-white p-[1.4em] 2xl:px-[1.3vw] 2xl:py-[1.5vw] flex flex-col">
              <div className="flex items-start gap-[0.6em] mb-[0.9em]">
                <img src="/medical/ingenious/icon1.webp" alt="" aria-hidden className="w-[1.9em] h-[1.9em] object-contain mt-[0.2em]" />
                <h3 className="card-title font-head font-semibold">Rigorous R&amp;D Control</h3>
              </div>
              <p className="font-body text-white/90 leading-[1.75]">
                Every rod-lens telescope and surgical handpiece undergoes multi-stage optical and pressure testing to
                ensure excellent image clarity, reliability and consistent surgical performance in demanding clinical
                environments.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 md:order-2" data-aos="fade-up" data-aos-delay="100">
            <img
              src="/medical/ingenious/about.webp"
              alt="Ingenious Medical headquarters in Freiburg im Breisgau"
              className="w-full max-h-[560px] md:max-h-none aspect-[532/636] md:aspect-[4/3] 2xl:aspect-[532/636] object-cover rounded-[10px]"
            />
          </div>

          {/* Text */}
          <div className="order-3 md:col-span-2 2xl:col-span-1 2xl:pl-[0.2vw]" data-aos="fade-left" data-aos-delay="150">
            <Eyebrow className="mb-2 xl:mb-3">About Us</Eyebrow>
            <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-4 xl:mb-[1.4vw]">
              Crafting The Future Of Medical Excellence
            </h2>
            <p className="section-text font-body text-[var(--body)] mb-8 xl:mb-[2vw]">
              Rooted In Freiburg Im Breisgau, Ingenious Medical GmbH Stands As A Beacon Of Progress In The Medical
              Technology Industry. For Over 12 Years, Our Family-Owned Business Has Been Developing And Delivering
              High-Quality Medical Equipment Specialized For Operating Rooms Across The Globe. We Embody The Spirit Of
              Innovation And A Staunch Commitment To Enhancing Patient Care Through Our Comprehensive Range Of
              Endoscopic, Gynecological, Laparoscopic, Urological, Open Surgery Instruments, And Groundbreaking AR
              Technologies.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 xl:gap-y-[1.6vw] mb-9 xl:mb-[2.6vw] small-text font-body text-[var(--body)]">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-start gap-[0.8em]">
                  <Check strokeWidth={3} className="w-[1.4em] h-[1.4em] flex-shrink-0 text-[var(--primary)]" aria-hidden />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <Button href="#why-us">Learn More</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
