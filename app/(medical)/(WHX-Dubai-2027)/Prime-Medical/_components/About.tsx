"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";
import { Check } from "lucide-react";

/**
 * About Section - Prime Medical Solutions
 *
 * 1. Centered Section Header constrained to `xl:max-w-[70%]` for optimal line measure.
 * 2. Two-Column Split (`flex-col min-[1036px]:flex-row`):
 *    - Tablet (`768px–1035px`) stacks cleanly; desktop layout begins at `1036px`.
 *    - Left: Rounded facility image (`about.webp`) with hover zoom.
 *    - Right: "STOP The Pressure!" copy, checkmark highlight, and primary CTA button.
 */
const About = () => {
  return (
    <section id="about" className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden">
      <div className="custom-container flex flex-col items-center">
        {/* Section Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 sm:space-y-4"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="capitalize">
            About Our Prime Medical Solutions
          </Typography>

          <Typography variant="p" color="muted">
            At Prime Medical Solutions, we believe that geographic borders and financial barriers should never dictate the quality of healthcare a person receives. As a premier medical travel facilitator, we specialize in connecting international patients with India’s most elite, JCI-accredited medical institutions, offering premium clinical outcomes at 50-70% less than Western costs.
          </Typography>
        </div>

        {/* Two-Column Split (stacked up to 1299px, side-by-side from 1300px) */}
        <div className="w-full mt-10 sm:mt-14 min-[2500px]:mt-20 flex flex-col min-[1300px]:flex-row items-center gap-8 min-[1300px]:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
          {/* Left: Facility Image */}
          <div className="w-full min-[1300px]:w-[56%]" data-aos="fade-right">
            <div className="relative w-full aspect-[16/9] min-[1300px]:aspect-[963/519] rounded-[24px] sm:rounded-[30px] min-[3800px]:rounded-[50px] overflow-hidden shadow-md border border-gray-200/80 group cursor-pointer">
              <img
                src="/medical/Prime Medical/about.webp"
                alt="Prime Medical Solutions Facility"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right: Content */}
          <div
            className="w-full min-[1300px]:w-[44%] flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <Typography
              variant="h3"
              color="dark"
              className="text-[1.25rem] sm:text-[1.375rem] min-[1300px]:text-[1.5rem] min-[2500px]:text-[2.25rem] min-[3800px]:text-[3rem] capitalize"
            >
              STOP The Pressure!
            </Typography>

            <Typography variant="p" color="muted">
              PRIME Medical Solutions brings several decades of experience and extensive research to the fight against pressure ulcer prevention and treatment. The cost of pressure ulcers is extremely high, both in terms of suffering caused for the patient and in terms of financial burden on society. Prevention of pressure ulcers is important from the perspective of the patient, the healthcare provider and society.
            </Typography>

            <Typography variant="p" color="muted">
              Together with our distributors and importers, we equip healthcare environments with high-quality products. We develop leading and innovative medical devices that improve users&apos; lives and increase their comfort experience. This mission allows us to lead the way in a world where high-quality care with quality of life is the most important.
            </Typography>

            {/* Checkmark Highlight */}
            <div className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 pt-1">
              <div className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 rounded-full bg-[#017582] flex items-center justify-center shrink-0 mt-1 text-white shadow-sm">
                <Check
                  className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7"
                  strokeWidth={3}
                />
              </div>
              <Typography variant="p" color="muted">
                Pressure Ulcer Prevention: Combining decades of experience and research to develop effective solutions for pressure ulcer prevention and treatment.
              </Typography>
            </div>

            <div className="pt-2 min-[2500px]:pt-4 min-[3800px]:pt-6">
              <Button
                text="Learn More About Us"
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
