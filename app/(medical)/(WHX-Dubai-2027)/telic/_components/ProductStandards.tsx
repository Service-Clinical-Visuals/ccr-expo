"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import SectionHeader from "./SectionHeader";
import Typography from "./Typography";
import Button from "./Button";

export default function ProductStandards() {
  return (
    <section
      id="product-standards"
      className="w-full py-16 xl:py-24 2k:py-32 4k:py-44 bg-[#F4F4F4] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1301px]:flex-row items-center gap-10 min-[1301px]:gap-12 xl:gap-16 2k:gap-24 4k:gap-32">
          {/* Left Column: Text & CTA */}
          <div
            className="w-full min-[1301px]:w-[38%] flex flex-col gap-5 2k:gap-8 4k:gap-12"
            data-aos="fade-right"
          >
            <SectionHeader
              eyebrow="PRODUCT STANDARDS"
              title="Sterile Quality. Trusted Standards."
              align="left"
            />

            <div className="space-y-4 2k:space-y-7 4k:space-y-9">
              <Typography variant="p" color="muted" className="leading-relaxed">
                The Blayco MB100 is classified as a Class IIb medical device and
                supplied in a sterile condition for single-use applications. Its
                latex-free composition provides information about its material
                properties and intended use. Each unit is individually packaged
                to maintain its sterile condition until ready for use,
                supporting proper handling and storage within clinical settings.
              </Typography>

              <Typography variant="p" color="muted" className="leading-relaxed">
                For convenient storage and distribution, the Blayco MB100 is
                individually packed in sterile pouches, with 50 units supplied
                in each box. This packaging configuration allows healthcare
                facilities to maintain an organized product supply while
                ensuring that each unit remains individually protected during
                storage, handling, and routine clinical use.
              </Typography>
            </div>

            <div className="pt-2 2k:pt-4 4k:pt-6">
              <Button text="Explore More" href="#latest-updates" />
            </div>
          </div>

          {/* Right Column: Video 02 */}
          <div className="w-full min-[1301px]:w-[62%]" data-aos="fade-left">
            <div className="relative w-full aspect-video rounded-[6px] 2k:rounded-[12px] 4k:rounded-[18px] overflow-hidden">
              <DynamicVideoPlayer
                type="short-2"
                className="w-full h-full aspect-video object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
