"use client";

import React from "react";
import Button from "./Button";
import CarouselDots from "./CarouselDots";
import useCarousel from "./useCarousel";
import { PRODUCTS } from "./data";

export default function Products() {
  const { ref, pages, active, goTo } = useCarousel<HTMLUListElement>({ autoplay: 3500 });

  return (
    <section id="products" className="w-full bg-white py-12 sm:py-16 lg:py-20 xl:py-[4.4vw]">
      <div className="custom-container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8 xl:mb-[2.8vw]">
          <div data-aos="fade-up">
            <h2 className="section-title font-head font-medium text-[var(--heading)] mb-3 xl:mb-[0.8vw]">
              Our Comprehensive Product Solutions
            </h2>
            <p className="section-text text-[var(--body)] max-w-[37em]">
              Discover innovative solutions in urology, laparoscopy, gynecology, arthroscopy, and more, developed to meet
              diverse clinical requirements.
            </p>
          </div>
          <div className="flex-shrink-0" data-aos="fade-up" data-aos-delay="100">
            <Button href="#catalogue">Explore Product</Button>
          </div>
        </div>

        <ul
          ref={ref}
          aria-label="Products"
          className="no-scrollbar flex gap-4 sm:gap-5 xl:gap-[1.85vw] overflow-x-auto snap-x snap-mandatory -m-2 p-2 scroll-px-2 xl:-m-[0.6vw] xl:p-[0.6vw] xl:scroll-px-[0.6vw]"
        >
          {PRODUCTS.map((p, i) => (
            <li
              key={p.image}
              className="snap-start flex-shrink-0 w-[85%] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] xl:w-[calc((100%-3.7vw)/3)]"
              data-aos="fade-up"
              data-aos-delay={Math.min(i, 2) * 100}
            >
              <article className="h-full flex flex-col rounded-[10px] xl:rounded-[0.7vw] bg-white overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.16)]">
                <div className="relative w-full aspect-[347/266] bg-[#EDEDED]">
                  <img src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="flex flex-col items-start gap-3 xl:gap-[0.6vw] px-5 py-5 xl:px-[1.7vw] xl:py-[1.5vw]">
                  <h3 className="card-title font-head font-medium text-[var(--heading)]">{p.name}</h3>
                  <Button href="#contact">View product</Button>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <CarouselDots
          pages={pages}
          active={active}
          goTo={goTo}
          label="Product slides"
          className="mt-6 xl:mt-[2.2vw]"
        />
      </div>
    </section>
  );
}
