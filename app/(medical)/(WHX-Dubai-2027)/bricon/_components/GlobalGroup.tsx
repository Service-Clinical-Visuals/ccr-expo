"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const groupCompanies = [
  {
    name: "Bricon Technology GmbH",
    description:
      "Bricon Technology GmbH offers you the complete solution. You wish – we do the rest. Our core competencies are development, design, documentation, prototyping, testing, series production, product refinement, quality assurance and packaging.",
    logo: "/medical/bricon/g1.webp",
  },
  {
    name: "Ortho Select GmbH",
    description:
      "Ortho Select GmbH is located in Wurmlingen, next to Tuttlingen – one of the worlds largest centres for medical engineering and manufacturing. We concentrate our knowledge at the development of implants for traumatology.",
    logo: "/medical/bricon/g2.webp",
  },
  {
    name: "PINA Medizintechnik Vertriebs AG",
    description:
      "PINA Medizintechnik Vertriebs AG is a manufacturer of high-quality implants and instruments for spinal surgery. Find out more about our product portfolio and the related technical information. In addition to our print media, you will find constantly updated content on our...",
    logo: "/medical/bricon/g3.webp",
  },
  {
    name: "Chin Bone Technique Corp.",
    description:
      "Chin Bone Technique Corp. was founded on October 13th, 2009. This company is spin-off from the Orthopaedic Device Research Center of National Yang-Ming University. The main founder, Prof. Cheng-Kung Cheng translated his research results to US FDA 510(k) successfully...",
    logo: "/medical/bricon/g4.webp",
  },
];

const GlobalGroup = () => {
  return (
    <section id="global-group" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col items-center">
        {/* Section Header: Centered with xl:max-w-[70%] */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5 min-[3800px]:space-y-7"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="tracking-tight">
            Our Global Group
          </Typography>
          <Typography variant="p" color="muted" className="leading-relaxed">
            Bricon brings together a group of specialised medical technology companies, each contributing unique expertise, innovative capabilities and industry knowledge. Through collaboration and shared experience, our group focuses on developing, manufacturing and delivering high-quality medical products and solutions.
          </Typography>
        </div>

        {/* Group Companies Carousel */}
        <div
          className="w-full mt-12 sm:mt-14 min-[2500px]:mt-20 min-[3800px]:mt-28"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) => {
                return `<span class="${className} bricon-pill-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 28 },
              1280: { slidesPerView: 3, spaceBetween: 32 },
            }}
            className="w-full !pb-14 min-[2500px]:!pb-20 min-[3800px]:!pb-28 !overflow-hidden"
          >
            {groupCompanies.map((company, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex p-2.5">
                <div className="w-full relative flex flex-col group">
                  {/* Top-left Floating White Logo Card (positioned in the notch) */}
                  <div className="relative z-20 w-[72%] h-[112px] sm:h-[126px] xl:h-[138px] min-[2500px]:h-[200px] min-[3800px]:h-[270px] bg-white rounded-[16px] sm:rounded-[20px] min-[2500px]:rounded-[30px] min-[3800px]:rounded-[40px] shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-4 sm:p-6 min-[2500px]:p-8 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  {/* Main Card with Inverted Top-Left Notch (Figma Subtract shape) */}
                  <div className="relative -mt-[86px] sm:-mt-[96px] xl:-mt-[106px] min-[2500px]:-mt-[154px] min-[3800px]:-mt-[208px] pt-[106px] sm:pt-[118px] xl:pt-[128px] min-[2500px]:pt-[186px] min-[3800px]:pt-[250px] pb-7 sm:pb-8 min-[2500px]:pb-12 min-[3800px]:pb-16 px-6 sm:px-8 min-[2500px]:px-10 min-[3800px]:px-14 flex flex-col items-center text-center flex-1 gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
                    {/* SVG Subtract Background */}
                    <svg
                      viewBox="0 0 533 421"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full pointer-events-none z-0 drop-shadow-[0_3px_8px_rgba(0,0,0,0.24)]"
                    >
                      <path
                        d="M 0 155 Q 0 145 10 145 L 385 145 Q 405 145 405 125 L 405 10 Q 405 0 415 0 L 523 0 Q 533 0 533 10 L 533 411 Q 533 421 523 421 L 10 421 Q 0 421 0 411 Z"
                        fill="#FFFFFF"
                      />
                    </svg>

                    <div className="relative z-10 flex flex-col items-center text-center flex-1 gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
                      <Typography variant="h3" color="dark" className="text-center">
                        {company.name}
                      </Typography>

                      <Typography
                        variant="p"
                        color="muted"
                        className="leading-relaxed text-center flex-1"
                      >
                        {company.description}
                      </Typography>

                      <Link
                        href="#contact"
                        className="mt-2 text-[#7EBA27] hover:text-[#6DA320] underline underline-offset-4 font-medium text-base sm:text-lg min-[2500px]:text-2xl min-[3800px]:text-3xl transition-colors"
                      >
                        Read More &gt;&gt;
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default GlobalGroup;
