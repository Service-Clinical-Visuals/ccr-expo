"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";

const certifications = [
  {
    code: "UNI EN ISO 9001:2015",
    title: "Quality Management",
    description:
      "Continuous process auditing across supplier qualification, assembly, and hospital logistics.",
  },
  {
    code: "UNI EN ISO 13485:2016",
    title: "Medical Device Standard",
    description:
      "Dedicated regulatory compliance for electro- medical equipment and sterile surgical instruments.",
  },
  {
    code: "EU MDR · SOCIAL RESPONSIBILITY",
    title: "Clinical Safety & Ethics",
    description:
      "Full CE Medical Device Regulation alignment paired with responsible European manufacturing.",
  },
];

const Certifications = () => {
  return (
    <section id="quality" className="w-full py-16 xl:py-24 min-[2500px]:py-32 bg-white overflow-hidden">
      <div className="custom-container flex flex-col gap-8 sm:gap-10 min-[2500px]:gap-14">
        {/* Header Row */}
        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-2 w-full max-w-full xl:max-w-[70%]">
            <p className="text-[#177564] font-semibold uppercase tracking-wide">
              CERTIFIED QUALITY SYSTEM
            </p>
            <Typography variant="h2" color="black" className="leading-[1.35]">
              Our Quality &amp; International Certifications
            </Typography>
            <Typography variant="p" color="dark" className="leading-[1.75] pt-1">
              Every Fazzini product is backed by audited quality management systems and full European medical device traceability.
            </Typography>
          </div>

          <div className="shrink-0 self-start lg:self-center">
            <Link
              href="#quality"
              className="button btn-sweep inline-flex items-center justify-center bg-[#177564] text-white px-6 py-2.5 min-[2500px]:px-9 min-[2500px]:py-4 min-[3800px]:px-14 min-[3800px]:py-6 rounded-[5px] min-[2500px]:rounded-[8px] min-[3800px]:rounded-[12px] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-xs hover:shadow-md"
            >
              Download ISO Certificates
            </Link>
          </div>
        </div>

        {/* 3 Certification Cards (2-col with centered odd card on Tablet up to 1035px, 3-col from 1036px+) */}
        <div
          className="flex flex-wrap justify-center gap-6 min-[2500px]:gap-8 min-[3800px]:gap-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {certifications.map((cert) => (
            <div
              key={cert.code}
              className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] min-[2500px]:w-[calc(33.333%-1.334rem)] min-[3800px]:w-[calc(33.333%-2rem)] bg-white border border-[#BEC9C5] rounded-[10px] min-[2500px]:rounded-[14px] p-6 sm:p-7 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col gap-2 min-[2500px]:gap-4 hover:border-[#177564] transition-colors"
            >
              <span className="text-[#565D7F] font-medium tracking-[0.2px] uppercase">
                {cert.code}
              </span>
              <Typography variant="h3" color="secondary" className="!font-semibold leading-snug">
                {cert.title}
              </Typography>
              <Typography variant="p" color="dark" className="leading-[1.5] pt-1">
                {cert.description}
              </Typography>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
