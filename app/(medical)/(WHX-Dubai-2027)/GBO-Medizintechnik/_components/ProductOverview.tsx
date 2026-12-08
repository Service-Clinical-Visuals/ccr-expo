"use client";

import React from "react";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

/**
 * ProductOverview Section ("PRODUCT OVERVIEW")
 *
 * - Light gray `#F5F5F5` section with `/medical/GBO%20Medizintechnik/bg2.webp`.
 * - Two-column layout starting at `min-[1036px]:` with `aspect-video` 16:9 video (`type="short-1"`).
 */
const ProductOverview = () => {
  return (
    <section
      id="product-overview"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-[#F5F5F5] bg-[url('/medical/GBO%20Medizintechnik/bg2.webp')] bg-cover bg-center bg-no-repeat overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1300px]:flex-row items-center gap-10 xl:gap-12 min-[2500px]:gap-18">
          {/* Left Column: Video 01 (16:9 aspect-video, appears second below 1300px) */}
          <div className="w-full min-[1300px]:w-[64%] order-2 min-[1300px]:order-1" data-aos="fade-right">
            <div className="w-full aspect-video relative overflow-hidden rounded-[20px] sm:rounded-[30px] min-[2500px]:rounded-[44px] min-[3800px]:rounded-[60px]">
              <DynamicVideoPlayer
                type="short-1"
                className="w-full h-full aspect-video object-contain"
              />
            </div>
          </div>

          {/* Right Column: Overview Copy (appears first below 1300px) */}
          <div
            className="w-full min-[1300px]:w-[36%] flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10 order-1 min-[1300px]:order-2"
            data-aos="fade-left"
          >
            <div className="inline-flex items-center gap-3 min-[2500px]:gap-4">
              <Typography variant="h4" color="primary" className="uppercase tracking-wide !font-bold">
                Product Overview
              </Typography>
              <span className="w-6 min-[2500px]:w-9 min-[3800px]:w-12 h-[2px] min-[2500px]:h-[3px] bg-[var(--color-primary)] rounded-full" />
            </div>

            <Typography variant="h2" color="dark">
              Advanced Ultrasound Therapy,{" "}
              <span className="text-[var(--color-primary)] !text-[length:inherit] !font-bold">
                Designed for Precision
              </span>
            </Typography>

            <Typography variant="p" color="body">
              The SONOSTAT® combines advanced ultrasound technology with
              intuitive operation, offering an efficient and user-friendly
              solution for professional ultrasound therapy. Its modern design
              and intelligent features make treatment selection and operation
              simple and convenient.
            </Typography>

            <Typography variant="p" color="body">
              With 1 MHz and 3 MHz frequencies, high-quality titanium treatment
              heads, and an easy-to-use 10.1-inch colour touchscreen, SONOSTAT®
              provides versatile treatment options.
            </Typography>

            <div className="flex items-start gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 pt-1">
              <span className="w-3 h-3 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-6 min-[3800px]:h-6 rounded-full border-[3px] min-[2500px]:border-[4px] border-[#EA8C2B] shrink-0 mt-2 min-[2500px]:mt-2.5" />
              <p className="text-[#4A4A4A]">
                <strong className="font-semibold text-[#333333]">
                  Advanced Ultrasound Technology
                </strong>{" "}
                – Offers 1 MHz and 3 MHz frequencies with high-quality titanium
                treatment heads for versatile ultrasound therapy.
              </p>
            </div>

            <div className="pt-2 min-[2500px]:pt-4">
              <Button
                text="Know More"
                href="#features-technology"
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

export default ProductOverview;
