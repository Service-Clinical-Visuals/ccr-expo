"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

interface JoinMovementProps {
  sectionRef?: React.RefObject<HTMLElement | null>;
  probeRef?: React.RefObject<HTMLImageElement | null>;
  probeFloatRef?: React.RefObject<HTMLDivElement | null>;
}

const JoinMovement = ({ sectionRef, probeRef, probeFloatRef }: JoinMovementProps) => {
  return (
    <section
      ref={sectionRef}
      id="join-movement"
      className="relative z-20 w-full bg-white rounded-t-[28px] sm:rounded-t-[36px] md:rounded-t-[48px] min-[1036px]:rounded-t-[64px] min-[2500px]:rounded-t-[84px] min-[3800px]:rounded-t-[110px] py-12 sm:py-16 md:py-20 min-[1036px]:py-28 xl:py-32 min-[2500px]:py-40 min-[3800px]:py-52"
    >
      <div className="grid grid-cols-1 min-[1036px]:grid-cols-2 items-center gap-8 md:gap-10 min-[1036px]:gap-12 xl:gap-14 min-[2500px]:gap-20 min-[3800px]:gap-28">
        {/* Left: Probe Image (50% on >=1036px) with 40% tucked off the left edge */}
        <div className="w-full overflow-visible">
          <div className="-translate-x-[25%] sm:-translate-x-[30%] min-[1036px]:-translate-x-[40%] w-[125%] sm:w-[135%] min-[1036px]:w-[166.67%]">
            <div ref={probeFloatRef} className="relative z-30 will-change-transform">
              <img
                ref={probeRef}
                src="/medical/vavehealth/join.webp"
                alt="Vave Universal Probe"
                className="w-full h-auto max-h-[240px] sm:max-h-[320px] md:max-h-[380px] min-[1036px]:max-h-[460px] xl:max-h-[540px] min-[2500px]:max-h-[760px] min-[3800px]:max-h-[1000px] object-contain object-left origin-center will-change-transform"
              />
            </div>
          </div>
        </div>

        {/* Right: Content (aligned with .custom-container on mobile/tablet, 50% on >=1036px) */}
        <div
          className="w-[90%] sm:w-[92%] md:w-[90%] mx-auto min-[1036px]:w-full min-[1036px]:mx-0 min-[1036px]:pl-0 min-[1036px]:pr-[10%] flex flex-col items-start gap-5 sm:gap-6 min-[2500px]:gap-10 min-[3800px]:gap-14"
          data-aos="fade-left"
        >
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] xl:text-[4rem] min-[1035px]:max-[1500px]:!text-[2.5rem] min-[2500px]:text-[5.5rem] min-[3800px]:text-[7.5rem] leading-[1.22] font-medium text-[#152F42]">
            <span className="text-[#00B8B9] text-3xl sm:text-4xl md:text-[2.75rem] xl:text-[4rem] min-[1035px]:max-[1500px]:!text-[2.5rem] min-[2500px]:text-[5.5rem] min-[3800px]:text-[7.5rem] font-medium">
              Join the
            </span>{" "}
            Gen Vave Movement
          </h2>

          <Typography
            variant="p"
            color="muted"
            className="font-medium leading-[1.56] w-full max-w-full"
          >
            Introducing the Vave Universal Probe — a single POCUS device that
            delivers high-resolution handheld ultrasound imaging across shallow
            to deep scans with a variety of presets.
          </Typography>

          <div className="flex flex-wrap items-center gap-4 min-[2500px]:gap-6 pt-1">
            <Button
              text="Become a Partner"
              href="#newsletter"
              variant="slate"
              className="rounded-[10px]"
            />
            <Button
              text="Buy Now"
              href="#newsletter"
              variant="outline"
              className="rounded-[10px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinMovement;
