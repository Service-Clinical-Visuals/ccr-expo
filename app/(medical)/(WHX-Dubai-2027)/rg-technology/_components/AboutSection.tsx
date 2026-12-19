import React from "react";
import Button from "./Button";
import { IMG } from "./data";

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white pt-12 sm:pt-16 lg:pt-20 xl:pt-[6.2vw] pb-12 sm:pb-16 xl:pb-[5vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[49%_1fr] gap-8 xl:gap-[2vw] items-center">
          <div className="relative w-full aspect-[532/295] overflow-hidden" data-aos="fade-right">
            <img
              src={`${IMG}/about.webp`}
              alt="RG Medical robotic genius endoscope holder in use"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div data-aos="fade-left" data-aos-delay="150">
            <h2 className="section-title font-head font-medium text-[var(--heading)] mb-4 xl:mb-[1.4vw]">
              About RG Medical
            </h2>
            <div className="section-text text-[var(--body)] space-y-3 xl:space-y-[0.8vw] mb-6 xl:mb-[2vw]">
              <p>
                The company specializes in a wide variety of equipment, instruments and ancillary products for
                Arthroscopy, Bronchoscopy, Cystoscopy, Hysteroscopy, Laparoscopy, Laryngoscopy, Resectoscopy, and
                Sinuscopy. The product line includes rigid and flexible endoscopes, video systems, surgical instruments
                and disposables. The company works closely with prominent medical professionals to design and develop
                new, innovative endoscopic products and accessories to meet the needs of the marketplace.
              </p>
              <p>
                Better patient outcomes utilizing cost effective, quality designed, easy to use and maintain products is
                the hallmark of the company.
              </p>
            </div>
            <Button href="#products">Know More</Button>
          </div>
        </div>

        <hr className="border-0 border-t border-[var(--line)] mt-6 xl:mt-[2.3vw] mb-8 xl:mb-[2.6vw]" />

        <p
          className="tagline-text font-head font-semibold italic text-[var(--primary)] text-center max-w-[24em] mx-auto"
          data-aos="fade-up"
        >
          RG Medical is a worldwide market leader and pioneer in ISO certified Minimal Invasive Surgery products.
        </p>
      </div>
    </section>
  );
}
