"use client";

import React, { useRef, useState } from "react";
import Typography from "./Typography";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    quote:
      "With Vave, I can conveniently scan my patients using my smartphone or tablet, getting quick answers. It's wireless, cordless, and fits in my pocket, making it easy to carry from room to room.",
    author: "Andre kumar, MD",
    role: "Clinical Associate Professor, Stanford University School of Medicine",
    featured: false,
  },
  {
    quote:
      "I’ve used the Vave probe in my hospitalist work, and it’s been impressive. I got excellent images on patients of all body types, and the improvements in the hardware and software really stand out, giving me a far better experience than earlier versions.",
    author: "James Anstey, MD",
    role: "Director at OHSU POCUS Faculty Development, Associate Professor of Medicine, Division of Hospital Medicine at OHSU",
    featured: true,
  },
  {
    quote:
      "The Vave probe delivers outstanding image quality and transitions effortlessly from phased to linear. It's versatile, working smoothly across a wide range of clinical applications with its hardware, presets, and software.",
    author: "Bernard E. Bulwer, MD, FASE",
    role: "Echocardiography Specialist and Associate Director: Education – AI Solutions, Cardiovascular Imaging Core Laboratory, Cardiovascular Division, Department of Medicine at Brigham and Women’s Hospital",
    featured: false,
  },
  {
    quote:
      "I was impressed with the Vave probe's powerful imaging. Its wireless, affordable design without a subscription makes it practical for everyday use.",
    author: "Bernard E. Bulwer, MD, FASE",
    role: "Assistant Professor of Clinical Medicine Weill, Cornell Medical College",
    featured: false,
  },
  {
    quote:
      "I’ve used the Vave probe in my hospitalist work, and it’s been impressive. I got excellent images on patients of all body types, and the improvements in the hardware and software really stand out, giving me a far better experience than earlier versions.",
    author: "James Anstey, MD",
    role: "Director at OHSU POCUS Faculty Development, Associate Professor of Medicine, Division of Hospital Medicine at OHSU",
    featured: true,
  },
  {
    quote:
      "The app is intuitive and easy to use, with top-notch abdominal imaging for the price. Plus, no ongoing fees or hidden charges make it a great value for any clinician.",
    author: "P.J. Lally",
    role: "Assistant Chief Medical Director at Providence Medical Group",
    featured: false,
  },
];

const Testimonials = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="testimonials"
      className="w-full bg-white rounded-[36px] sm:rounded-[48px] lg:rounded-[64px] py-14 sm:py-20 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Header */}
        <div
          className="text-center w-full max-w-full mx-auto space-y-2.5 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="muted" className="tracking-tight">
            Trusted by Experts, Loved by Learners
          </Typography>
          <Typography variant="p" color="muted">
            Real experiences from those who trust Vave Health.
          </Typography>
        </div>

        {/* Swiper Carousel */}
        <div className="w-full" data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1036: { slidesPerView: 3, spaceBetween: 32 },
            }}
            className="w-full !pb-4"
          >
            {testimonials.map((item, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex p-2">
                <div
                  className={`w-full h-full rounded-[24px] min-[2500px]:rounded-[36px] p-6 sm:p-8 min-[2500px]:p-12 min-[3800px]:p-16 shadow-[0_3px_8px_rgba(0,0,0,0.24)] flex flex-col justify-between gap-10 min-[2500px]:gap-14 transition-transform duration-300 hover:-translate-y-1 ${
                    item.featured
                      ? "bg-[#00B8B9] text-white"
                      : "bg-white text-[#555555]"
                  }`}
                >
                  <div className="space-y-4 min-[2500px]:space-y-6">
                    <Quote
                      className={`w-10 h-10 sm:w-12 sm:h-12 min-[2500px]:w-16 min-[2500px]:h-16 min-[3800px]:w-24 min-[3800px]:h-24 rotate-180 ${
                        item.featured ? "text-white fill-white" : "text-[#00B8B9] fill-[#00B8B9]"
                      }`}
                    />
                    <p
                      className={`leading-[1.55] ${
                        item.featured ? "text-white" : "text-[#555555]"
                      }`}
                    >
                      {item.quote}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <h4
                      className={`text-lg sm:text-xl min-[1035px]:max-[1500px]:text-[1.125rem] min-[2500px]:text-2xl min-[3800px]:text-4xl font-medium ${
                        item.featured ? "text-white" : "text-black"
                      }`}
                    >
                      {item.author}
                    </h4>
                    <p
                      className={`leading-[1.45] ${
                        item.featured ? "text-white/95" : "text-[#555555]"
                      }`}
                    >
                      {item.role}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation & Dots */}
          <div className="flex items-center justify-center gap-5 min-[2500px]:gap-8 mt-8 min-[2500px]:mt-12">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous testimonial"
              className="relative overflow-hidden w-12 h-12 sm:w-13 sm:h-13 min-[2500px]:w-18 min-[2500px]:h-18 min-[3800px]:w-24 min-[3800px]:h-24 rounded-full bg-white border border-black/10 shadow-[2px_3px_4px_rgba(0,0,0,0.25)] flex items-center justify-center text-black hover:text-white transition-colors duration-300 active:scale-95 cursor-pointer group"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-[105%] rounded-t-[45%] bg-[#00B8B9] group-hover:translate-y-0 group-hover:rounded-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <ChevronLeft className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12" />
            </button>

            <div className="flex items-center gap-2 min-[2500px]:gap-3">
              {testimonials.slice(0, 4).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full transition-colors cursor-pointer ${
                    activeIndex % 4 === idx ? "bg-[#00B8B9]" : "bg-[#D9D9D9]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next testimonial"
              className="relative overflow-hidden w-12 h-12 sm:w-13 sm:h-13 min-[2500px]:w-18 min-[2500px]:h-18 min-[3800px]:w-24 min-[3800px]:h-24 rounded-full bg-white border border-black/10 shadow-[2px_3px_4px_rgba(0,0,0,0.25)] flex items-center justify-center text-black hover:text-white transition-colors duration-300 active:scale-95 cursor-pointer group"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-[105%] rounded-t-[45%] bg-[#00B8B9] group-hover:translate-y-0 group-hover:rounded-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <ChevronRight className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
