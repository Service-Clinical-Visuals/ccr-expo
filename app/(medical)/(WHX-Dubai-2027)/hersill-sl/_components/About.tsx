"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";
import { Check } from "lucide-react";

const values = [
  {
    title: "Responsibility:",
    description:
      "We meet commitments and develop the skills to achieve our goals consistently with integrity and accountability.",
  },
  {
    title: "Eagerness:",
    description:
      "We actively contribute to a shared vision through dedication, teamwork, and continuous professional growth.",
  },
  {
    title: "Excellence:",
    description:
      "We pursue continuous improvement through quality, innovation, and professional commitment to delivering outstanding results.",
  },
];

/**
 * About / Explore Our Company Section
 */
const About = () => {
  return (
    <section id="company" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col">
        {/* Top Split Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-end justify-between gap-6 pb-6 border-b border-black/25"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full min-[1036px]:max-w-[48%]">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 min-[2500px]:px-6 min-[2500px]:py-2.5 min-[3800px]:px-8 min-[3800px]:py-3.5 rounded-full border border-[#18191A]/10">
              <span className="w-1.5 h-1.5 min-[2500px]:w-2.5 min-[2500px]:h-2.5 min-[3800px]:w-3.5 min-[3800px]:h-3.5 rounded-full bg-[#1976D2] shrink-0" />
              <span className="uppercase tracking-wide font-medium text-[#4A4A4A]">
                Explore Our Company
              </span>
            </div>

            <Typography variant="h2" color="dark" className="leading-[1.4]">
              Advancing Healthcare Through Reliable Medical Innovation
            </Typography>
          </div>

          <div className="w-full min-[1036px]:max-w-[42%] min-[1036px]:text-right">
            <Typography variant="p" color="muted" className="leading-relaxed">
              Established in 1973 by one of Spain&apos;s industry pioneers, Benjamín
              Herranz, HERSILL has extensive experience as a trusted
              manufacturer of high-quality medical equipment worldwide.
            </Typography>
          </div>
        </div>

        {/* Two-Column Content (tablet/stacked layout kept up to 1300px) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 min-[1301px]:grid-cols-12 gap-8 min-[1301px]:gap-10 items-center">
          {/* Left Image */}
          <div className="min-[1301px]:col-span-7" data-aos="fade-right">
            <div className="w-full aspect-[16/10] min-[1301px]:aspect-[963/442] rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] overflow-hidden border border-white/50 shadow-[0_3px_8px_rgba(0,0,0,0.24)] group cursor-pointer">
              <img
                src="/medical/hersill-sl/about.webp"
                alt="HERSILL headquarters building"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Description, Checklist & CTA */}
          <div
            className="min-[1301px]:col-span-5 flex flex-col gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
            data-aos="fade-left"
          >
            <Typography variant="p" color="muted" className="leading-relaxed">
              Our eagerness for technological innovation, continuous
              improvement, customer service, and the tireless work of many years,
              has allowed us to position ourselves solidly in the competitive and
              demanding world market of medical devices. We help to maintain in
              the long term the prestige and invaluable trust that health
              professionals place in our company.
            </Typography>

            <div className="flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9">
              {values.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <div className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 rounded-full bg-[#016EC4] flex items-center justify-center shrink-0 mt-0.5 min-[2500px]:mt-1 text-white shadow-sm">
                    <Check
                      className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7"
                      strokeWidth={3}
                    />
                  </div>
                  <p className="leading-relaxed text-[#4A4A4A]">
                    <strong className="font-semibold text-[#2A2A2A]">
                      {item.title}
                    </strong>{" "}
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <Button
                text="Learn More About Us"
                variant="secondary"
                href="#commitment"
                showIcon={true}
                className="!rounded-[30px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
