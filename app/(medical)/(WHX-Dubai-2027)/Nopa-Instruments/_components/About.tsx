"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

/**
 * About / Who We Are Section
 *
 * - Two-column layout: stacks on mobile & tablet (up to 1035px), side-by-side from 1036px.
 * - Left: Building image (`about.webp`) with rounded top-left corner and tilted red accent shape behind.
 * - Right: Red vertical bar + eyebrow + heading + two paragraphs + Learn More button.
 */
const About = () => {
  return (
    <section
      id="about"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse min-[1036px]:flex-row items-center gap-10 min-[1036px]:gap-12 xl:gap-16 min-[2500px]:gap-24">
          {/* Left Column (50%): Image + tilted red backdrop aligned inside custom-container */}
          <div
            className="w-full min-[1036px]:w-1/2 relative flex justify-end"
            data-aos="fade-right"
          >
            <div className="relative w-full">
              {/* Tilted Red Accent Shape aligned to left edge of custom-container */}
              <div
                aria-hidden="true"
                className="absolute left-[4%] top-[8%] w-[72%] h-[82%] bg-[#D20202] rounded-[48px] sm:rounded-[72px] min-[2500px]:rounded-[110px] [transform:matrix(0.98,-0.22,0.28,0.96,0,0)] blur-[4px] z-0 pointer-events-none"
              />

              {/* Main Building Photo */}
              <div className="relative z-10 w-[84%] ml-auto aspect-[68/60] rounded-tl-[110px] sm:rounded-tl-[150px] min-[2500px]:rounded-tl-[210px] min-[3800px]:rounded-tl-[280px] overflow-hidden shadow-lg bg-white">
                <img
                  src="/medical/Nopa Instruments/about.webp"
                  alt="Nopa Instruments headquarters in Tuttlingen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column (50%): Who We Are Copy */}
          <div
            className="w-full min-[1036px]:w-1/2 flex flex-col gap-5 min-[2500px]:gap-8"
            data-aos="fade-left"
          >
            {/* Accent Bar + Eyebrow + Heading */}
            <div className="flex items-stretch gap-4 sm:gap-5 min-[2500px]:gap-7">
              <div className="w-[6px] min-[2500px]:w-[9px] min-[3800px]:w-[12px] bg-[#D20202] shrink-0" />
              <div className="flex flex-col justify-center gap-2 min-[2500px]:gap-3">
                <Typography
                  variant="h4"
                  color="primary"
                  className="uppercase tracking-wide"
                >
                  who we are .
                </Typography>
                <Typography variant="h2" color="dark">
                  Tradition, Experience &amp; Innovation in Medical Technology
                </Typography>
              </div>
            </div>

            <Typography variant="p" color="muted">
              nopa instruments Medizintechnik GmbH was established in March 1982, in
              the World Centre of Medical Technology in Tuttlingen. As a family-operated
              company, the satisfaction of our partners and clients has been the daily
              incentive and the reason for our company&apos;s consistent success. Not
              only has the company grown throughout the years - the product portfolio
              also continues to expand. We now have a product portfolio containing over
              16,000 premium items. In addition to surgical, endoscopic, dental and
              veterinary instruments, it also includes equipment and sterilisation
              containers. During the last few years, special attention was given to the
              development and patenting of our sterilisation container, which is used by
              many satisfied customers worldwide.
            </Typography>

            <Typography variant="p" color="muted">
              Today, we are one of the Top 5 manufacturers and suppliers of surgical
              instruments and sterilisation containers in Tuttlingen, supplying clients
              from over 120 countries worldwide.
            </Typography>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button text="Learn More" href="#section-360" variant="primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
