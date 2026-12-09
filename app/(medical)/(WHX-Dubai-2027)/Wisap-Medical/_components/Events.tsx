"use client";

import React from "react";
import Typography from "./Typography";
import { Calendar, MapPin } from "lucide-react";

interface EventItem {
  date: string;
  title: string;
  location: string;
  description: string;
  logo: string;
}

const events: EventItem[] = [
  {
    date: "October 4 – 7",
    title: "ESGE Annual Congress",
    location: "Krakow, Poland",
    description:
      "Brings together leading experts in hysteroscopic, laparoscopic, and robotic surgery from across Europe and beyond, fostering knowledge exchange, clinical innovation, professional collaboration, and advancements in minimally invasive surgical techniques.",
    logo: "/medical/Wisap Medical/m1.webp",
  },
  {
    date: "November 16 – 19",
    title: "MEDICA 2026",
    location: "Düsseldorf, Germany",
    description:
      "Welcoming over 5,000 exhibitors from 72 nations and approximately 80,000 visitors, MEDICA stands as one of the world’s largest medical trade fairs, offering a premier platform for showcasing healthcare innovations, building international partnerships, and exploring emerging industry opportunities.",
    logo: "/medical/Wisap Medical/m2.webp",
  },
  {
    date: "January 25 – 28, 2027",
    title: "WHX Dubai 2027",
    location: "Dubai, UAE",
    description:
      "A leading global healthcare event bringing together healthcare professionals, medical technology manufacturers, and distributors worldwide to explore innovations, exchange industry expertise, strengthen partnerships, and discover emerging opportunities across the healthcare sector.",
    logo: "/medical/Wisap Medical/m3.webp",
  },
];

/**
 * Events Section (Meet Us In Person)
 *
 * ARCHITECTURAL REFERENCE:
 * - Split header row (`min-[1036px]:flex-row`).
 * - Responsive event card grid: 1 col mobile, 2 cols tablet (768px-1035px), 3 cols desktop (>=1036px).
 * - Icons (`Calendar`, `MapPin`) and event logos scale responsively across breakpoints.
 */
const Events = () => {
  return (
    <section
      id="events"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Top Header Row */}
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="flex flex-col items-start gap-3 min-[2500px]:gap-5">
            <div className="inline-flex items-center gap-2.5 min-[2500px]:gap-4 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-full bg-[#4CA42F]/10 border border-[#4CA42F]/25">
              <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-[#4CA42F] shrink-0" />
              <span className="font-semibold uppercase tracking-[0.3px] text-[#4CA42F]">
                Meet Us In Person
              </span>
            </div>

            <Typography variant="h2" color="dark" className="leading-[1.42] tracking-[0.005em]">
              Experience Innovation Through Personal Connections
            </Typography>
          </div>

          <div className="w-full min-[1036px]:w-[48%]">
            <Typography variant="p" color="body" className="leading-[1.5] tracking-[0.005em]">
              Connect with the WISAP team at leading international trade fairs and medical congresses. Discover our latest innovations, explore advanced surgical solutions, and discuss new opportunities for collaboration and partnership.
            </Typography>
          </div>
        </div>

        {/* Event Cards: 1 col mobile, 2+1 centered on tablet (768-1035px), 3 equal cols desktop (>=1036px) */}
        <div
          className="flex flex-wrap justify-center items-stretch gap-6 xl:gap-8 min-[2500px]:gap-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {events.map((event) => (
            <div
              key={event.title}
              className="w-full md:max-[1035px]:w-[calc(50%-12px)] min-[1036px]:flex-1 bg-white border border-[#D4D4D4] rounded-[10px] min-[2500px]:rounded-[16px] min-[3800px]:rounded-[24px] p-5 sm:p-6 min-[2500px]:p-9 min-[3800px]:p-12 flex flex-col justify-between gap-5 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Top Row: Date + Title + Location + Logo */}
              <div className="flex items-start justify-between gap-2 sm:gap-3">
                <div className="flex flex-col gap-2 min-[2500px]:gap-3 min-w-0 flex-1">
                  {/* Date Pill */}
                  <div className="inline-flex items-center gap-1.5 min-[2500px]:gap-2.5 px-2.5 py-1 min-[2500px]:px-4 min-[2500px]:py-1.5 bg-[#EEF6EB] border border-[#C5E1BC] rounded-[6px] w-fit max-w-full">
                    <Calendar
                      className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7 text-[#4CA42F] shrink-0"
                      strokeWidth={1.75}
                    />
                    <span className="text-xs min-[2500px]:text-lg min-[3800px]:text-2xl font-semibold text-[#4CA42F] whitespace-nowrap">
                      {event.date}
                    </span>
                  </div>

                  {/* Event Title */}
                  <h3 className="text-[1.1875rem] sm:text-[1.3125rem] min-[1036px]:text-[1.4375rem] min-[2500px]:text-[2rem] min-[3800px]:text-[2.6875rem] font-semibold font-primary text-[#0F172A] leading-tight">
                    {event.title}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 min-[2500px]:gap-2.5 text-[#64748B]">
                    <MapPin
                      className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 text-[#94A3B8] shrink-0"
                      strokeWidth={1.75}
                    />
                    <span className="text-sm sm:text-base min-[2500px]:text-xl min-[3800px]:text-2xl font-medium">
                      {event.location}
                    </span>
                  </div>
                </div>

                {/* Event Logo */}
                <div className="w-20 sm:w-24 min-[1036px]:w-28 xl:w-36 min-[2500px]:w-52 min-[3800px]:w-68 h-16 sm:h-20 min-[1036px]:h-24 min-[2500px]:h-32 min-[3800px]:h-44 rounded-[8px] overflow-hidden shrink-0 flex items-center justify-end">
                  <img
                    src={event.logo}
                    alt={event.title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>

              {/* Description */}
              <Typography variant="p" color="body" className="leading-[1.55] text-[#475569]">
                {event.description}
              </Typography>

              {/* CTA Button */}
              <div className="pt-2 mt-auto flex justify-center">
                <a
                  href="#contact"
                  className="relative overflow-hidden w-[70%] h-[40px] sm:h-[44px] min-[2500px]:h-[60px] min-[3800px]:h-[80px] bg-[#4CA42F] text-white rounded-[12px] min-[2500px]:rounded-[16px] flex items-center justify-center button transition-colors duration-300 cursor-pointer group/btn"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#3D8625] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0"
                  />
                  <span className="relative z-10 button">Arrange a Meeting</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
