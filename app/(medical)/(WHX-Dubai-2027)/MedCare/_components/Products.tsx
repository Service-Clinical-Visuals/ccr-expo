"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Typography from "./Typography";
import SectionBadge from "./SectionBadge";

const products = [
  {
    title: "Mini Fragment",
    image: "/medical/MedCare/p1.webp",
    href: "#production",
  },
  {
    title: "Small Fragment",
    image: "/medical/MedCare/p2.webp",
    href: "#production",
  },
  {
    title: "Large Fragment",
    image: "/medical/MedCare/p3.webp",
    href: "#production",
  },
  {
    title: "Wire Instrument Set",
    image: "/medical/MedCare/p4.webp",
    href: "#production",
  },
];

const Products = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 uw:py-32 fk:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header (xl:max-w-[70%]) */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-4 uw:space-y-6"
          data-aos="fade-up"
        >
          <SectionBadge label="PRECISION-ENGINEERED IMPLANTS" />

          <Typography
            variant="h2"
            color="black"
            className="leading-[1.38] tracking-tight"
          >
            Advanced Solutions for Fracture Fixation
          </Typography>

          <Typography
            variant="p"
            color="dark"
            className="leading-[1.75] max-w-3xl uw:max-w-5xl mx-auto"
          >
            Explore our range of orthopaedic implants and instruments, developed
            to support precise surgical procedures, reliable fixation and
            effective fracture management.
          </Typography>
        </div>

        {/* 4-Column Product Grid (1 col mobile, 2 cols tablet 768-1035px, 4 cols >=1036px) */}
        <div
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 uw:gap-12 fk:gap-16 mt-10 sm:mt-14 uw:mt-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {products.map((product) => (
            <Link
              key={product.title}
              href={product.href}
              className="group flex flex-col gap-2.5 uw:gap-4 cursor-pointer"
            >
              {/* Product Image Card (380x287 ratio) */}
              <div className="relative w-full aspect-[380/287] rounded-[10px] uw:rounded-[16px] overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-2px_6px_rgba(10,37,64,0.35)] z-10"
                />
              </div>

              {/* Bottom Title & Arrow Bar (380x87 proportion) */}
              <div className="relative w-full min-h-[76px] lg:min-h-[84px] uw:min-h-[116px] fk:min-h-[155px] bg-[#F1F1F1] rounded-[10px] uw:rounded-[16px] px-5 pr-8 py-4 uw:px-8 uw:pr-12 uw:py-6 fk:px-10 fk:pr-16 fk:py-8 shadow-[0px_50px_100px_-20px_rgba(50,50,93,0.25),0px_30px_60px_-30px_rgba(0,0,0,0.3),inset_0px_-2px_6px_rgba(10,37,64,0.35)] flex items-center justify-center gap-3 sm:gap-4 uw:gap-6 overflow-hidden">
                <Typography
                  variant="h3"
                  color="black"
                  className="leading-snug text-center xl:whitespace-nowrap"
                >
                  {product.title}
                </Typography>

                <span className="relative overflow-hidden w-8 h-8 uw:w-12 uw:h-12 fk:w-16 fk:h-16 rounded-full bg-[#2B3A67] border border-[#2B3A67] text-white group-hover:text-[#2B3A67] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-1">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#CBD0DA]"
                  />
                  <ArrowRight
                    className="relative z-10 w-5 h-4 uw:w-7 uw:h-6 fk:w-10 fk:h-8 scale-x-125 transition-colors duration-300"
                    strokeWidth={2}
                  />
                </span>

                {/* Top-Right Navy Curved Corner Accent (Vector 1) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 28 52"
                  fill="none"
                  className="pointer-events-none absolute top-0 right-0 w-4 h-11 sm:w-5 sm:h-12 uw:w-7 uw:h-16 fk:w-9 fk:h-22"
                >
                  <path
                    d="M14 0H28V52C24 44 21 36 10 28C2 22 0 12 14 0Z"
                    fill="#2B3A67"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom-Right View All Link */}
        <div className="w-full flex justify-end mt-6 sm:mt-8 uw:mt-12">
          <Link
            href="#production"
            className="text-[#2B3A67] hover:text-[#1E294B] font-semibold underline underline-offset-4 text-base sm:text-lg uw:text-2xl fk:text-3xl transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
