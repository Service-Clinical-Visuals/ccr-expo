"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const ConcentricRings = ({ className = "" }: { className?: string }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none select-none relative w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] min-[2500px]:w-[380px] min-[2500px]:h-[380px] min-[3800px]:w-[520px] min-[3800px]:h-[520px] ${className}`}
  >
    <span className="absolute inset-0 rounded-full border min-[2500px]:border-[1.5px] min-[3800px]:border-2 border-[#EA8C2B]/55" />
    <span className="absolute inset-2 rounded-full border min-[2500px]:border-[1.5px] min-[3800px]:border-2 border-[#EA8C2B]/55 translate-x-1 -translate-y-1" />
    <span className="absolute inset-4 rounded-full border min-[2500px]:border-[1.5px] min-[3800px]:border-2 border-[#EA8C2B]/55 translate-x-2 -translate-y-1.5" />
    <span className="absolute inset-6 rounded-full border min-[2500px]:border-[1.5px] min-[3800px]:border-2 border-[#EA8C2B]/55 translate-x-3 -translate-y-2" />
  </div>
);

const ContactCTA = () => {
  return (
    <section
      id="contact-cta"
      className="relative w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      {/* Left Decorative Concentric Rings */}
      <div className="hidden md:block absolute -left-28 lg:-left-24 top-6 min-[2500px]:-left-36 min-[3800px]:-left-48 pointer-events-none">
        <ConcentricRings className="-rotate-[75deg]" />
      </div>

      {/* Right Decorative Concentric Rings */}
      <div className="hidden md:block absolute -right-28 lg:-right-20 -bottom-14 min-[2500px]:-right-32 min-[3800px]:-right-44 pointer-events-none">
        <ConcentricRings className="rotate-[45deg]" />
      </div>

      <div className="custom-container relative z-10 flex flex-col items-center">
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-4 sm:space-y-5 min-[2500px]:space-y-7"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center justify-center gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
            <span className="w-8 sm:w-9 min-[2500px]:w-14 min-[3800px]:w-20 h-[4px] sm:h-[5px] min-[2500px]:h-[7px] min-[3800px]:h-[10px] bg-[#EA8C2B] rounded-full shrink-0" />
            <Typography
              variant="h4"
              color="primary"
              className="uppercase tracking-wide !font-bold"
            >
              WE&apos;RE HERE TO HELP
            </Typography>
          </div>

          <Typography variant="h2" color="dark">
            Let&apos;s Talk About Your Needs
          </Typography>

          <Typography variant="p" color="muted" className="mx-auto">
            Any questions? Any requests? Or would you simply like to place an order? Our young,
            friendly team is always here for you. Here you&apos;ll find a voice you can trust and
            a listening ear for all your concerns regarding open and minimally invasive surgery from
            Elcon Medical Instruments.
          </Typography>

          <div className="pt-3 min-[2500px]:pt-6 min-[3800px]:pt-8">
            <Button text="Contact Us" href="#contact" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
