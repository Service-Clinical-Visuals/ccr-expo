"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const About = () => {
  return (
    <section
      id="about-us"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="grid grid-cols-1 min-[1300px]:grid-cols-12 items-center gap-y-6 sm:gap-y-8 min-[1300px]:gap-x-12 xl:gap-x-16 min-[1300px]:gap-y-5 min-[2500px]:gap-x-24 min-[3800px]:gap-x-32">
          {/* Eyebrow + Heading: 1st on mobile/tablet (<1300px), top-right on desktop (>=1300px) */}
          <div
            className="order-1 min-[1300px]:col-start-7 min-[1300px]:col-span-6 min-[1300px]:row-start-1 min-[1300px]:self-end flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-8 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <div className="flex items-center gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7">
              <span className="w-[5px] sm:w-[6px] min-[2500px]:w-[8px] min-[3800px]:w-[11px] h-10 sm:h-12 min-[2500px]:h-16 min-[3800px]:h-22 bg-[#EA8C2B] rounded-[10px] shrink-0" />
              <Typography
                variant="h4"
                color="primary"
                className="uppercase tracking-wide !font-bold"
              >
                WHO WE ARE
              </Typography>
            </div>

            <Typography variant="h2" color="dark">
              Decades of Expertise. A Legacy of Medical Innovation
            </Typography>
          </div>

          {/* Image + Decorative Dot Grid: 2nd on mobile/tablet (<1300px), left column on desktop (>=1300px) */}
          <div
            className="order-2 min-[1300px]:col-start-1 min-[1300px]:col-span-6 min-[1300px]:row-start-1 min-[1300px]:row-span-2 relative w-full pt-6 pl-6 sm:pt-8 sm:pl-8 min-[2500px]:pt-12 min-[2500px]:pl-12 min-[3800px]:pt-16 min-[3800px]:pl-16"
            data-aos="fade-right"
          >
            {/* Decorative 11x11 Orange Dot Matrix */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 grid grid-cols-11 gap-3 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8 pointer-events-none z-0"
            >
              {Array.from({ length: 121 }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-[7px] md:h-[7px] min-[1280px]:w-2 min-[1280px]:h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-[#EA8C2B]"
                />
              ))}
            </div>

            <div className="relative z-10 w-full aspect-[4/3] rounded-[11px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[22px] border border-[#4B5563]/50 overflow-hidden shadow-md bg-white group">
              <img
                src="/medical/elcon/about.webp"
                alt="Precision surgical instrument craftsmanship at ELCON"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Paragraphs + CTA: 3rd on mobile/tablet (<1300px), bottom-right on desktop (>=1300px) */}
          <div
            className="order-3 min-[1300px]:col-start-7 min-[1300px]:col-span-6 min-[1300px]:row-start-2 min-[1300px]:self-start flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-8 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <Typography variant="p" color="muted">
              <strong className="font-bold text-[#333333]">Founded in 1977</strong> by HR Jakobi,
              ELCON Medical Instruments began as a vision shared with a group of medical technology
              experts. Alongside the growth of Tuttlingen&apos;s surgical instrument manufacturing
              industry, the company steadily expanded. In 2004, his son Thomas Jakobi took over
              the business, followed by the appointment of Holger Lücke as the second managing
              director in 2007. Today, ELCON is an established, future-oriented company in the
              Tuttlingen region, drawing on over 150 years of industry expertise and tradition.
            </Typography>

            <Typography variant="p" color="muted">
              Known globally as a centre for medical technology, Tuttlingen provides a strong
              foundation for ELCON&apos;s operations. The company distributes its surgical
              instruments worldwide through a carefully selected network of dealers. Building on
              forty years of experience in hospital project management, ELCON expanded its product
              range in 2007 to include endoscopy, covering arthroscopy, laparoscopy, urology and
              gynecology. This broad portfolio and independent approach benefit customers while
              strengthening ELCON&apos;s competitive position.
            </Typography>

            <div className="pt-2 min-[2500px]:pt-4 min-[3800px]:pt-6">
              <Button text="Know About Us" href="#quality-assurance" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
