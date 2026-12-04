"use client";

import React from "react";
import Typography from "./Typography";

const standardsList = [
  {
    eyebrow: "MDR 2017/745",
    title: "Class I Compliant",
    description:
      "Full EU Medical Device Regulation UDI traceability on every blade.",
  },
  {
    eyebrow: "4,000+ CYCLES",
    title: "Autoclave Tested",
    description:
      "Validated at 134 °C for 5 minutes without lumen degradation.",
  },
  {
    eyebrow: "DIN EN ISO 13485",
    title: "Quality Audited",
    description:
      "Certified quality management across Asperg manufacturing lines.",
  },
  {
    eyebrow: "ISO 7376 GREEN",
    title: "Universal Fit",
    description:
      "Interchangeable across Macintosh, Miller, and Flex-Tip blades.",
  },
];

/**
 * KaWe Regulatory & Engineering Standards Section
 *
 * - Split header row + 4-column compliance grid (2-col on tablet up to 1035px, 4-col at >= 1036px).
 */
const Standards = () => {
  return (
    <section id="standards" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Split Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full max-w-full xl:max-w-[60%]">
            <Typography variant="eyebrow" color="accent">
              REGULATORY &amp; ENGINEERING STANDARDS
            </Typography>
            <Typography variant="h2" color="dark" className="leading-tight">
              Certified for Central Sterile Supply &amp; MDR 2017/745
            </Typography>
          </div>

          <Typography
            variant="p"
            color="dark"
            className="w-full min-[1036px]:max-w-[38%] leading-[1.75]"
          >
            Every reusable KaWe laryngoscope component is validated for automated
            washer-disinfectors and high-temperature steam sterilization.
          </Typography>
        </div>

        {/* 4-Column Standards Grid */}
        <div
          className="grid grid-cols-1 sm:max-[1035px]:grid-cols-2 min-[1036px]:grid-cols-4 gap-6 xl:gap-8 min-[2500px]:gap-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {standardsList.map((item) => (
            <div
              key={item.title}
              className="bg-[#F8F9FF] border border-[#BFC7D1] rounded-[10px] min-[2500px]:rounded-[14px] p-6 min-[2500px]:p-8 min-[3800px]:p-10 flex flex-col justify-between gap-4 min-[2500px]:gap-6"
            >
              <div className="space-y-1.5 min-[2500px]:space-y-2.5">
                <p className="text-[#005D90] font-medium tracking-wide uppercase">
                  {item.eyebrow}
                </p>
                <h3 className="text-[#0B1C30] font-semibold leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-[#111111] text-sm min-[2500px]:text-xl min-[3800px]:text-2xl leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Standards;
