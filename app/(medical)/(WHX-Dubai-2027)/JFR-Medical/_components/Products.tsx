"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Typography from "./Typography";
import Button from "./Button";

const products = [
  {
    title: "Non-invasive home ventilation device",
    description:
      "Non-invasive home ventilation device designed for reliable respiratory support and easy operation.",
    image: "/medical/JFR-Medical/p1.webp",
    link: "#ventilation-tech",
  },
  {
    title: "Sleep therapy device",
    description:
      "Android-based ventilation and sleep therapy device with intelligent monitoring and advanced connectivity.",
    image: "/medical/JFR-Medical/p2.webp",
    link: "#connected-care",
  },
  {
    title: "Accessories",
    description:
      "Complementary accessories designed to support device functionality and patient comfort.",
    image: "/medical/JFR-Medical/p3.webp",
    link: "#downloads",
  },
];

const Products = () => {
  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Top Header Row */}
        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-3 w-full max-w-full xl:max-w-[70%]">
            <div className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
              <span className="w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full bg-[#D82528] shrink-0" />
              <Typography variant="eyebrow" color="dark">
                OUR PRODUCT PORTFOLIO
              </Typography>
            </div>
            <Typography variant="h2" color="dark" className="leading-snug">
              Advanced Respiratory Solutions for Better Breathing.
            </Typography>
            <Typography
              variant="p"
              color="secondary"
              className="leading-relaxed text-black/90"
            >
              Explore JFR Medical&apos;s innovative range of respiratory therapy
              and ventilation devices, developed to support diverse patient
              needs through intelligent technology, reliable performance and
              thoughtful design.
            </Typography>
          </div>

          <div className="shrink-0 self-start lg:self-center">
            <Button
              text="Explore Product"
              href="#ventilation-tech"
              variant="primary"
            />
          </div>
        </div>

        {/* 3-Card Product Grid (centered odd card on tablet) */}
        <div
          className="flex flex-wrap justify-center items-stretch gap-6 lg:gap-8 min-[156.25rem]:gap-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {products.map((product) => (
            <div
              key={product.title}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc((100%-64px)/3)] min-[156.25rem]:w-[calc((100%-96px)/3)] flex flex-col gap-1 group"
            >
              {/* Top Image Box with bottom 3px red border */}
              <div className="w-full aspect-[5/4] bg-white rounded-[12px] min-[2500px]:rounded-[18px] min-[3800px]:rounded-[24px] border-b-[3px] min-[2500px]:border-b-[5px] border-[#D82528] shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] flex items-center justify-center p-6 sm:p-8 min-[2500px]:p-12 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Bottom Info Box with top 3px red border */}
              <div className="w-full flex-1 bg-white rounded-[12px] min-[2500px]:rounded-[18px] min-[3800px]:rounded-[24px] border-t-[3px] min-[2500px]:border-t-[5px] border-[#D82528] shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] p-6 sm:p-7 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col justify-between gap-4">
                <div className="space-y-2 min-[2500px]:space-y-3">
                  <Typography variant="h3" color="dark" className="leading-snug">
                    {product.title}
                  </Typography>
                  <Typography
                    variant="p"
                    color="secondary"
                    className="leading-relaxed text-[#111111]"
                  >
                    {product.description}
                  </Typography>
                </div>

                <Link
                  href={product.link}
                  className="inline-flex items-center gap-2 min-[2500px]:gap-3 min-[3800px]:gap-4 text-[#D82528] hover:text-[#A00013] font-bold text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl transition-colors group/link w-fit mt-1"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 group-hover/link:translate-x-1 transition-transform duration-300 shrink-0" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
