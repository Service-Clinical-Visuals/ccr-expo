"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Eyebrow from "./Eyebrow";

const EVENTS = [
  {
    title: "4k NIR towers at AMCE",
    text: "We're proud to announce the successful installation and start-up of two state-of-the-art 4K NIR Laparoscopy Towers at the African Medical Centre of Excellence (AMCE), Abuja, Nigeria this July 2025. In this newly built, cutting-edge hospital with state-of-the-art operating rooms, our …",
    image: "/medical/ingenious/meet1.webp",
    href: "#",
  },
  {
    title: "spectra 4k tower",
    text: "Revolutionize Precision in the OR with the Spectra 4K Tower by INGENIOUS. Engineered for clarity. Designed for versatility. The all-in-one endoscopic solution that delivers 4K UHD imaging, intelligent insufflation, …",
    image: "/medical/ingenious/meet2.webp",
    href: "#",
  },
];

export default function MeetUs() {
  return (
    <section id="events" className="w-full bg-white py-16 sm:py-20 xl:py-[4vw]">
      <div className="custom-container">
        <div className="text-center max-w-[1100px] xl:max-w-[84%] mx-auto mb-10 xl:mb-[2.3vw]" data-aos="fade-up">
          <Eyebrow className="mb-2 xl:mb-3">Meet Us Around The World</Eyebrow>
          <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-4">
            Connecting Through Innovation And Excellence
          </h2>
          <p className="section-text font-body text-[var(--body)]">
            Discover Where Ingenious Medical Connects With Healthcare Professionals, Medical Experts And Industry
            Partners. Join Us At Leading International Exhibitions And Events To Explore Our Latest Medical
            Technologies, Surgical Solutions And Innovations.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-[2.1vw]">
          {EVENTS.map((e, i) => (
            <article
              key={e.title}
              className="group grid grid-cols-1 sm:grid-cols-[49.5%_1fr] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)] overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={i * 120}
            >
              <div className="relative w-full aspect-[406/442] overflow-hidden">
                <img
                  src={e.image}
                  alt={e.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="relative flex flex-col p-6 sm:pl-[7%] sm:pr-[13%] sm:py-[9%]">
                <span aria-hidden className="absolute right-[9%] top-[7%] w-[3px] h-[32%] bg-[var(--primary)]" />
                <h3 className="card-title font-head font-semibold text-[var(--heading)] mb-[0.9em]">{e.title}</h3>
                <p className="small-text font-body text-[var(--body)] leading-[1.75] flex-1 mb-[1.6em]">
                  {e.text}
                </p>
                <Link
                  href={e.href}
                  className="small-text self-start inline-flex items-center gap-[0.8em] font-body font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors"
                >
                  Read More
                  <ArrowRight className="w-[1em] h-[1em] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-end mt-8 xl:mt-[3.8vw]">
          <Link
            href="#events"
            className="btn-text font-body font-semibold text-[var(--primary)] underline underline-offset-[0.25em] hover:text-[var(--primary-hover)]"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
