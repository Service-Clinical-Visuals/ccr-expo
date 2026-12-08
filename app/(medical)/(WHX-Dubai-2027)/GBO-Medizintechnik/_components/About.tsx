"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const QualityBadgeIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Ribbon tails */}
    <path
      d="M22 41L18 58L26.5 53.5L32 58V43H22V41Z"
      fill="currentColor"
    />
    <path
      d="M42 41L46 58L37.5 53.5L32 58V43H42V41Z"
      fill="currentColor"
    />
    {/* Scalloped rosette seal */}
    <path
      d="M32 6C34.3 6 36.1 7.6 37.9 8.2C39.8 8.8 42.1 8.1 43.9 9.4C45.7 10.7 46.2 13 47.4 14.7C48.6 16.4 51 17.1 51.7 19.2C52.4 21.3 51.3 23.4 51.3 25.5C51.3 27.6 52.4 29.7 51.7 31.8C51 33.9 48.6 34.6 47.4 36.3C46.2 38 45.7 40.3 43.9 41.6C42.1 42.9 39.8 42.2 37.9 42.8C36.1 43.4 34.3 45 32 45C29.7 45 27.9 43.4 26.1 42.8C24.2 42.2 21.9 42.9 20.1 41.6C18.3 40.3 17.8 38 16.6 36.3C15.4 34.6 13 33.9 12.3 31.8C11.6 29.7 12.7 27.6 12.7 25.5C12.7 23.4 11.6 21.3 12.3 19.2C13 17.1 15.4 16.4 16.6 14.7C17.8 13 18.3 10.7 20.1 9.4C21.9 8.1 24.2 8.8 26.1 8.2C27.9 7.6 29.7 6 32 6Z"
      fill="currentColor"
    />
    {/* White checkmark cutout */}
    <path
      d="M24.5 25.8L29.5 30.8L39.8 20.5"
      stroke="white"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="group-hover:stroke-[#EA8C2B] transition-colors duration-300"
    />
  </svg>
);

/**
 * About Section ("WHO WE ARE")
 *
 * - Tablet layout (768px-1035px) stacks cleanly; desktop two-column split starts at `min-[1036px]:`.
 * - Includes the interactive Quality highlight card with orange hover transition matching Figma variants.
 */
const About = () => {
  return (
    <section
      id="about"
      className="relative w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      {/* Decorative gradient ring matching Figma Ellipse 2 (clipped at top-left behind image) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 475 475"
        fill="none"
        className="pointer-events-none absolute -left-20 sm:-left-24 min-[1036px]:-left-[110px] min-[2500px]:-left-[160px] min-[3800px]:-left-[220px] -top-20 sm:-top-24 min-[1036px]:-top-[140px] min-[2500px]:-top-[200px] min-[3800px]:-top-[270px] w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] min-[1036px]:w-[475px] min-[1036px]:h-[475px] min-[2500px]:w-[680px] min-[2500px]:h-[680px] min-[3800px]:w-[920px] min-[3800px]:h-[920px] z-0"
      >
        <defs>
          <linearGradient id="gboAboutRingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EA8C2B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#EA8C2B" stopOpacity="0.52" />
          </linearGradient>
        </defs>
        <circle
          cx="237.5"
          cy="237.5"
          r="202.5"
          stroke="url(#gboAboutRingGrad)"
          strokeWidth="70"
        />
      </svg>

      <div className="custom-container relative z-10">
        <div className="flex flex-col min-[1036px]:flex-row items-center gap-10 xl:gap-14 min-[2500px]:gap-20">
          {/* Left Column: Building Image (appears second on mobile/tablet, first on desktop) */}
          <div
            className="w-full min-[1036px]:w-[47%] shrink-0 order-2 min-[1036px]:order-1"
            data-aos="fade-right"
          >
            <div className="w-full aspect-[788/600] rounded-[11px] min-[2500px]:rounded-[20px] min-[3800px]:rounded-[28px] overflow-hidden shadow-md border border-gray-100 group">
              <img
                src="/medical/GBO%20Medizintechnik/about.webp"
                alt="GBO Medizintechnik headquarters building"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column: Who We Are Copy + Quality Card (appears first on mobile/tablet, second on desktop) */}
          <div
            className="w-full min-[1036px]:w-[53%] flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10 order-1 min-[1036px]:order-2"
            data-aos="fade-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3 min-[2500px]:gap-4">
              <Typography
                variant="h4"
                color="primary"
                className="uppercase tracking-wide !font-bold"
              >
                who we are
              </Typography>
              <span className="w-6 min-[2500px]:w-9 min-[3800px]:w-12 h-[2px] min-[2500px]:h-[3px] bg-[var(--color-primary)] rounded-full" />
            </div>

            {/* Heading */}
            <Typography variant="h2" color="dark">
              Tradition Meets Innovation in{" "}
              <span className="text-[var(--color-primary)] !text-[length:inherit] !font-bold">
                Medical Technology
              </span>
            </Typography>

            {/* Body Copy */}
            <Typography variant="p" color="body">
              We are one of the leading medical technology companies,
              specializing in high-quality medical devices for physical therapy.
              gbo Medizintechnik AG is a company that combines tradition with
              innovation. For over 25 years, we have been among the leading
              providers of medical technology for hospitals, doctors, and
              therapists across Germany, Europe, and worldwide. Our team at
              Rimbach, Hesse, works across development, production, customer
              service, and administration to deliver reliable medical technology
              solutions with a strong commitment to excellence.
            </Typography>

            {/* Quality Card (orange #EA8C2B sweeps across like a skeleton fill on hover) */}
            <div className="group relative overflow-hidden bg-white rounded-[10px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[22px] shadow-[0_7px_29px_rgba(100,100,111,0.2)] p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-12 flex items-center gap-4 sm:gap-6 min-[2500px]:gap-8 cursor-default mt-1">
              {/* Orange Skeleton Fill Sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#EA8C2B] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0"
              />
              {/* Skeleton Shimmer Highlight on Hover */}
              <span
                aria-hidden="true"
                className="gbo-hover-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
              />
              {/* Left Icon */}
              <div className="relative z-10 shrink-0 flex items-center justify-center">
                <QualityBadgeIcon className="w-12 h-12 sm:w-14 sm:h-14 min-[2500px]:w-20 min-[2500px]:h-20 min-[3800px]:w-28 min-[3800px]:h-28 text-[#EA8C2B] group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Vertical Divider */}
              <div className="relative z-10 w-px self-stretch bg-[#D9D9D9] group-hover:bg-white/35 transition-colors duration-300 shrink-0" />

              {/* Card Text */}
              <div className="relative z-10 flex flex-col gap-1">
                <h3 className="!font-[var(--font-dm-sans)] !font-bold text-[#333333] group-hover:text-white transition-colors duration-300">
                  Quality
                </h3>
                <p className="text-[#4A4A4A] group-hover:text-white/95 transition-colors duration-300">
                  Our products are always of superior quality and are
                  characterized by sensible functionality with well-thought-out
                  ergonomic operation and appealing design.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2 min-[2500px]:pt-4">
              <Button
                text="Learn More"
                href="#products"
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

export default About;
