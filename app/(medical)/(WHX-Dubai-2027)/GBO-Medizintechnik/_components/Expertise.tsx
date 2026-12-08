"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Handshake } from "lucide-react";
import Typography from "./Typography";

const PortfolioChartIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 4V19H20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.5 14.5L11 10.5L14 13L18.5 7.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CosmeticsThumbsIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M2 10.5C2 9.67 2.67 9 3.5 9H6V20H3.5C2.67 20 2 19.33 2 18.5V10.5Z" />
    <path d="M8 9.2L11.6 3.5C12.1 2.7 13.3 2.8 13.7 3.6C14 4.2 14.1 5 13.9 5.7L13.1 8.5H19.2C20.5 8.5 21.5 9.7 21.2 11L19.7 18.1C19.4 19.2 18.4 20 17.3 20H8V9.2Z" />
  </svg>
);

const WorldwideIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="currentColor" />
    <path
      d="M9.5 6.5C11.2 6.5 12.2 7.8 11.7 9.4C11.3 10.6 9.9 11 9.2 12.1C8.5 13.2 9.5 14.8 8.3 15.8C7.1 16.8 5.2 15.5 5 13.5C4.8 11.5 6.2 6.5 9.5 6.5Z"
      fill="#EA8C2B"
    />
    <circle cx="16.2" cy="14.2" r="2.1" fill="#EA8C2B" />
  </svg>
);

const expertiseItems = [
  {
    title: "Portfolio",
    description:
      "We have continuously expanded our physical therapy product portfolio by incorporating innovative medical technologies, advanced treatment methods, and carefully developed solutions.",
    icon: PortfolioChartIcon,
    href: "#products",
  },
  {
    title: "OEM",
    description:
      "We have consistently developed and manufactured high-quality, innovative, and reliable products tailored to the specific needs of our OEM customers, supporting their requirements with our extensive technical expertise and manufacturing.",
    icon: Handshake,
    href: "#oem-solutions",
  },
  {
    title: "Cosmetics",
    description:
      "We have successfully expanded our presence in the cosmetic device market by introducing innovative solutions that combine advanced technology, quality, and our extensive medical expertise to meet evolving customer needs.",
    icon: CosmeticsThumbsIcon,
    href: "#products",
  },
  {
    title: "Worldwide",
    description:
      "We have built a strong global presence, providing innovative medical technology solutions and reliable products to healthcare professionals and partners in over 70 countries worldwide, backed by decades of industry experience.",
    icon: WorldwideIcon,
    href: "#contact",
  },
];

/**
 * Expertise Section ("OUR EXPERTISE")
 *
 * - 1 column on mobile, 2 columns on tablet (768px-1035px), 4 columns on laptop/desktop (1036px+).
 * - Cards feature the orange circular icon badge, Read More CTA, and bottom-right orange wave accent.
 */
const Expertise = () => {
  return (
    <section
      id="expertise"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-14 min-[2500px]:gap-20">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center justify-center gap-3 min-[2500px]:gap-4">
            <span className="w-6 min-[2500px]:w-9 min-[3800px]:w-12 h-[2px] min-[2500px]:h-[3px] bg-[var(--color-primary)] rounded-full" />
            <Typography variant="h4" color="primary" className="uppercase tracking-wide !font-bold">
              OUR EXPERTISE
            </Typography>
            <span className="w-6 min-[2500px]:w-9 min-[3800px]:w-12 h-[2px] min-[2500px]:h-[3px] bg-[var(--color-primary)] rounded-full" />
          </div>

          <Typography variant="h2" color="dark">
            Your Trusted Partner in{" "}
            <span className="text-[var(--color-primary)] !text-[length:inherit] !font-bold">
              Medical Technology
            </span>
          </Typography>

          <Typography variant="p" color="body">
            GBO combines expertise and innovation to deliver high-quality
            medical solutions. With an expanding therapy portfolio, reliable OEM
            partnerships, cosmetic device solutions, and a presence in over 70
            countries, we serve customers worldwide.
          </Typography>
        </div>

        {/* 4-Column Cards Grid (2 cols on tablet up to 1035px, 4 cols at 1036px+) */}
        <div
          className="grid grid-cols-1 md:max-[1035px]:grid-cols-2 min-[1036px]:grid-cols-4 gap-6 xl:gap-8 min-[2500px]:gap-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {expertiseItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="relative bg-white rounded-[20px] min-[2500px]:rounded-[28px] border-2 border-transparent hover:border-[#EA8C2B] shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-all duration-300 p-6 sm:p-7 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col justify-between gap-6 overflow-hidden group"
              >
                <div className="flex flex-col gap-5 min-[2500px]:gap-7 relative z-10">
                  {/* Icon Badge + Title */}
                  <div className="flex items-center gap-4 min-[2500px]:gap-6">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 min-[2500px]:w-22 min-[2500px]:h-22 min-[3800px]:w-28 min-[3800px]:h-28 rounded-full bg-[#EA8C2B] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-14 min-[3800px]:h-14" />
                    </div>
                    <h3 className="text-[#333333]">{item.title}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-[#4A4A4A]">{item.description}</p>
                </div>

                {/* Read More Link */}
                <div className="relative z-10 pt-2">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 min-[2500px]:gap-3 min-[3800px]:gap-4 text-[#EA8C2B] hover:text-[#D47818] button !font-bold group/link transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight
                      className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 group-hover/link:translate-x-1.5 transition-transform duration-300"
                      strokeWidth={2}
                    />
                  </Link>
                </div>

                {/* Bottom-Right Decorative Orange Wave */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 150 124"
                  fill="none"
                  className="pointer-events-none absolute -bottom-1 -right-1 w-28 h-24 sm:w-32 sm:h-28 min-[2500px]:w-44 min-[2500px]:h-36 min-[3800px]:w-56 min-[3800px]:h-48 text-[#EA8C2B] transition-transform duration-500 ease-out group-hover:scale-110 origin-bottom-right"
                >
                  <path
                    d="M150 0C138 35 112 52 72 62C38 70 14 90 0 124H150V0Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
