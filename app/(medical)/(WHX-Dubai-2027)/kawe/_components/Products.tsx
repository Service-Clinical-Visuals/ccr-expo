"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";
import Button from "./Button";

const products = [
  {
    title: "Otoscopes",
    image: "/medical/kawe/p1.webp",
    href: "#products",
  },
  {
    title: "Diagnostic sets",
    image: "/medical/kawe/p2.webp",
    href: "#products",
  },
  {
    title: "Ophthalmoscopes",
    image: "/medical/kawe/p3.webp",
    href: "#products",
  },
  {
    title: "Dermatoscopes",
    image: "/medical/kawe/p4.webp",
    href: "#products",
  },
];

/**
 * KaWe Product Range Section
 *
 * - 1 col on mobile, 2 cols on mobile landscape & tablet (up to 1035px), 4 cols on laptop/desktop (>= 1036px).
 * - Matches Figma card elevation, 16px card radius, and 3px #0F172A bottom image border.
 */
const Products = () => {
  return (
    <section id="products" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <Typography variant="eyebrow" color="accent">
            OUR PRODUCT RANGE
          </Typography>
          <Typography variant="h2" color="dark" className="leading-tight">
            Precision Instruments for Better Healthcare
          </Typography>
          <Typography variant="p" color="dark" className="leading-[1.75]">
            Explore our comprehensive range of medical diagnostic instruments,
            designed with German engineering, precision and quality to support
            healthcare professionals in everyday practice.
          </Typography>
        </div>

        {/* 4-Column Product Grid */}
        <div
          className="w-full grid grid-cols-1 sm:max-[1035px]:grid-cols-2 min-[1036px]:grid-cols-4 gap-6 xl:gap-8 min-[2500px]:gap-10 mt-10 sm:mt-12 min-[2500px]:mt-16"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {products.map((product) => (
            <div
              key={product.title}
              className="relative bg-white rounded-[16px] min-[2500px]:rounded-[24px] border border-gray-200 transition-all duration-300 flex flex-col items-center group"
            >
              {/* Product Image fitting top, left, right edges with bottom #0F172A border */}
              <div className="w-full aspect-[390/335] rounded-t-[16px] min-[2500px]:rounded-t-[24px] rounded-b-[10px] min-[2500px]:rounded-b-[14px] border-b-[3px] border-[#0F172A] overflow-hidden bg-white">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Title */}
              <div className="pt-5 pb-3 min-[2500px]:pt-7 min-[2500px]:pb-4 px-4 text-center">
                <h3 className="text-black font-semibold leading-snug">
                  {product.title}
                </h3>
              </div>

              {/* Recessed Bottom Notch CTA (flush with card bottom; masks card bottom border underneath) */}
              <div className="mt-auto relative z-10 bg-white px-2 pt-1.5 pb-1.5 rounded-t-[8px] min-[2500px]:rounded-t-[12px] border-t border-x border-gray-300">
                <Button text="View Products" href={product.href} />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[6px] -left-px -right-px h-[6px] bg-white pointer-events-none"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom-Right View All Link */}
        <div className="w-full flex justify-end mt-6 min-[2500px]:mt-10">
          <Link
            href="#products"
            className="text-[#009FE3] hover:text-[#0086C0] font-semibold underline underline-offset-4 text-base min-[2500px]:text-2xl min-[3800px]:text-3xl transition-colors"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
