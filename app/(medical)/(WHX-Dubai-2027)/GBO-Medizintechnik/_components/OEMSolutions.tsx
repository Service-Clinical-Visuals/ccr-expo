"use client";

import React from "react";
import { Stethoscope } from "lucide-react";
import Typography from "./Typography";
import Button from "./Button";

const DualGearsIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="currentColor" className={className} aria-hidden="true">
    {/* Large main gear */}
    <path d="M21 12.5L23.2 14.6C24.1 14.3 25 14.2 26 14.2L27.6 11.6L30.8 12.9L30.2 15.9C31 16.4 31.7 17.1 32.3 17.8L35.3 17.2L36.6 20.4L34 22C34.1 22.9 34.1 23.9 33.9 24.8L36 27L33.8 29.7L31.1 28.4C30.4 29.1 29.6 29.6 28.7 30L29.1 33L25.7 33.8L24.5 31C23.5 31 22.6 30.8 21.7 30.5L19.5 32.6L16.8 30.4L18.2 27.8C17.5 27.1 17 26.2 16.6 25.3L13.6 25.7L12.8 22.3L15.5 21C15.5 20 15.7 19.1 16 18.2L13.9 16L16.1 13.3L18.8 14.7C19.5 14 20.2 13.1 21 12.5ZM24.5 19.2C22.4 19.2 20.7 20.9 20.7 23C20.7 25.1 22.4 26.8 24.5 26.8C26.6 26.8 28.3 25.1 28.3 23C28.3 20.9 26.6 19.2 24.5 19.2Z" />
    {/* Smaller top-right gear */}
    <path d="M35.5 5.5L36.7 6.8L38.3 6.2L39.4 7.8L38.3 9.2L39.1 10.7L40.8 11L40.6 12.9L38.9 13.2L38.2 14.6L39.2 16L37.8 17.2L36.3 16.3L34.9 16.8L34.5 18.5L32.6 18.4L32.4 16.7L31.1 16L29.6 16.9L28.5 15.4L29.5 14L29 12.5L27.3 12.1L27.5 10.2L29.2 10L29.9 8.6L28.9 7.2L30.4 6L31.8 6.9L33.3 6.4L33.7 4.7L35.5 5.5ZM34.1 9.6C32.9 9.6 32 10.5 32 11.7C32 12.9 32.9 13.8 34.1 13.8C35.3 13.8 36.2 12.9 36.2 11.7C36.2 10.5 35.3 9.6 34.1 9.6Z" />
  </svg>
);

const DocumentGearIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="currentColor" className={className} aria-hidden="true">
    {/* Document with folded corner */}
    <path d="M13 8C11.3 8 10 9.3 10 11V37C10 38.7 11.3 40 13 40H26.5C25.2 38.2 24.4 36 24.4 33.5C24.4 27.7 29.1 23 34.9 23C35.6 23 36.3 23.1 37 23.2V17L28 8H13ZM27 10.5L34.5 18H27V10.5Z" />
    {/* Gear badge in bottom-right */}
    <path d="M35.5 25.5L36.9 27.1L39 26.5L40 28.4L38.6 30L39.2 32L41.2 32.6L40.7 34.7L38.7 35L38 36.9L39.2 38.5L37.5 39.9L35.8 38.7L34 39.2L33.4 41.2L31.3 40.9L31.1 38.9L29.3 38L27.7 39.1L26.3 37.4L27.5 35.8L27 33.9L25 33.4L25.4 31.3L27.4 31.1L28.2 29.3L27.1 27.7L28.8 26.3L30.4 27.4L32.3 26.9L32.9 24.9L35.5 25.5ZM33.2 30.8C31.7 30.8 30.5 32 30.5 33.5C30.5 35 31.7 36.2 33.2 36.2C34.7 36.2 35.9 35 35.9 33.5C35.9 32 34.7 30.8 33.2 30.8Z" />
  </svg>
);

const oemCapabilities = [
  {
    code: "01.",
    title: "OEM Product Solutions",
    description:
      "Customized versions of GBO devices and components, built around specialized product requirements.",
    icon: DualGearsIcon,
  },
  {
    code: "02.",
    title: "Medical Device Development",
    description:
      "Developing innovative medical products with tailored designs, interfaces, and treatment technologies.",
    icon: Stethoscope,
  },
  {
    code: "03.",
    title: "Customized Product Adaptation",
    description:
      "Adapting existing devices to meet specific customer needs, including product design and technical requirements.",
    icon: DocumentGearIcon,
  },
];

