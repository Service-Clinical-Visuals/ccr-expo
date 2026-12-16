"use client";

import React from "react";
import Typography from "./Typography";

const aboutImages = [
  {
    src: "/medical/vavehealth/a1.webp",
    alt: "Clinician performing bedside ultrasound scan with patient",
  },
  {
    src: "/medical/vavehealth/a2.webp",
    alt: "Vave handheld wireless ultrasound probe in clinical use",
  },
  {
    src: "/medical/vavehealth/a3.webp",
    alt: "Healthcare professional sharing ultrasound scan with patient",
  },
];

const About = () => {
  return (
    <section
      id="about-vave"
      className="w-full py-12 sm:py-16 xl:py-20 min-[2500px]:py-28 min-[3800px]:py-36 bg-[#043855] overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Section Header */}
        <div
          className="text-center w-full max-w-full mx-auto space-y-5 min-[2500px]:space-y-8"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="white" className="tracking-tight">
            About Our Vave
          </Typography>

          <Typography
            variant="p"
            color="white"
            className="text-white/95 leading-[1.67]"
          >
            Our mission started with a compelling realization: as many as two
            thirds of the world’s population lack access to medical imaging. As
            our founder, Amin Nikoozadeh, PhD, worked on advanced ultrasound
            technology at Stanford, he questioned this disparity. Say hello to
            the next generation of health care. It’s high tech. It&apos;s
            portable. It’s patient centric. And ultrasound is the standard of
            care. By minimizing the cost and complexity associated with other
            POCUS technologies, we’ve made ultrasound more portable, affordable,
            and simple. Our aim is to make ultrasound limitless.
          </Typography>
        </div>

        {/* 3-Image Grid */}
        <div
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {aboutImages.map((img, idx) => (
            <div
              key={idx}
              className="w-full aspect-[580/456] rounded-[24px] sm:rounded-[36px] min-[2500px]:rounded-[48px] min-[3800px]:rounded-[64px] overflow-hidden shadow-lg group cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
