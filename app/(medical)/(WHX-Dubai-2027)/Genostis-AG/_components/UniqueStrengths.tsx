"use client";

import React from "react";
import { Check } from "lucide-react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

const strengthFeatures = [
  {
    title: "Swiss Manufacturing Excellence",
    description:
      "Developed with a strong focus on precision, quality, and advanced engineering standards.",
  },
  {
    title: "Clinical Versatility",
    description:
      "Comprehensive implant solutions designed to address diverse orthopaedic procedures and treatment needs.",
  },
  {
    title: "Cost-Effective Accessibility",
    description:
      "Delivering reliable implant technology while supporting greater affordability for healthcare providers.",
  },
];

/**
 * UniqueStrengths Section ("Our Unique Strengths & Advantages")
 *
 * Full-width slate-blue (#688391) background with 16:9 `aspect-video`
 * `DynamicVideoPlayer type="short-2"` on the left and white checklist on the right.
 */
const UniqueStrengths = () => {
  return (
    <section
      id="strengths"
      className="w-full py-14 sm:py-16 xl:py-20 min-[2500px]:py-28 min-[3800px]:py-36 bg-[#688391] overflow-hidden text-white"
    >
      <div className="custom-container">
        <div className="flex flex-col-reverse min-[1300px]:flex-row items-center gap-8 lg:gap-10 xl:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
          {/* Left Column (~64% on desktop): 16:9 Video Player */}
          <div
            className="w-full min-[1300px]:w-[64%]"
            data-aos="fade-right"
          >
            <div className="w-full aspect-video relative overflow-hidden rounded-[20px] min-[2500px]:rounded-[30px] min-[3800px]:rounded-[40px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] bg-[#1E272B]">
              <DynamicVideoPlayer
                type="short-2"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column (~36% on desktop): Strengths Copy & Checklist */}
          <div
            className="w-full min-[1300px]:w-[36%] flex flex-col gap-5 sm:gap-6 min-[2500px]:gap-8 min-[3800px]:gap-12"
            data-aos="fade-left"
          >
            <div className="space-y-3 sm:space-y-4">
              <Typography variant="h2" color="white" className="capitalize">
                Our Unique Strengths &amp; Advantages
              </Typography>
              <div className="w-full h-px bg-white/25" />
            </div>

            <Typography variant="p" color="white" className="text-white/95 leading-[1.5]">
              Genostis brings together Swiss precision engineering, established
              implant technology, and cost-effective solutions to make
              high-quality orthopaedic implants more accessible worldwide.
            </Typography>

            <div className="flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-9">
              {strengthFeatures.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7"
                >
                  <div className="w-5 h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5 min-[2500px]:mt-1 text-[#688391] shadow-sm">
                    <Check
                      className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7"
                      strokeWidth={3}
                    />
                  </div>
                  <p className="leading-[1.5] text-white/95">
                    <strong className="font-semibold text-white">
                      {item.title}
                    </strong>{" "}
                    – {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-white/25" />

            <Typography variant="p" color="white" className="text-white/95 leading-[1.5]">
              Our comprehensive portfolio supports a broad range of fracture
              treatments and elective bone procedures, giving surgeons reliable
              options that fit their clinical requirements.
            </Typography>

            <div className="pt-1">
              <Button
                text="Discover Our USP"
                href="#news"
                variant="white"
                showIcon={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UniqueStrengths;
