"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";

const productCategories = [
  {
    title: "Hospital & medical equipment",
    image: "/medical/Fazzini SRL/p1.webp",
    href: "#products",
  },
  {
    title: "Office furniture",
    image: "/medical/Fazzini SRL/p2.webp",
    href: "#products",
  },
  {
    title: "Electro-medical equipments",
    image: "/medical/Fazzini SRL/p3.webp",
    href: "#products",
  },
  {
    title: "Professional medical devices",
    image: "/medical/Fazzini SRL/p4.webp",
    href: "#products",
  },
];

const Products = () => {
  return (
    <section id="products" className="w-full py-16 xl:py-24 min-[2500px]:py-32 bg-white overflow-hidden">
      <div className="custom-container flex flex-col">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <p className="text-[#177564] font-semibold uppercase tracking-wide">
            OUR PRODUCT RANGE
          </p>
          <Typography variant="h2" color="black" className="leading-[1.35]">
            Advanced Electrosurgical Solutions for Modern Surgery.
          </Typography>
          <Typography variant="p" color="dark" className="leading-[1.75]">
            Discover Fazzini&apos;s DIATROM® range of electrosurgical units, designed to support precision in monopolar and bipolar surgical procedures with versatile operating modes and intuitive controls.
          </Typography>
        </div>

        {/* 4 Product Category Cards (2x2 on Tablet up to 1035px, 4 cols from 1036px+) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-[2500px]:gap-8 min-[3800px]:gap-12 mt-10 sm:mt-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {productCategories.map((item) => (
            <div
              key={item.title}
              className="flex flex-col group drop-shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:drop-shadow-[0_10px_20px_rgba(0,0,0,0.18)] transition-all duration-300"
            >
              {/* Upper White Card Body */}
              <div className="bg-white rounded-t-[10px] min-[2500px]:rounded-t-[14px] flex-1 flex flex-col">
                {/* Top Image with all corners rounded + 3px #005045 bottom border */}
                <div className="w-full aspect-[390/318] rounded-[10px] min-[2500px]:rounded-[14px] border-b-[3px] border-[#005045] overflow-hidden bg-white">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Card Title */}
                <div className="px-4 pt-5 pb-4 min-[2500px]:pt-7 min-[2500px]:pb-6 flex-1 flex items-center justify-center text-center">
                  <Typography
                    variant="h3"
                    color="black"
                    className="!font-semibold leading-snug"
                  >
                    {item.title}
                  </Typography>
                </div>
              </div>

              {/* Lower Notched Row (Subtract Cutout) */}
              <div className="flex items-stretch -mt-[1px]">
                {/* Left Bottom Wing */}
                <div className="flex-1 bg-white rounded-bl-[10px] min-[2500px]:rounded-bl-[14px] rounded-tr-[6px] min-[2500px]:rounded-tr-[10px]" />

                {/* Center Cutout + Button */}
                <div className="px-2.5 pt-2 pb-1 min-[2500px]:px-4 min-[2500px]:pt-3 min-[2500px]:pb-1.5 flex items-center justify-center shrink-0">
                  <Link
                    href={item.href}
                    className="button btn-sweep inline-flex items-center justify-center bg-[#177564] text-white px-6 py-2 min-[2500px]:px-9 min-[2500px]:py-3.5 min-[3800px]:px-12 min-[3800px]:py-5 rounded-[5px] min-[2500px]:rounded-[8px] hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
                  >
                    View Products
                  </Link>
                </div>

                {/* Right Bottom Wing */}
                <div className="flex-1 bg-white rounded-br-[10px] min-[2500px]:rounded-br-[14px] rounded-tl-[6px] min-[2500px]:rounded-tl-[10px]" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom-right Link */}
        <div className="w-full flex justify-end mt-6 sm:mt-8">
          <Link
            href="#products"
            className="text-[#177564] hover:text-[#005045] font-semibold underline underline-offset-4 transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
