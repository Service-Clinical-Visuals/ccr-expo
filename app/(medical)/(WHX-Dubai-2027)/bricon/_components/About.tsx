"use client";

import React from "react";
import { Check } from "lucide-react";
import Typography from "./Typography";
import Button from "./Button";

const aboutFeatures = [
  {
    title: "German Engineering Excellence",
    description:
      "Products developed and manufactured with German precision, quality and reliability at every stage.",
  },
  {
    title: "Extensive Industry Experience",
    description:
      "Over 30 years of expertise in developing and delivering advanced spinal implant solutions worldwide.",
  },
  {
    title: "Innovative Product Development",
    description:
      "Continuously expanding the product portfolio through innovation, research and strategic product development initiatives.",
  },
];

const About = () => {
  return (
    <section id="company" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col gap-12 sm:gap-16 min-[2500px]:gap-24 min-[3800px]:gap-32">
        {/* Row 1: Text Left + Image Right (stacked up to 1300px) */}
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-8 xl:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24 w-full">
          <div
            className="w-full min-[1301px]:w-[42%] flex flex-col gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8"
            data-aos="fade-right"
          >
            <Typography variant="h2" color="dark" className="tracking-tight">
              BRICON - German Medical Solutions
            </Typography>

            <Typography variant="p" color="muted" className="leading-relaxed">
              Bricon is a German medical technology company specialising in the development, manufacturing and global distribution of high-quality spinal implants. Founded in Switzerland in 1993, the company has built over three decades of expertise in delivering reliable orthopaedic solutions.
            </Typography>

            <Typography variant="p" color="muted" className="leading-relaxed">
              After relocating its headquarters to Germany, Bricon continued to strengthen its expertise and embrace the principles of German engineering. In 2014, the company became part of a global group of orthopaedic solution providers, expanding its international reach and strengthening its capabilities in the medical technology sector.
            </Typography>

            <Typography variant="p" color="muted" className="leading-relaxed">
              Driven by innovation, clinical excellence and a commitment to reliable quality, Bricon combines advanced product development with cost-effective solutions to support better surgical outcomes and improved patient care.
            </Typography>
          </div>

          <div className="w-full min-[1301px]:w-[58%]" data-aos="fade-left">
            <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] overflow-hidden border border-white/50 shadow-[0_3px_8px_rgba(0,0,0,0.24)] group cursor-pointer">
              <img
                src="/medical/bricon/about1.webp"
                alt="Bricon Headquarters Building"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Image Left + Checklist Right (stacked up to 1300px) */}
        <div className="flex flex-col-reverse min-[1301px]:flex-row items-center gap-8 xl:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24 w-full">
          <div className="w-full min-[1301px]:w-[58%]" data-aos="fade-right">
            <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[45px] min-[3800px]:rounded-[60px] overflow-hidden border border-white/50 shadow-[0_3px_8px_rgba(0,0,0,0.24)] group cursor-pointer">
              <img
                src="/medical/bricon/about2.webp"
                alt="Bricon Manufacturing Facility"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          <div
            className="w-full min-[1301px]:w-[42%] flex flex-col gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <Typography variant="p" color="muted" className="leading-relaxed">
              Bricon is committed to combining German manufacturing standards, advanced medical technology and clinical expertise to deliver dependable spinal implant solutions. By focusing on continuous improvement, product reliability and cost-efficiency, the company strives to create lasting value for surgeons, healthcare institutions and patients across the globe.
            </Typography>

            <div className="flex flex-col gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9">
              {aboutFeatures.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-14 min-[3800px]:h-14 rounded-full bg-[#841C66] flex items-center justify-center shrink-0 mt-0.5 min-[2500px]:mt-1 text-white shadow-sm">
                    <Check
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8"
                      strokeWidth={3}
                    />
                  </div>
                  <p className="leading-relaxed text-[#4A4A4A]">
                    <strong className="text-[#2A2A2A] font-semibold">
                      {item.title}
                    </strong>{" "}
                    - {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1 min-[2500px]:pt-3 min-[3800px]:pt-5">
              <Button text="Learn More About Us" href="#products" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
