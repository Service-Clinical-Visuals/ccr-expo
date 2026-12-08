"use client";

import React from "react";
import Link from "next/link";
import Eyebrow from "./Eyebrow";

const PRODUCTS = [
  { name: "Spectra NIR FI CCU 4K", image: "/medical/ingenious/p1.webp" },
  { name: "4K Spectra Vision", image: "/medical/ingenious/p2.webp" },
  { name: "Epsilon 4K Pro CCU", image: "/medical/ingenious/p3.webp" },
  { name: "Spectra NIR FI 4K CHU", image: "/medical/ingenious/p4.webp" },
];

export default function Products() {
  return (
    <section id="products" className="w-full bg-white py-16 sm:py-20 xl:py-[2.8vw]">
      <div className="custom-container">
        <div className="text-center max-w-[1100px] xl:max-w-[80%] mx-auto mb-10 xl:mb-[2.3vw]" data-aos="fade-up">
          <Eyebrow className="mb-2 xl:mb-3">Product Portfolio</Eyebrow>
          <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-4">
            Specialized Surgical Systems Across Eight Clinical Disciplines.
          </h2>
          <p className="section-text font-body text-[var(--body)]">
            Explore Our Range Of Precision-Engineered Sinuscopes, Designed To Provide Clear Visualization And Reliable
            Performance During Diagnostic And Surgical Procedures.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[481px]:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-[2.1vw]">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.name}
              className="group flex flex-col transition-transform duration-300 hover:-translate-y-1"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              {/* The image already contains the card frame, shadow and green underline */}
              <img src={p.image} alt={p.name} className="relative z-10 w-full h-auto aspect-[406/351]" />
              <div className="flex-1 flex flex-col items-center mx-[2%] -mt-[3%] pt-[3%] rounded-b-[12px] bg-white shadow-[0_3px_10px_rgba(0,0,0,0.14)] overflow-hidden">
                <h3 className="product-title flex-1 flex items-center justify-center font-head font-medium uppercase tracking-[0.01em] text-[var(--heading)] text-center px-4 mt-[0.9em] mb-[0.55em]">
                  {p.name}
                </h3>
                {/* White gap + soft grey halo around the pill; its bottom edge tucks under the card edge */}
                <span className="btn-text inline-flex rounded-full bg-white p-[0.2em] mb-[-0.06em] shadow-[0_-1px_5px_rgba(0,0,0,0.24)]">
                  <Link
                    href="#contact"
                    className="inline-flex items-center rounded-full bg-[var(--primary)] px-[0.85em] py-[0.32em] font-head font-normal text-white hover:bg-[var(--btn-dark)] transition-colors"
                  >
                    View Product
                  </Link>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-end mt-8 xl:mt-[2.6vw]">
          <Link
            href="#products"
            className="btn-text font-body font-semibold text-[var(--primary)] underline underline-offset-[0.25em] hover:text-[var(--primary-hover)]"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
