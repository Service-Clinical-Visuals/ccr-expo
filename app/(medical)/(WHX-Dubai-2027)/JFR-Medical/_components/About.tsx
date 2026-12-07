"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full pt-24 pb-16 sm:pt-28 sm:pb-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      {/* Decorative Red Rings (Top-Left and Bottom-Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 sm:-left-20 sm:-top-20 xl:-left-24 xl:-top-28 min-[2500px]:-left-36 min-[2500px]:-top-40 min-[3800px]:-left-48 min-[3800px]:-top-52 w-32 h-32 sm:w-44 sm:h-44 xl:w-[279px] xl:h-[279px] min-[2500px]:w-[420px] min-[2500px]:h-[420px] min-[3800px]:w-[560px] min-[3800px]:h-[560px] rounded-full border-[10px] sm:border-[14px] xl:border-[18px] min-[2500px]:border-[26px] min-[3800px]:border-[36px] border-[#D82528]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-16 sm:-right-20 sm:-bottom-20 xl:-right-24 xl:-bottom-28 min-[2500px]:-right-36 min-[2500px]:-bottom-40 min-[3800px]:-right-48 min-[3800px]:-bottom-52 w-32 h-32 sm:w-44 sm:h-44 xl:w-[279px] xl:h-[279px] min-[2500px]:w-[420px] min-[2500px]:h-[420px] min-[3800px]:w-[560px] min-[3800px]:h-[560px] rounded-full border-[10px] sm:border-[14px] xl:border-[18px] min-[2500px]:border-[26px] min-[3800px]:border-[36px] border-[#D82528]"
      />

      <div className="custom-container relative z-10">
        <div className="flex flex-col xl:flex-row items-center gap-10 xl:gap-12 xl:gap-16">
          {/* Left Column: About Copy */}
          <div
            className="w-full xl:w-1/2 flex flex-col gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-right"
          >
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
                <span className="w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full bg-[#D82528] shrink-0" />
                <Typography variant="eyebrow" color="dark">
                  ABOUT JFR MEDICAL
                </Typography>
              </div>
              <Typography variant="h2" color="dark" className="leading-snug">
                Advancing Respiratory Care Through Innovation
              </Typography>
            </div>

            <div className="space-y-4 min-[2500px]:space-y-6 min-[3800px]:space-y-8 text-black/90 leading-relaxed">
              <Typography variant="p" color="secondary" className="leading-relaxed">
                Since 2014, JFR Medical Instruments GmbH has been dedicated to
                developing and manufacturing non-invasive homecare ventilation
                and respiratory therapy devices. Our products, proudly made in
                Germany, are designed to provide patients and healthcare
                professionals with straightforward, effective, and reliable
                solutions.
              </Typography>
              <Typography variant="p" color="secondary" className="leading-relaxed">
                We focus on delivering high-quality products and services for
                respiratory therapy, including thoughtful solutions for sleep
                therapy. Through continuous improvement, we ensure our devices
                are easy to use, meet stringent standards, and deliver the best
                possible outcomes.
              </Typography>
              <Typography variant="p" color="secondary" className="leading-relaxed">
                Based in Heikendorf, Germany, JFR Medical Instruments GmbH is
                certified in accordance with EN ISO 13485 and MDR, reflecting
                our unwavering commitment to quality and safety.
              </Typography>
              <Typography variant="p" color="secondary" className="leading-relaxed">
                At JFR Medical, our goal is simple yet meaningful: to help
                individuals and their families breathe easier and live better.
                We are honored to contribute to improving lives through our
                work.
              </Typography>
            </div>

            <div className="pt-2">
              <Button text="Learn More" href="#products" variant="primary" />
            </div>
          </div>

          {/* Right Column: Wireframe Lungs Illustration */}
          <div
            className="w-full xl:w-1/2 flex items-center justify-center"
            data-aos="fade-left"
          >
            <div className="w-full max-w-[540px] xl:max-w-full flex items-center justify-center">
              <img
                src="/medical/JFR-Medical/about.webp"
                alt="Respiratory anatomy illustration"
                className="w-full h-auto max-h-[620px] min-[2500px]:max-h-[900px] min-[3800px]:max-h-[1200px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
