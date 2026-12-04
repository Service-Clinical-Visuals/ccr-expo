"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const PrecisionManufacturingIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.93 8.35 16.5 11.78 14.37 9.65l1.42-1.42-1.41-1.41L13 8.21 10.17 5.38c-.39-.39-1.02-.39-1.41 0L6.64 7.5 3.82 4.68 2.4 6.1l2.82 2.82L3.1 11.04c-.39.39-.39 1.02 0 1.41l2.83 2.83 1.41-1.41L5.22 11.75l4.24-4.24 2.12 2.12-1.41 1.41 1.41 1.41 1.42-1.42 2.12 2.12-3.43 3.43H5v2h14v-2h-5.17l7.52-7.52-1.42-1.71z" />
  </svg>
);

const VerifiedBadgeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z" />
  </svg>
);

const PublicGlobeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
  </svg>
);

const highlights = [
  {
    icon: PrecisionManufacturingIcon,
    title: "In-House CNC",
    subtitle: "Machined in Bade Württemberg",
  },
  {
    icon: VerifiedBadgeIcon,
    title: "ISO 13485",
    subtitle: "MDR 2017/745 compliant",
  },
  {
    icon: PublicGlobeIcon,
    title: "100+ Markets",
    subtitle: "Global hospital distribution",
  },
];

/**
 * KaWe About Section
 *
 * - Mobile & Tablet (<= 1300px): Heading -> Image -> Description, cards & CTA.
 * - Desktop (> 1300px): 2-column layout with Image on left and Heading + content on right.
 */
const About = () => {
  return (
    <section id="about" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container">
        <div className="flex flex-col min-[1301px]:grid min-[1301px]:grid-cols-2 gap-6 min-[1301px]:gap-y-5 min-[1301px]:gap-x-10 xl:gap-x-12 min-[2500px]:gap-y-7 min-[2500px]:gap-x-16">
          {/* 1. Heading (First on mobile/tablet; top-right on desktop) */}
          <div
            className="w-full space-y-3 min-[2500px]:space-y-4 min-[1301px]:col-start-2 min-[1301px]:row-start-1 min-[1301px]:self-end"
            data-aos="fade-left"
          >
            <Typography variant="eyebrow" color="accent">
              ABOUT KIRCHNER &amp; WILHELM
            </Typography>
            <Typography variant="h2" color="dark" className="leading-tight">
              Family-owned German medical manufacturing since 1890.
            </Typography>
          </div>

          {/* 2. Image (Second on mobile/tablet; left column spanning both rows on desktop) */}
          <div
            className="w-full min-[1301px]:col-start-1 min-[1301px]:row-start-1 min-[1301px]:row-span-2 min-[1301px]:self-center"
            data-aos="fade-right"
          >
            <div className="w-full aspect-[820/547] rounded-[5px] min-[2500px]:rounded-[8px] overflow-hidden shadow-sm">
              <img
                src="/medical/kawe/about.webp"
                alt="KaWe Kirchner & Wilhelm historic and modern manufacturing facility"
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>

          {/* 3. Description, Highlight Cards & CTA (Third on mobile/tablet; bottom-right on desktop) */}
          <div
            className="w-full flex flex-col gap-5 min-[2500px]:gap-8 min-[1301px]:col-start-2 min-[1301px]:row-start-2 min-[1301px]:self-start"
            data-aos="fade-left"
          >
            <Typography variant="p" color="dark" className="leading-[1.75]">
              Since 1890, KaWe (KIRCHNER &amp; WILHELM GmbH + Co. KG) has been
              dedicated to developing and manufacturing high-quality medical
              diagnostic instruments. With a strong heritage in German medical
              technology, the company combines experience, precision and
              continuous innovation to support healthcare professionals worldwide.
              From otoscopes and stethoscopes to advanced diagnostic instruments,
              KaWe offers a comprehensive product portfolio designed around
              quality, reliability and professional needs. Today, its products
              reach more than 100 countries through a global network of
              specialist distributors.
            </Typography>

            {/* 3 Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 xl:gap-5 min-[2500px]:gap-7 pt-1">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-[#BDC9C6] rounded-[12px] min-[2500px]:rounded-[16px] p-4 min-[2500px]:p-6 min-[3800px]:p-8 flex flex-col justify-between gap-2 min-[2500px]:gap-3.5"
                  >
                    <div className="flex items-center gap-2.5 min-[2500px]:gap-4">
                      <Icon
                        className="w-6 h-6 min-[2500px]:w-9 min-[2500px]:h-9 min-[3800px]:w-12 min-[3800px]:h-12 text-[#0095EB] shrink-0"
                      />
                      <h4 className="text-[#181C1C] font-semibold leading-tight">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-[#111111] leading-snug">{item.subtitle}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Button text="Explore More" href="#products" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
