"use client";

import React from "react";
import Link from "next/link";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const PRODUCTS = [
  {
    name: "Modern Blood Pressure Monitor for the Upper Arm",
    text: "The Geratherm® vivo is a modern and precise digital blood pressure monitor for measuring blood pressure and pulse on the upper arm. It combines cutting-edge technology with a user-friendly design.",
    image: "/medical/geratherm/p1.webp",
  },
  {
    name: "One Fingertip Pulse Oximeter",
    text: "The Geratherm® oxy one fingertip pulse oximeter offers a quick and precise measurement of oxygen saturation (SpO2) and pulse rate in just 8 seconds. Thanks to modern sensor technology and an intelligent algorithm.",
    image: "/medical/geratherm/p2.webp",
  },
  {
    name: "Thermometer",
    text: "The glass thermometers have a far-reaching tradition and analog thermometers have long been the method of choice for measuring body temperature. However, glass thermometers still offer some decisive advantages today.",
    image: "/medical/geratherm/p3.webp",
  },
];

export default function Products() {
  return (
    <section id="products" className="w-full bg-white py-16 sm:py-20 xl:py-[2.8vw]">
      <div className="custom-container">
        <div className="text-center max-w-[60em] mx-auto mb-10 xl:mb-[1.7vw]" data-aos="fade-up">
          <Eyebrow className="mb-3 xl:mb-[0.9vw]">Our Product Range</Eyebrow>
          <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-[1.2vw]">
            Innovative Healthcare Solutions for Every Need
          </h2>
          <p className="section-text font-body text-[var(--body)]">
            Explore Geratherm&apos;s diverse range of medical products, combining precision, quality and innovative
            technology for everyday healthcare and professional medical applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-[2.1vw] gap-y-16">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.image}
              className={`group relative flex flex-col items-center text-center bg-white px-[6%] pt-[13%] pb-[3.2em] shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-shadow duration-300 hover:shadow-[0_14px_36px_-12px_rgba(6,104,179,0.4)] card-text ${
                i === 2 ? "sm:col-span-2 sm:max-w-[calc(50%-1rem)] sm:mx-auto sm:w-full lg:col-span-1 lg:max-w-none" : ""
              }`}
              // Arched top: full half-width horizontal radius, shallower vertical radius
              style={{ borderRadius: "50% 50% 14px 14px / 26% 26% 14px 14px" }}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="w-[70%] aspect-[300/250] mb-[1.2em]">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="card-title font-head font-semibold text-[var(--heading)] mb-[0.8em]">{p.name}</h3>
              <p className="font-body text-[var(--body)] flex-1">{p.text}</p>

              {/* Button sits across the card's bottom edge */}
              <Button href="#contact" className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                View Product
              </Button>
            </article>
          ))}
        </div>

        <div className="flex justify-end mt-14 xl:mt-[2.8vw]" data-aos="fade-up">
          <Link
            href="#products"
            className="btn-text font-body font-semibold text-[var(--primary)] underline underline-offset-[0.25em] hover:text-[var(--primary-hover)] transition-colors"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
