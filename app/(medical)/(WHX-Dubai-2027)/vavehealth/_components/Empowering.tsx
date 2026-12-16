"use client";

import React from "react";
import Typography from "./Typography";

const audienceCards = [
  {
    title: "For Medical Education",
    description:
      "A scalable POCUS curriculum and assessment platform built for faculty workflows and learner progression.",
    image: "/medical/vavehealth/e1.webp",
    alt: "Medical education POCUS training with students and instructor",
  },
  {
    title: "For Clinical",
    description:
      "Move faster at the bedside—from triage to procedures—with POCUS built for everyday clinical workflows.",
    image: "/medical/vavehealth/e2.webp",
    alt: "Clinicians using handheld ultrasound at patient bedside",
  },
];

const Empowering = () => {
  return (
    <section
      id="empowering"
      className="w-full py-14 sm:py-20 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-[#043855] overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Section Header */}
        <div
          className="text-center w-full max-w-full mx-auto space-y-4 min-[2500px]:space-y-6"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="white" className="tracking-tight">
            Empowering the Next Generation of Healthcare
          </Typography>
          <Typography variant="p" color="white" className="text-white/90">
            Affordable, flexible and simply designed for clinicians and
            educators.
          </Typography>
        </div>

        {/* Two Cards */}
        <div
          className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 min-[2500px]:gap-14"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {audienceCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[24px] sm:rounded-[36px] min-[2500px]:rounded-[48px] p-6 sm:p-8 lg:p-10 min-[2500px]:p-14 min-[3800px]:p-20 flex flex-col justify-between gap-6 min-[2500px]:gap-10 shadow-xl group"
            >
              <div className="space-y-4 min-[2500px]:space-y-6">
                <h3 className="text-2xl sm:text-3xl min-[1035px]:max-[1500px]:text-[1.5rem] min-[2500px]:text-4xl min-[3800px]:text-6xl font-medium text-black">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base lg:text-lg min-[1035px]:max-[1500px]:text-[0.9375rem] min-[2500px]:text-2xl min-[3800px]:text-3xl leading-[1.56] text-[#555555]">
                  {card.description}
                </p>
              </div>

              <div className="w-full aspect-[812/365] rounded-[18px] sm:rounded-[24px] min-[2500px]:rounded-[36px] overflow-hidden">
                <img
                  src={card.image}
                  alt={card.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Empowering;