/**
 * OEMSolutions Section ("OEM SOLUTIONS")
 *
 * - Two-column layout starting at `min-[1036px]:`.
 * - Interactive 01/02/03 cards transition smoothly to `#EA8C2B` orange fill on hover matching Figma variants.
 */
const OEMSolutions = () => {
  return (
    <section
      id="oem-solutions"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1036px]:flex-row items-center gap-10 xl:gap-14 min-[2500px]:gap-20">
          {/* Left Column: Image with Orange Accent Backdrop (appears second on mobile/tablet, first on desktop) */}
          <div
            className="w-full min-[1036px]:w-[48%] relative py-5 pl-5 sm:py-8 sm:pl-10 min-[2500px]:py-12 min-[2500px]:pl-16 order-2 min-[1036px]:order-1"
            data-aos="fade-right"
          >
            {/* Orange Left Accent Block */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-[26%] bg-[#EA8C2B] rounded-[20px] min-[2500px]:rounded-[30px]"
            />

            {/* Foreground Product/Chair Image */}
            <div className="relative z-10 w-full aspect-[756/621] rounded-[20px] min-[2500px]:rounded-[30px] overflow-hidden shadow-lg bg-white group">
              <img
                src="/medical/GBO%20Medizintechnik/soln.webp"
                alt="GBO Medizintechnik customized OEM pelvic therapy chair"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column: OEM Solutions Copy & 01/02/03 Cards (appears first on mobile/tablet, second on desktop) */}
          <div
            className="w-full min-[1036px]:w-[52%] flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10 order-1 min-[1036px]:order-2"
            data-aos="fade-left"
          >
            <div className="inline-flex items-center gap-3 min-[2500px]:gap-4">
              <Typography variant="h4" color="primary" className="uppercase tracking-wide !font-bold">
                OEM SOLUTIONS
              </Typography>
              <span className="w-6 min-[2500px]:w-9 min-[3800px]:w-12 h-[2px] min-[2500px]:h-[3px] bg-[var(--color-primary)] rounded-full" />
            </div>

            <Typography variant="h2" color="dark">
              Decades of Expertise in{" "}
              <span className="text-[var(--color-primary)] !text-[length:inherit] !font-bold">
                Customized Medical Technology
              </span>
            </Typography>

            <Typography variant="p" color="body">
              With decades of OEM experience and a strong medical technology
              background, GBO develops and manufactures specialized products
              tailored to customer requirements. From customized devices to
              complete product development, we provide reliable expertise and
              technical solutions.
            </Typography>

            {/* 01 / 02 / 03 Capability Cards */}
            <div className="flex flex-col gap-4 min-[2500px]:gap-6 pt-1">
              {oemCapabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.code}
                    className="group relative bg-white rounded-[20px] min-[2500px]:rounded-[28px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-4 sm:p-5 min-[2500px]:p-7 min-[3800px]:p-10 flex items-center gap-4 sm:gap-6 min-[2500px]:gap-8 overflow-hidden cursor-default"
                  >
                    {/* Animated Orange Fill on Hover (no left strip in default state) */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#EA8C2B] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out rounded-[20px] min-[2500px]:rounded-[28px]"
                    />

                    {/* Icon */}
                    <div className="relative z-10 shrink-0 flex items-center justify-center">
                      <Icon className="w-9 h-9 sm:w-11 sm:h-11 min-[2500px]:w-16 min-[2500px]:h-16 min-[3800px]:w-22 min-[3800px]:h-22 text-[#EA8C2B] group-hover:text-white transition-colors duration-300" />
                    </div>

                    {/* Text */}
                    <p className="relative z-10 text-[#4A4A4A] group-hover:text-white transition-colors duration-300">
                      <strong className="font-semibold text-[#333333] group-hover:text-white transition-colors duration-300">
                        {item.code} {item.title}
                      </strong>{" "}
                      - {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button
                text="Explore More"
                href="#contact"
                variant="primary"
                showIcon={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OEMSolutions;
