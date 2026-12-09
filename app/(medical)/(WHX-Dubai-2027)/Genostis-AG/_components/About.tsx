"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

/**
 * About Section ("Genostis: Cut Costs. Keep Confidence.")
 *
 * Staggered two-column layout on desktop (1036px+), stacking cleanly on
 * mobile and tablet (up to 1035px).
 */
const About = () => {
  return (
    <section
      id="about-us"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1036px]:flex-row items-stretch gap-8 lg:gap-10 xl:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
          {/* Left Column (~41% on desktop): Intro Copy + HQ Image */}
          <div
            className="w-full min-[1036px]:w-[41%] flex flex-col justify-between gap-6 sm:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16"
            data-aos="fade-right"
          >
            <div className="space-y-3 sm:space-y-4 min-[2500px]:space-y-6">
              <Typography variant="h2" color="dark" className="capitalize">
                Genostis: Cut Costs. Keep Confidence.
              </Typography>
              <Typography variant="p" color="muted" className="leading-[1.5]">
                At Genostis, we believe that precision-made internal fixation
                implants shouldn&apos;t come at a premium price. Inspired by the
                generic model in the pharmaceutical industry, our business model
                is built around a trusted, cost-efficient generic bone implant
                system, 100% made in Switzerland and aligned with the AO
                Principles of Fracture Management. Our implants are manufactured
                using advanced automation and digitalised processes, enabling
                consistent quality, high availability, and significant cost
                savings.
              </Typography>
            </div>

            <div className="w-full aspect-[677/503] rounded-[24px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] overflow-hidden border border-black/24 shadow-sm group cursor-pointer">
              <img
                src="/medical/Genostis AG/about2.webp"
                alt="Genostis AG Headquarters in Switzerland"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column (~59% on desktop): Production Image + Supporting Copy + CTA */}
          <div
            className="w-full min-[1036px]:w-[59%] flex flex-col justify-between gap-6 sm:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16"
            data-aos="fade-left"
          >
            <div className="w-full aspect-[963/503] rounded-[24px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] overflow-hidden border border-black/24 shadow-sm group cursor-pointer">
              <img
                src="/medical/Genostis AG/about1.webp"
                alt="Genostis automated Swiss manufacturing facility"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="space-y-5 sm:space-y-6 min-[2500px]:space-y-9 min-[3800px]:space-y-12">
              <Typography variant="p" color="muted" className="leading-[1.5]">
                These savings are passed on directly to hospitals, helping them
                remain financially sound without ever compromising patient
                safety or surgical outcomes. Surgeons can continue to operate
                exactly as they always have: our system integrates seamlessly
                into existing workflows, ensuring a smooth transition without
                the need for retraining or change in practice. With Genostis,
                hospitals gain a reliable partner to reduce implant costs while
                maintaining full clinical confidence, in the OR and beyond.
              </Typography>

              <div>
                <Button
                  text="Learn More About Us"
                  href="#facts"
                  variant="primary"
                  showIcon={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
