"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function HeadlightDetail() {
  return (
    <section className="w-full bg-[var(--section-bg)] py-12 sm:py-16 lg:py-20 xl:py-[4.8vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[57.3%_1fr] gap-8 xl:gap-[2.1vw] items-center lg:max-2xl:items-stretch">
          <div
            className="relative w-full max-lg:aspect-video 2xl:aspect-[629/373] rounded-[16px] xl:rounded-[1.25vw] overflow-hidden"
            data-aos="fade-right"
          >
            <DynamicVideoPlayer type="short-1" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          <div data-aos="fade-left" data-aos-delay="150">
            <Eyebrow className="mb-3 xl:mb-[0.8vw]">Our Commitment to Excellence</Eyebrow>
            <h2 className="section-title font-head font-extrabold text-black mb-5 xl:mb-[1.6vw]">
              The Highest Criterion of Our Quality Policy is the Satisfaction of All Customers
            </h2>
            <div className="section-text font-body text-[var(--body)] sm:text-justify lg:text-left xl:text-justify flex flex-col gap-[0.8em] mb-6 xl:mb-[1.4vw]">
              <p>
                The REDA Wireless OT-LED Headlight is designed to support medical professionals with convenient,
                hands-free illumination. Its black headband design and integrated rechargeable power unit offer a
                practical lighting solution for diagnostic environments.
              </p>
              <p>
                The hands-free headlight design provides consistent illumination while keeping both hands free during
                examinations. Its wireless construction ensures greater flexibility and freedom of movement, while the
                integrated headband offers comfortable positioning. The fixed rechargeable power unit eliminates the
                need for continuous wired connections, supporting convenient and efficient clinical use.
              </p>
            </div>
            <Button href="#products">View Product Detail</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
