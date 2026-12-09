"use client";

import React from "react";
import Typography from "./Typography";
import Button from "./Button";

const CalendarBadgedIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="currentColor" className={className} aria-hidden="true">
    <circle cx="30" cy="7" r="4" />
    <path d="M23.5 7A6.5 6.5 0 0 0 29 13.4V29a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3V4.5a1.5 1.5 0 0 1 3 0V7h8V4.5a1.5 1.5 0 0 1 3 0V7h.5ZM9 15v3h3v-3H9Zm5.5 0v3h3v-3h-3Zm5.5 0v3h3v-3h-3ZM9 21v3h3v-3H9Zm5.5 0v3h3v-3h-3Zm5.5 0v3h3v-3h-3Z" />
  </svg>
);

const events = [
  {
    date: "16-19 NOVEMBER 2026",
    title: "Meet us at MEDICA!",
    description:
      "Our team will be on-site on Tuesday, November 17th. Contact your Area Sales Manager to arrange a meeting and discuss our surgical instruments or new projects. We look forward to seeing you!",
    image: "/medical/Nopa Instruments/n1.webp",
    alt: "Nopa Instruments at MEDICA 2026",
  },
  {
    date: "21–24 OCTOBER 2026",
    title: "A Successful WFHSS Congress in Belgrade!",
    description:
      "From 21–24 October, we showcased nopa BIOBARRIER, featuring an integrated Pasteur loop sterile barrier without filters or consumables.",
    image: "/medical/Nopa Instruments/n2.webp",
    alt: "Nopa Instruments at WFHSS Congress in Belgrade",
  },
];

/**
 * Exhibitions Section
 *
 * - Centered header with flanking red horizontal lines.
 * - 1-column on mobile/tablet (up to 1035px), 2-column grid from 1036px.
 * - Each card has a left image, right content (date + bold text + Read More link),
 *   and a red right-edge accent strip behind the white card.
 */
const Exhibitions = () => {
  return (
    <section
      id="exhibitions"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 min-[2500px]:gap-6">
            <span className="w-10 sm:w-[54px] min-[2500px]:w-20 h-[3px] min-[2500px]:h-[4px] bg-[#D20202]" />
            <Typography
              variant="h4"
              color="primary"
              className="uppercase tracking-wide"
            >
              EXHIBITIONS &amp; EVENTS
            </Typography>
            <span className="w-10 sm:w-[54px] min-[2500px]:w-20 h-[3px] min-[2500px]:h-[4px] bg-[#D20202]" />
          </div>

          <Typography variant="h2" color="dark">
            Meet Nopa Instruments at Global Trade Shows
          </Typography>

          <Typography variant="p" color="muted">
            Nopa Instruments combines decades of manufacturing expertise with a
            commitment to precision, quality, and innovation, delivering reliable
            surgical solutions to healthcare professionals worldwide.
          </Typography>
        </div>

        {/* Two Event Cards */}
        <div className="w-full grid grid-cols-1 min-[1036px]:grid-cols-2 gap-8 xl:gap-10 min-[2500px]:gap-14 mt-10 sm:mt-14 min-[2500px]:mt-20">
          {events.map((event, idx) => (
            <div
              key={idx}
              className="relative py-[3px] pl-[3px] pr-1.5 min-[2500px]:py-[5px] min-[2500px]:pl-[5px] min-[2500px]:pr-2.5 group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={idx * 120}
            >
              {/* Red Right-Edge Accent Strip (expands smoothly to full card border on hover) */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-[12%] group-hover:w-full bg-[#D20202] rounded-[10px] min-[2500px]:rounded-[16px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] transition-all duration-500 ease-out z-0"
              />

              {/* White Card */}
              <div className="relative z-10 h-full bg-white rounded-[10px] min-[2500px]:rounded-[16px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] overflow-hidden flex flex-col sm:flex-row">
                {/* Left Image */}
                <div className="w-full sm:w-[46%] aspect-[4/3] sm:aspect-auto shrink-0 overflow-hidden bg-gray-100">
                  <img
                    src={event.image}
                    alt={event.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Right Content */}
                <div className="flex-1 p-5 xl:p-6 min-[2500px]:p-9 min-[3800px]:p-12 flex flex-col justify-center gap-4 min-[2500px]:gap-6">
                  <div className="space-y-2.5 min-[2500px]:space-y-4">
                    <div className="flex items-center gap-2.5 min-[2500px]:gap-4 text-[#D20202]">
                      <CalendarBadgedIcon
                        className="w-6 h-6 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-11 min-[3800px]:h-11 shrink-0"
                      />
                      <p className="!text-[1.125rem] max-[480px]:!text-[0.8rem] min-[481px]:max-[767px]:!text-[0.9rem] min-[768px]:max-[1035px]:!text-[1.0125rem] min-[1036px]:max-[1279px]:!text-[1.0625rem] min-[2500px]:!text-[1.7rem] min-[3800px]:!text-[2.25rem] uppercase !font-bold tracking-wide text-[#D20202]">
                        {event.date}
                      </p>
                    </div>

                    <div className="space-y-1.5 min-[2500px]:space-y-2.5">
                      <Typography
                        variant="h3"
                        color="dark"
                        className="leading-[1.4] !font-bold font-secondary"
                      >
                        {event.title}
                      </Typography>

                      <Typography
                        variant="p"
                        color="muted"
                        className="leading-[1.6]"
                      >
                        {event.description}
                      </Typography>
                    </div>
                  </div>

                  <div className="self-end pt-1">
                    <Button text="Read More" href="#contact" variant="text" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Exhibitions;
